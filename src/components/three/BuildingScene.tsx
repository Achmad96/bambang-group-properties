"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type ThreeEvent, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { FurnitureItem, FurnitureKind, Property, RoomSpec } from "@/types/property";
import { clampToRoom, snapToGrid } from "@/lib/math";
import { RoofMesh } from "./architecture/RoofMesh";
import { type PlacementGhost, RoomGroup } from "./architecture/RoomGroup";
import { NOOP_RAYCAST, WalkWaypoint } from "./architecture/SceneOverlays";
import { SiteGround } from "./architecture/SiteGround";
import { StaircaseMesh } from "./architecture/StaircaseMesh";

export type ViewMode = "dollhouse" | "walkthrough";
export type FloorFilter = "all" | number;

export interface EditorSceneConfig {
  active: boolean;
  selectedFurniture: { roomId: string; index: number } | null;
  placingItem: {
    kind: FurnitureKind;
    rotationY: number;
    color?: string;
    scale: number;
  } | null;
  snapGrid: number;
  showGrid: boolean;
  showRoomBadges: boolean;
  onSelectFurniture: (roomId: string, index: number) => void;
  onMoveFurniture: (roomId: string, index: number, x: number, z: number) => void;
  onMoveFurnitureEnd: () => void;
  onPlaceFurniture: (roomId: string, x: number, z: number, shiftKey: boolean) => void;
  onDraggingChange: (dragging: boolean) => void;
}

interface BuildingSceneProps {
  property: Property;
  viewMode: ViewMode;
  visibleFloor: FloorFilter;
  selectedRoomId: string | null;
  activeWalkRoomId: string | null;
  showStatusOverlay: boolean;
  lightingMode: "day" | "evening";
  onSelectRoom: (room: RoomSpec) => void;
  onWalkToRoom: (room: RoomSpec) => void;
  editor?: EditorSceneConfig;
}

const UP_NORMAL = new THREE.Vector3(0, 1, 0);

interface DragState {
  roomId: string;
  index: number;
  roomX: number;
  roomZ: number;
  roomW: number;
  roomD: number;
  floorY: number;
  offsetX: number;
  offsetZ: number;
  moved: boolean;
}

export function BuildingScene({
  property,
  viewMode,
  visibleFloor,
  selectedRoomId,
  activeWalkRoomId,
  showStatusOverlay,
  lightingMode,
  onSelectRoom,
  onWalkToRoom,
  editor,
}: BuildingSceneProps) {
  const { building } = property;
  const { camera, gl, controls } = useThree();

  const controlsRef = useRef(controls);
  controlsRef.current = controls;
  const editorRef = useRef(editor);
  editorRef.current = editor;
  const onSelectRoomRef = useRef(onSelectRoom);
  onSelectRoomRef.current = onSelectRoom;

  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);
  const [hoveredFurniture, setHoveredFurniture] = useState<{ roomId: string; index: number } | null>(
    null
  );
  const [placementGhost, setPlacementGhost] = useState<PlacementGhost | null>(null);

  const dragRef = useRef<DragState | null>(null);
  const isDraggingRef = useRef(false);
  const raycasterRef = useRef(new THREE.Raycaster());
  const ndcRef = useRef(new THREE.Vector2());
  const hitPointRef = useRef(new THREE.Vector3());
  const planeRef = useRef(new THREE.Plane(UP_NORMAL, 0));

  useEffect(() => {
    if (!editor?.placingItem) {
      setPlacementGhost(null);
    }
  }, [editor?.placingItem]);

  useEffect(() => {
    if (!editor?.active) return;

    const releaseDrag = (commit: boolean) => {
      const drag = dragRef.current;
      if (!drag) return;
      const wasMoved = drag.moved;
      dragRef.current = null;
      isDraggingRef.current = false;
      document.body.style.cursor = "auto";
      if (controlsRef.current && "enabled" in controlsRef.current) {
        (controlsRef.current as { enabled: boolean }).enabled = true;
      }
      editorRef.current?.onDraggingChange(false);
      if (commit && wasMoved) {
        editorRef.current?.onMoveFurnitureEnd();
      }
    };

    const onWindowPointerMove = (ev: PointerEvent) => {
      const drag = dragRef.current;
      const ed = editorRef.current;
      if (!drag || !ed) return;

      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      ndcRef.current.set(
        ((ev.clientX - rect.left) / rect.width) * 2 - 1,
        -((ev.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycasterRef.current.setFromCamera(ndcRef.current, camera);
      planeRef.current.set(UP_NORMAL, -drag.floorY);

      if (raycasterRef.current.ray.intersectPlane(planeRef.current, hitPointRef.current)) {
        const rawX = hitPointRef.current.x + drag.offsetX - drag.roomX;
        const rawZ = hitPointRef.current.z + drag.offsetZ - drag.roomZ;
        const pos = clampToRoom(
          snapToGrid(rawX, ed.snapGrid),
          snapToGrid(rawZ, ed.snapGrid),
          drag.roomW,
          drag.roomD
        );
        drag.moved = true;
        ed.onMoveFurniture(drag.roomId, drag.index, pos.x, pos.z);
      }
    };

    const onWindowPointerUp = () => releaseDrag(true);

    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      releaseDrag(false);
    };
  }, [editor?.active, camera, gl]);

  const handleHoverFurniture = useCallback((roomId: string, index: number | null) => {
    if (index === null) {
      setHoveredFurniture((prev) => (prev?.roomId === roomId ? null : prev));
    } else {
      setHoveredFurniture({ roomId, index });
    }
  }, []);

  const handleUpdatePlacementGhost = useCallback((next: PlacementGhost) => {
    setPlacementGhost((prev) =>
      prev && prev.roomId === next.roomId && prev.x === next.x && prev.z === next.z ? prev : next
    );
  }, []);

  const handleStartDragFurniture = useCallback(
    (
      room: RoomSpec,
      index: number,
      item: FurnitureItem,
      yOffset: number,
      e: ThreeEvent<PointerEvent>
    ) => {
      const ed = editorRef.current;
      if (!ed) return;
      onSelectRoomRef.current(room);
      ed.onSelectFurniture(room.id, index);

      const floorY = yOffset + 0.1;
      planeRef.current.set(UP_NORMAL, -floorY);
      let offsetX = 0;
      let offsetZ = 0;
      if (e.ray.intersectPlane(planeRef.current, hitPointRef.current)) {
        offsetX = room.bounds.x + item.x - hitPointRef.current.x;
        offsetZ = room.bounds.z + item.z - hitPointRef.current.z;
      }

      dragRef.current = {
        roomId: room.id,
        index,
        roomX: room.bounds.x,
        roomZ: room.bounds.z,
        roomW: room.bounds.width,
        roomD: room.bounds.depth,
        floorY,
        offsetX,
        offsetZ,
        moved: false,
      };
      isDraggingRef.current = true;
      if (controlsRef.current && "enabled" in controlsRef.current) {
        (controlsRef.current as { enabled: boolean }).enabled = false;
      }
      ed.onDraggingChange(true);
      document.body.style.cursor = "grabbing";
    },
    []
  );

  const showRoof = viewMode === "walkthrough" || visibleFloor === "all";
  const maxVisibleFloor =
    viewMode === "walkthrough" || visibleFloor === "all" ? building.floorCount - 1 : visibleFloor;
  const showUpperExterior = viewMode === "walkthrough" || visibleFloor === "all" || visibleFloor === 1;
  const editorGridY = (visibleFloor === "all" ? 0 : visibleFloor) * building.floorHeight + 0.018;
  const editorGridSize = Math.ceil(Math.max(building.lotWidth, building.lotDepth) + 6);

  const visibleRooms = useMemo(
    () => building.rooms.filter((room) => room.floor <= maxVisibleFloor),
    [building.rooms, maxVisibleFloor]
  );

  const activeWalkRoom = useMemo(
    () => building.rooms.find((r) => r.id === activeWalkRoomId) ?? null,
    [building.rooms, activeWalkRoomId]
  );

  const connectedWalkRooms = useMemo(() => {
    if (viewMode !== "walkthrough" || !activeWalkRoom) return [];
    return activeWalkRoom.connectedRoomIds
      .map((id) => building.rooms.find((r) => r.id === id))
      .filter((r): r is RoomSpec => Boolean(r));
  }, [viewMode, activeWalkRoom, building.rooms]);

  return (
    <group>
      <SiteGround
        building={building}
        lightingMode={lightingMode}
        showUpperExterior={showUpperExterior}
      />

      {visibleRooms.map((room) => (
        <RoomGroup
          key={room.id}
          room={room}
          propertyType={property.type}
          wholePropertyStatus={property.wholePropertyStatus}
          floorHeight={building.floorHeight}
          floorCount={building.floorCount}
          exteriorWallColor={building.exteriorWallColor}
          accentWoodColor={building.accentWoodColor}
          viewMode={viewMode}
          visibleFloor={visibleFloor}
          maxVisibleFloor={maxVisibleFloor}
          lightingMode={lightingMode}
          showStatusOverlay={showStatusOverlay}
          isSelected={selectedRoomId === room.id}
          isHovered={hoveredRoomId === room.id && viewMode === "dollhouse"}
          isActiveWalkRoom={activeWalkRoomId === room.id}
          editorActive={Boolean(editor?.active)}
          showRoomBadges={editor?.showRoomBadges ?? true}
          snapGrid={editor?.snapGrid ?? 0}
          placingItem={editor?.placingItem ?? null}
          placementGhost={
            placementGhost?.roomId === room.id
              ? { x: placementGhost.x, z: placementGhost.z }
              : null
          }
          selectedFurnitureIndex={
            editor?.selectedFurniture?.roomId === room.id ? editor.selectedFurniture.index : null
          }
          hoveredFurnitureIndex={
            hoveredFurniture?.roomId === room.id ? hoveredFurniture.index : null
          }
          isDraggingRef={isDraggingRef}
          onSelectRoom={onSelectRoom}
          onHoverRoom={setHoveredRoomId}
          onHoverFurniture={handleHoverFurniture}
          onStartDragFurniture={handleStartDragFurniture}
          onPlaceFurniture={editor?.onPlaceFurniture}
          onUpdatePlacementGhost={handleUpdatePlacementGhost}
        />
      ))}

      {building.stairs.map((stair, idx) => (
        <StaircaseMesh
          key={`stair-${idx}`}
          stair={stair}
          floorHeight={building.floorHeight}
          accentWoodColor={building.accentWoodColor}
          visible={stair.fromFloor <= maxVisibleFloor}
        />
      ))}

      {showRoof && (
        <RoofMesh
          bounds={building.roofBounds}
          baseY={building.floorCount * building.floorHeight}
          roofStyle={building.roofStyle}
          roofColor={building.roofColor}
          accentWoodColor={building.accentWoodColor}
        />
      )}

      {editor?.active && editor.showGrid && viewMode === "dollhouse" && (
        <gridHelper
          args={[
            editorGridSize,
            editorGridSize * 2,
            lightingMode === "day" ? "#9E472A" : "#C97C5D",
            lightingMode === "day" ? "#BFB6A7" : "#3A4252",
          ]}
          position={[0, editorGridY, 0]}
          raycast={NOOP_RAYCAST}
        />
      )}

      {viewMode === "walkthrough" &&
        connectedWalkRooms.map((targetRoom) => (
          <WalkWaypoint
            key={`wp-${targetRoom.id}`}
            targetRoom={targetRoom}
            currentFloor={activeWalkRoom?.floor ?? 0}
            floorHeight={building.floorHeight}
            onClick={() => onWalkToRoom(targetRoom)}
          />
        ))}
    </group>
  );
}

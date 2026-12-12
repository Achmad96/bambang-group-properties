"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type {
  FloorMaterial,
  FurnitureKind,
  Property,
  RoomSpec,
  StaircaseSpec,
  WallSide,
} from "@/types/property";
import { formatIDR, getStatusMeta } from "@/lib/format";
import { getFurnitureMeta } from "@/lib/furniture-catalog";
import { FurnitureMesh } from "./FurnitureMesh";
import { SceneHtml } from "./SceneHtml";
import { WallSegment } from "./WallSegment";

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

const FLOOR_COLORS: Record<FloorMaterial, { color: string; roughness: number }> = {
  oak: { color: "#c49a6c", roughness: 0.65 },
  tile_cream: { color: "#e0d7c4", roughness: 0.38 },
  tile_slate: { color: "#767e88", roughness: 0.5 },
  tile_white: { color: "#ecebe7", roughness: 0.35 },
  tile_maroon: { color: "#7b342b", roughness: 0.34 },
  terrazzo: { color: "#e4ddd1", roughness: 0.45 },
  deck_wood: { color: "#9c6b43", roughness: 0.72 },
  concrete_warm: { color: "#cfc8bc", roughness: 0.85 },
  concrete_paver: { color: "#d4d2cc", roughness: 0.82 },
};

const ALL_SIDES: WallSide[] = ["north", "south", "east", "west"];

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
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);
  const [hoveredFurniture, setHoveredFurniture] = useState<{
    roomId: string;
    index: number;
  } | null>(null);
  const [placementGhost, setPlacementGhost] = useState<{
    roomId: string;
    x: number;
    z: number;
  } | null>(null);

  const editorRef = useRef(editor);
  editorRef.current = editor;

  const dragRef = useRef<{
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
  } | null>(null);

  const raycasterRef = useRef(new THREE.Raycaster());
  const ndcRef = useRef(new THREE.Vector2());
  const hitPointRef = useRef(new THREE.Vector3());
  const planeRef = useRef(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0));

  const snapCoord = (value: number, step: number) => {
    if (step <= 0) return Number(value.toFixed(3));
    return Number((Math.round(value / step) * step).toFixed(3));
  };

  // Clear ghost preview whenever placement mode turns off
  useEffect(() => {
    if (!editor?.placingItem) {
      setPlacementGhost(null);
    }
  }, [editor?.placingItem]);

  // Global pointer tracking for smooth 3D floor-plane furniture dragging
  useEffect(() => {
    if (!editor?.active) return;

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
      planeRef.current.set(new THREE.Vector3(0, 1, 0), -drag.floorY);

      if (raycasterRef.current.ray.intersectPlane(planeRef.current, hitPointRef.current)) {
        const rawX = hitPointRef.current.x + drag.offsetX - drag.roomX;
        const rawZ = hitPointRef.current.z + drag.offsetZ - drag.roomZ;
        const snappedX = snapCoord(rawX, ed.snapGrid);
        const snappedZ = snapCoord(rawZ, ed.snapGrid);
        const maxHalfX = Math.max(0.15, drag.roomW / 2 - 0.1);
        const maxHalfZ = Math.max(0.15, drag.roomD / 2 - 0.1);
        const clampedX = THREE.MathUtils.clamp(snappedX, -maxHalfX, maxHalfX);
        const clampedZ = THREE.MathUtils.clamp(snappedZ, -maxHalfZ, maxHalfZ);
        drag.moved = true;
        ed.onMoveFurniture(drag.roomId, drag.index, clampedX, clampedZ);
      }
    };

    const onWindowPointerUp = () => {
      const drag = dragRef.current;
      const ed = editorRef.current;
      if (!drag) return;
      const wasMoved = drag.moved;
      dragRef.current = null;
      document.body.style.cursor = "auto";
      if (controlsRef.current && "enabled" in controlsRef.current) {
        (controlsRef.current as { enabled: boolean }).enabled = true;
      }
      ed?.onDraggingChange(false);
      if (wasMoved) {
        ed?.onMoveFurnitureEnd();
      }
    };

    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
      if (dragRef.current) {
        dragRef.current = null;
        document.body.style.cursor = "auto";
        if (controlsRef.current && "enabled" in controlsRef.current) {
          (controlsRef.current as { enabled: boolean }).enabled = true;
        }
        editorRef.current?.onDraggingChange(false);
      }
    };
  }, [editor?.active, camera, gl]);

  const showRoof = viewMode === "walkthrough" || visibleFloor === "all";
  const maxVisibleFloor =
    viewMode === "walkthrough" || visibleFloor === "all"
      ? building.floorCount - 1
      : visibleFloor;

  const editorGridY =
    (visibleFloor === "all" ? 0 : visibleFloor) * building.floorHeight + 0.018;
  const editorGridSize = Math.ceil(Math.max(building.lotWidth, building.lotDepth) + 6);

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
      {/* ===================== SITE GROUND & LANDSCAPING ===================== */}
      <group>
        {/* Outer subtle studio ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
          <planeGeometry args={[120, 120]} />
          <meshStandardMaterial
            color={lightingMode === "day" ? "#e8e3d9" : "#1d222b"}
            roughness={0.95}
          />
        </mesh>

        {/* Property Lot Lawn or Custom Photo-Accurate Compound */}
        {building.exteriorElements.mezzanineCompound ? (
          <MezzanineCompoundExterior
            lotWidth={building.lotWidth}
            lotDepth={building.lotDepth}
            lightingMode={lightingMode}
            showCanopy={viewMode === "walkthrough" || visibleFloor === "all" || visibleFloor === 1}
          />
        ) : building.exteriorElements.kostAchmadRaihanCompound ||
          building.exteriorElements.kostAcCompound ||
          building.exteriorElements.kostNonAcCompound ? (
          <KostAchmadRaihanExterior
            lotWidth={building.lotWidth}
            lotDepth={building.lotDepth}
            floorHeight={building.floorHeight}
            lightingMode={lightingMode}
            showUpperFacade={
              viewMode === "walkthrough" ||
              visibleFloor === "all" ||
              visibleFloor === 1
            }
          />
        ) : (
          <>
            <mesh position={[0, -0.02, 0]} receiveShadow>
              <boxGeometry args={[building.lotWidth, 0.08, building.lotDepth]} />
              <meshStandardMaterial
                color={lightingMode === "day" ? "#7ea06b" : "#3a4f38"}
                roughness={0.92}
              />
            </mesh>

            {/* Lot Concrete Curb Border */}
            <mesh position={[0, 0.05, -building.lotDepth / 2]} receiveShadow castShadow>
              <boxGeometry args={[building.lotWidth, 0.25, 0.22]} />
              <meshStandardMaterial color="#d8d1c5" roughness={0.85} />
            </mesh>
            <mesh position={[-building.lotWidth / 2, 0.05, 0]} receiveShadow castShadow>
              <boxGeometry args={[0.22, 0.25, building.lotDepth]} />
              <meshStandardMaterial color="#d8d1c5" roughness={0.85} />
            </mesh>
            <mesh position={[building.lotWidth / 2, 0.05, 0]} receiveShadow castShadow>
              <boxGeometry args={[0.22, 0.25, building.lotDepth]} />
              <meshStandardMaterial color="#d8d1c5" roughness={0.85} />
            </mesh>
          </>
        )}

        {/* Stone Paths */}
        {building.exteriorElements.paths?.map((p, idx) => (
          <mesh key={`path-${idx}`} position={[p.x, 0.03, p.z]} receiveShadow>
            <boxGeometry args={[p.width, 0.04, p.depth]} />
            <meshStandardMaterial color="#cfc7ba" roughness={0.85} />
          </mesh>
        ))}

        {/* Carport Slab & Pergola Canopy */}
        {building.exteriorElements.carportPos && (
          <group>
            <mesh
              position={[
                building.exteriorElements.carportPos.x,
                0.03,
                building.exteriorElements.carportPos.z,
              ]}
              receiveShadow
            >
              <boxGeometry
                args={[
                  building.exteriorElements.carportPos.width,
                  0.05,
                  building.exteriorElements.carportPos.depth,
                ]}
              />
              <meshStandardMaterial color="#b7b1a7" roughness={0.82} />
            </mesh>
            {/* Carport Canopy Roof & Steel Columns */}
            <group
              position={[
                building.exteriorElements.carportPos.x,
                0,
                building.exteriorElements.carportPos.z,
              ]}
            >
              <mesh position={[0, 2.55, 0]} castShadow>
                <boxGeometry
                  args={[
                    building.exteriorElements.carportPos.width,
                    0.09,
                    building.exteriorElements.carportPos.depth,
                  ]}
                />
                <meshStandardMaterial color="#3c4149" roughness={0.6} />
              </mesh>
              {[
                [
                  -building.exteriorElements.carportPos.width / 2 + 0.14,
                  1.28,
                  building.exteriorElements.carportPos.depth / 2 - 0.14,
                ],
                [
                  building.exteriorElements.carportPos.width / 2 - 0.14,
                  1.28,
                  building.exteriorElements.carportPos.depth / 2 - 0.14,
                ],
                [
                  -building.exteriorElements.carportPos.width / 2 + 0.14,
                  1.28,
                  -building.exteriorElements.carportPos.depth / 2 + 0.14,
                ],
                [
                  building.exteriorElements.carportPos.width / 2 - 0.14,
                  1.28,
                  -building.exteriorElements.carportPos.depth / 2 + 0.14,
                ],
              ].map(([cx, cy, cz], i) => (
                <mesh key={i} position={[cx, cy, cz]} castShadow>
                  <boxGeometry args={[0.1, 2.52, 0.1]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.4} roughness={0.5} />
                </mesh>
              ))}
            </group>
          </group>
        )}

        {/* Stylized Tropical Trees */}
        {building.exteriorElements.trees?.map((tree, idx) => {
          const s = tree.scale ?? 1;
          return (
            <group
              key={`tree-${idx}`}
              position={[tree.x, 0, tree.z]}
              scale={[s, s, s]}
            >
              <mesh position={[0, 0.9, 0]} castShadow>
                <cylinderGeometry args={[0.1, 0.16, 1.8, 8]} />
                <meshStandardMaterial color="#6e4f3a" roughness={0.9} />
              </mesh>
              <mesh position={[0, 2.15, 0]} castShadow>
                <dodecahedronGeometry args={[0.92, 0]} />
                <meshStandardMaterial color="#4a7c52" roughness={0.85} />
              </mesh>
              <mesh position={[0.45, 2.5, 0.2]} castShadow>
                <dodecahedronGeometry args={[0.58, 0]} />
                <meshStandardMaterial color="#5c9163" roughness={0.85} />
              </mesh>
              <mesh position={[-0.4, 2.4, -0.25]} castShadow>
                <dodecahedronGeometry args={[0.54, 0]} />
                <meshStandardMaterial color="#3c6943" roughness={0.85} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* ===================== ROOMS BY FLOOR ===================== */}
      {building.rooms
        .filter((room) => room.floor <= maxVisibleFloor)
        .map((room) => {
          const yOffset = room.floor * building.floorHeight;
          const floorStyle = FLOOR_COLORS[room.floorMaterial];
          const isSelected = selectedRoomId === room.id;
          const isHovered = hoveredRoomId === room.id && viewMode === "dollhouse";
          const statusMeta = getStatusMeta(
            property.type === "rented_house"
              ? (property.wholePropertyStatus ?? "available")
              : room.status
          );
          const showCeiling =
            !room.openCeiling &&
            (viewMode === "walkthrough" ||
              (visibleFloor === "all" && room.floor < building.floorCount - 1));

          const isTopCutawayFloor =
            viewMode === "dollhouse" &&
            (visibleFloor === "all"
              ? false
              : room.floor === maxVisibleFloor);

          const showBadge =
            !room.isVoid &&
            viewMode === "dollhouse" &&
            (editor?.active ? editor.showRoomBadges : true) &&
            (editor?.active
              ? isTopCutawayFloor ||
                (visibleFloor === "all" && room.floor === building.floorCount - 1)
              : isTopCutawayFloor
                ? property.type === "boarding_house"
                  ? room.rentable ||
                    room.category === "kitchen" ||
                    room.category === "bedroom"
                  : room.category === "bedroom" ||
                    room.category === "living" ||
                    room.category === "kitchen"
                : visibleFloor === "all" &&
                  room.floor === building.floorCount - 1 &&
                  (property.type === "boarding_house"
                    ? room.rentable
                    : room.category === "bedroom" ||
                      room.category === "living" ||
                      room.category === "kitchen"));

          return (
            <group
              key={room.id}
              position={[room.bounds.x, yOffset, room.bounds.z]}
            >
              {/* Floor Slab (skipped for upper double-height voids) */}
              {!room.isVoid && (
                <mesh
                  position={[0, 0.05, 0]}
                  receiveShadow
                  castShadow
                  onClick={(e) => {
                    if (viewMode !== "dollhouse") return;
                    e.stopPropagation();
                    if (editor?.active && editor.placingItem) {
                      const rawX = e.point.x - room.bounds.x;
                      const rawZ = e.point.z - room.bounds.z;
                      const maxHalfX = Math.max(0.15, room.bounds.width / 2 - 0.1);
                      const maxHalfZ = Math.max(0.15, room.bounds.depth / 2 - 0.1);
                      const px = THREE.MathUtils.clamp(
                        snapCoord(rawX, editor.snapGrid),
                        -maxHalfX,
                        maxHalfX
                      );
                      const pz = THREE.MathUtils.clamp(
                        snapCoord(rawZ, editor.snapGrid),
                        -maxHalfZ,
                        maxHalfZ
                      );
                      editor.onPlaceFurniture(room.id, px, pz, e.shiftKey);
                      return;
                    }
                    onSelectRoom(room);
                  }}
                  onPointerMove={(e) => {
                    if (viewMode !== "dollhouse" || !editor?.active || !editor.placingItem) {
                      return;
                    }
                    e.stopPropagation();
                    const rawX = e.point.x - room.bounds.x;
                    const rawZ = e.point.z - room.bounds.z;
                    const maxHalfX = Math.max(0.15, room.bounds.width / 2 - 0.1);
                    const maxHalfZ = Math.max(0.15, room.bounds.depth / 2 - 0.1);
                    const px = THREE.MathUtils.clamp(
                      snapCoord(rawX, editor.snapGrid),
                      -maxHalfX,
                      maxHalfX
                    );
                    const pz = THREE.MathUtils.clamp(
                      snapCoord(rawZ, editor.snapGrid),
                      -maxHalfZ,
                      maxHalfZ
                    );
                    setPlacementGhost((prev) =>
                      prev &&
                      prev.roomId === room.id &&
                      prev.x === px &&
                      prev.z === pz
                        ? prev
                        : { roomId: room.id, x: px, z: pz }
                    );
                  }}
                  onPointerOver={(e) => {
                    if (viewMode !== "dollhouse") return;
                    e.stopPropagation();
                    setHoveredRoomId(room.id);
                    document.body.style.cursor =
                      editor?.active && editor.placingItem ? "crosshair" : "pointer";
                  }}
                  onPointerOut={() => {
                    setHoveredRoomId((prev) => (prev === room.id ? null : prev));
                    if (!dragRef.current) {
                      document.body.style.cursor = "auto";
                    }
                  }}
                >
                  <boxGeometry args={[room.bounds.width, 0.1, room.bounds.depth]} />
                  <meshStandardMaterial
                    color={floorStyle.color}
                    roughness={floorStyle.roughness}
                  />
                </mesh>
              )}

              {/* Status / Selection Floor Highlight Overlay */}
              {!room.isVoid &&
                viewMode === "dollhouse" &&
                (isSelected ||
                  isHovered ||
                  (showStatusOverlay &&
                    (room.rentable || property.type === "rented_house"))) && (
                  <mesh
                    position={[0, 0.106, 0]}
                    rotation={[-Math.PI / 2, 0, 0]}
                    raycast={() => null}
                  >
                    <planeGeometry
                      args={[room.bounds.width - 0.18, room.bounds.depth - 0.18]}
                    />
                    <meshBasicMaterial
                      color={
                        isSelected
                          ? "#9E472A"
                          : showStatusOverlay && room.rentable
                            ? statusMeta.hex
                            : "#234E3C"
                      }
                      transparent
                      opacity={
                        editor?.active
                          ? isSelected
                            ? 0.14
                            : isHovered
                              ? 0.12
                              : 0.08
                          : isSelected
                            ? 0.34
                            : isHovered
                              ? 0.22
                              : 0.14
                      }
                    />
                  </mesh>
                )}

              {/* Editor Selected Room Crisp Perimeter Frame */}
              {editor?.active && !room.isVoid && isSelected && viewMode === "dollhouse" && (
                <RoomOutlineFrame
                  width={room.bounds.width}
                  depth={room.bounds.depth}
                  color="#9E472A"
                />
              )}

              {/* 4 Walls with Real Cutout Openings */}
              {ALL_SIDES.map((side) => (
                <WallSegment
                  key={side}
                  side={side}
                  roomWidth={room.bounds.width}
                  roomDepth={room.bounds.depth}
                  height={building.floorHeight}
                  wallColor={room.wallColor ?? building.exteriorWallColor}
                  openings={room.openings.filter((o) => o.side === side)}
                  isOpenSide={room.openSides?.includes(side)}
                  hasRailing={room.railingSides?.includes(side)}
                  railingStyle={room.railingStyle}
                  isWalkthrough={viewMode === "walkthrough"}
                  accentWoodColor={building.accentWoodColor}
                />
              ))}

              {/* Furniture Pieces (interactive select & drag when Editor is active) */}
              <group position={[0, 0.1, 0]}>
                {room.furniture.map((item, idx) => {
                  const isFurnSelected =
                    Boolean(editor?.active) &&
                    editor?.selectedFurniture?.roomId === room.id &&
                    editor?.selectedFurniture?.index === idx;
                  const isFurnHovered =
                    Boolean(editor?.active) &&
                    !editor?.placingItem &&
                    hoveredFurniture?.roomId === room.id &&
                    hoveredFurniture?.index === idx;
                  const meta = isFurnSelected || isFurnHovered ? getFurnitureMeta(item.kind) : null;
                  const itemScale = item.scale ?? 1;

                  if (!editor?.active || viewMode !== "dollhouse") {
                    return <FurnitureMesh key={`${room.id}-f-${idx}`} item={item} />;
                  }

                  return (
                    <group
                      key={`${room.id}-f-${idx}`}
                      onPointerDown={(e) => {
                        if (e.button !== 0 || editor.placingItem) return;
                        e.stopPropagation();
                        onSelectRoom(room);
                        editor.onSelectFurniture(room.id, idx);

                        const floorY = yOffset + 0.1;
                        planeRef.current.set(new THREE.Vector3(0, 1, 0), -floorY);
                        let offsetX = 0;
                        let offsetZ = 0;
                        if (e.ray.intersectPlane(planeRef.current, hitPointRef.current)) {
                          offsetX = room.bounds.x + item.x - hitPointRef.current.x;
                          offsetZ = room.bounds.z + item.z - hitPointRef.current.z;
                        }
                        dragRef.current = {
                          roomId: room.id,
                          index: idx,
                          roomX: room.bounds.x,
                          roomZ: room.bounds.z,
                          roomW: room.bounds.width,
                          roomD: room.bounds.depth,
                          floorY,
                          offsetX,
                          offsetZ,
                          moved: false,
                        };
                        if (controlsRef.current && "enabled" in controlsRef.current) {
                          (controlsRef.current as { enabled: boolean }).enabled = false;
                        }
                        editor.onDraggingChange(true);
                        document.body.style.cursor = "grabbing";
                      }}
                      onClick={(e) => {
                        if (editor.placingItem) return;
                        e.stopPropagation();
                      }}
                      onPointerOver={(e) => {
                        if (editor.placingItem) return;
                        e.stopPropagation();
                        setHoveredFurniture({ roomId: room.id, index: idx });
                        if (!dragRef.current) {
                          document.body.style.cursor = "grab";
                        }
                      }}
                      onPointerOut={() => {
                        setHoveredFurniture((prev) =>
                          prev && prev.roomId === room.id && prev.index === idx
                            ? null
                            : prev
                        );
                        if (!dragRef.current) {
                          document.body.style.cursor = "auto";
                        }
                      }}
                    >
                      <FurnitureMesh item={item} />
                      {(isFurnSelected || isFurnHovered) && meta && (
                        <FurnitureSelectionGizmo
                          x={item.x}
                          z={item.z}
                          rotationY={item.rotationY ?? 0}
                          width={meta.footprint.width * itemScale}
                          depth={meta.footprint.depth * itemScale}
                          color={isFurnSelected ? "#9E472A" : "#234E3C"}
                          selected={isFurnSelected}
                        />
                      )}
                    </group>
                  );
                })}

                {/* Live 3D Ghost Preview when placing Household Furniture */}
                {editor?.active &&
                  viewMode === "dollhouse" &&
                  editor.placingItem &&
                  placementGhost &&
                  placementGhost.roomId === room.id && (() => {
                    const meta = getFurnitureMeta(editor.placingItem.kind);
                    const sc = editor.placingItem.scale;
                    return (
                      <NonInteractiveGhost>
                        <FurnitureMesh
                          item={{
                            kind: editor.placingItem.kind,
                            x: placementGhost.x,
                            z: placementGhost.z,
                            rotationY: editor.placingItem.rotationY,
                            color: editor.placingItem.color,
                            scale: sc,
                          }}
                        />
                        <FurnitureSelectionGizmo
                          x={placementGhost.x}
                          z={placementGhost.z}
                          rotationY={editor.placingItem.rotationY}
                          width={meta.footprint.width * sc}
                          depth={meta.footprint.depth * sc}
                          color="#234E3C"
                          selected
                        />
                      </NonInteractiveGhost>
                    );
                  })()}
              </group>

              {/* Ceiling Slab & Warm Ceiling Fixture (in Walkthrough / enclosed) */}
              {showCeiling &&
                room.category !== "balcony" &&
                room.category !== "terrace" && (
                  <group>
                    <mesh
                      position={[0, building.floorHeight - 0.04, 0]}
                      receiveShadow
                    >
                      <boxGeometry
                        args={[room.bounds.width, 0.08, room.bounds.depth]}
                      />
                      <meshStandardMaterial color="#f5f2ec" roughness={0.9} />
                    </mesh>
                    {room.hasSkylight ? (
                      <>
                        {/* Skylight ceiling shaft frame & daylight glow */}
                        <mesh position={[0.15, building.floorHeight - 0.09, 0.1]}>
                          <boxGeometry args={[0.92, 0.06, 0.72]} />
                          <meshStandardMaterial color="#2a2e35" roughness={0.5} />
                        </mesh>
                        <mesh position={[0.15, building.floorHeight - 0.105, 0.1]}>
                          <boxGeometry args={[0.8, 0.03, 0.6]} />
                          <meshStandardMaterial
                            color="#ffffff"
                            emissive={lightingMode === "day" ? "#e6f4ff" : "#3a4d6b"}
                            emissiveIntensity={lightingMode === "day" ? 1.4 : 0.35}
                          />
                        </mesh>
                        {/* Hanging white pendant LED bulb on thin cord */}
                        <mesh position={[-0.25, building.floorHeight - 0.42, -0.35]}>
                          <cylinderGeometry args={[0.006, 0.006, 0.68, 6]} />
                          <meshStandardMaterial color="#b44332" />
                        </mesh>
                        <mesh position={[-0.25, building.floorHeight - 0.78, -0.35]}>
                          <sphereGeometry args={[0.055, 12, 12]} />
                          <meshStandardMaterial
                            color="#fffdf5"
                            emissive="#fff2cc"
                            emissiveIntensity={lightingMode === "evening" ? 2.4 : 0.85}
                          />
                        </mesh>
                      </>
                    ) : (
                      /* Recessed Warm Ceiling Lamp */
                      <mesh position={[0, building.floorHeight - 0.1, 0]}>
                        <cylinderGeometry args={[0.18, 0.18, 0.03, 16]} />
                        <meshStandardMaterial
                          color="#fff7e6"
                          emissive="#ffdca8"
                          emissiveIntensity={
                            lightingMode === "evening"
                              ? 2.2
                              : viewMode === "walkthrough"
                                ? 0.9
                                : 0.2
                          }
                        />
                      </mesh>
                    )}
                  </group>
                )}

              {/* Warm Interior Point Light (active in evening or active walkthrough room) */}
              {(lightingMode === "evening" ||
                (viewMode === "walkthrough" && activeWalkRoomId === room.id)) &&
                room.category !== "balcony" &&
                room.category !== "terrace" && (
                  <pointLight
                    position={[0, building.floorHeight - 0.45, 0]}
                    intensity={lightingMode === "evening" ? 7 : 4.5}
                    distance={7.5}
                    decay={2}
                    color="#ffe2ba"
                  />
                )}

              {/* Interactive Room Badge in Dollhouse Cutaway Mode */}
              {showBadge && (
                <SceneHtml
                  position={[0, building.floorHeight + 0.35, 0]}
                  center
                  distanceFactor={16}
                  zIndexRange={[20, 0]}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectRoom(room);
                    }}
                    className={`group flex items-center gap-1.5 whitespace-nowrap border px-2 py-0.5 font-mono text-[11px] font-medium shadow-sm backdrop-blur-sm transition-all ${
                      isSelected
                        ? "scale-105 border-[#9E472A] bg-[#191714] text-[#FAF8F4]"
                        : "border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#191714] hover:scale-105 hover:border-[#191714]"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: room.rentable
                          ? statusMeta.hex
                          : "#64748b",
                      }}
                    />
                    <span>{room.code}</span>
                    {room.rentable && room.monthlyRent > 0 && (
                      <span
                        className={`text-[10px] font-medium ${
                          isSelected ? "text-stone-300" : "text-stone-500"
                        }`}
                      >
                        {formatIDR(room.monthlyRent).replace("Rp", "Rp ")}
                      </span>
                    )}
                  </button>
                </SceneHtml>
              )}
            </group>
          );
        })}

      {/* ===================== STAIRCASES ===================== */}
      {building.stairs.map((stair, idx) => (
        <StaircaseMesh
          key={`stair-${idx}`}
          stair={stair}
          floorHeight={building.floorHeight}
          accentWoodColor={building.accentWoodColor}
          visible={stair.fromFloor <= maxVisibleFloor}
        />
      ))}

      {/* ===================== REMOVABLE ROOF ===================== */}
      {showRoof && (
        <RoofMesh
          bounds={building.roofBounds}
          baseY={building.floorCount * building.floorHeight}
          roofStyle={building.roofStyle}
          roofColor={building.roofColor}
          accentWoodColor={building.accentWoodColor}
        />
      )}

      {/* ===================== EDITOR ARCHITECTURAL GRID ===================== */}
      {editor?.active && editor.showGrid && viewMode === "dollhouse" && (
        <gridHelper
          args={[
            editorGridSize,
            editorGridSize * 2,
            lightingMode === "day" ? "#9E472A" : "#C97C5D",
            lightingMode === "day" ? "#BFB6A7" : "#3A4252",
          ]}
          position={[0, editorGridY, 0]}
          raycast={() => null}
        />
      )}

      {/* ===================== WALKTHROUGH FLOOR WAYPOINTS ===================== */}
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

function StaircaseMesh({
  stair,
  floorHeight,
  accentWoodColor,
  visible,
}: {
  stair: StaircaseSpec;
  floorHeight: number;
  accentWoodColor: string;
  visible: boolean;
}) {
  if (!visible) return null;
  const isWhiteSteel = stair.style === "white_steel";
  const isKostConcrete = stair.style === "kost_concrete_iron";
  const isLWroughtIron = stair.style === "l_wrought_iron";
  const steps = isWhiteSteel ? 11 : isKostConcrete ? 13 : 12;
  const stepRise = floorHeight / steps;
  const stepRun = stair.depth / steps;
  const baseY = stair.fromFloor * floorHeight;

  let dirRotY = 0;
  if (stair.direction === "south") dirRotY = Math.PI;
  else if (stair.direction === "east") dirRotY = -Math.PI / 2;
  else if (stair.direction === "west") dirRotY = Math.PI / 2;

  const slopeAngle = Math.atan2(floorHeight, stair.depth);
  const hyp = Math.hypot(floorHeight, stair.depth);
  const railSide = stair.railingSide ?? (isWhiteSteel || isKostConcrete ? "right" : "none");
  const railOffsets: number[] =
    railSide === "both"
      ? [-stair.width / 2 - 0.02, stair.width / 2 + 0.02]
      : railSide === "left"
        ? [-stair.width / 2 - 0.02]
        : railSide === "right"
          ? [stair.width / 2 + 0.02]
          : [];

  if (isLWroughtIron) {
    // Authentic L-shaped concrete & wrought-iron staircase directly from 02-foto.jpg & 01-foto.jpg:
    // Lower flight climbs North (-Z) along West wall -> mid-landing with tall black iron security grille
    // -> turns 90 deg East (+X) climbing diagonally across the North wall above the tiled shared kitchen.
    const lowerSteps = 4;
    const upperSteps = 10;
    const landingY = floorHeight * 0.31;
    const lowerRise = landingY / lowerSteps;
    const upperRise = (floorHeight - landingY) / upperSteps;
    const lowerRun = 0.28;
    const upperRun = 0.28;
    const flightW = stair.width;
    const upperLen = upperSteps * upperRun;
    const upperSlope = Math.atan2(floorHeight - landingY, upperLen);
    const upperHyp = Math.hypot(floorHeight - landingY, upperLen);
    const lowerLen = lowerSteps * lowerRun;
    const lowerSlope = Math.atan2(landingY, lowerLen);
    const lowerHyp = Math.hypot(landingY, lowerLen);

    return (
      <group position={[stair.x, baseY, stair.z]}>
        {/* Lower flight climbing North (-Z) from Z = +1.68 to Z = +0.56 */}
        {Array.from({ length: lowerSteps }).map((_, i) => {
          const y = (i + 0.5) * lowerRise;
          const z = 0.52 + lowerLen - (i + 0.5) * lowerRun;
          return (
            <mesh key={`ls-${i}`} position={[0, y, z]} castShadow receiveShadow>
              <boxGeometry args={[flightW, (i + 1) * lowerRise, lowerRun + 0.02]} />
              <meshStandardMaterial color="#dfd8c8" roughness={0.5} />
            </mesh>
          );
        })}

        {/* Lower flight black iron handrail on East edge (+X) */}
        <mesh
          position={[flightW / 2 - 0.03, landingY / 2 + 0.78, 0.52 + lowerLen / 2]}
          rotation={[lowerSlope, 0, 0]}
          castShadow
        >
          <boxGeometry args={[0.045, 0.045, lowerHyp + 0.1]} />
          <meshStandardMaterial color="#22252a" metalness={0.48} roughness={0.45} />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => {
          const t = i / 4;
          return (
            <mesh
              key={`lb-${i}`}
              position={[
                flightW / 2 - 0.03,
                t * landingY + 0.4,
                0.52 + lowerLen - t * lowerLen,
              ]}
              castShadow
            >
              <boxGeometry args={[0.022, 0.82, 0.022]} />
              <meshStandardMaterial color="#22252a" metalness={0.48} roughness={0.45} />
            </mesh>
          );
        })}

        {/* Corner Mid-Landing Slab at (0, landingY, 0) */}
        <mesh position={[0, landingY / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[flightW + 0.06, landingY, 1.06]} />
          <meshStandardMaterial color="#e3ddd0" roughness={0.52} />
        </mesh>

        {/* Tall Black Wrought-Iron Security Grille Gate at Mid-Landing (upper-left of 02-foto.jpg) */}
        <group position={[0, landingY + 1.02, -0.44]}>
          <mesh position={[0, 0.96, 0]}>
            <boxGeometry args={[flightW - 0.04, 0.04, 0.04]} />
            <meshStandardMaterial color="#1f2228" metalness={0.52} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.96, 0]}>
            <boxGeometry args={[flightW - 0.04, 0.04, 0.04]} />
            <meshStandardMaterial color="#1f2228" metalness={0.52} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[flightW - 0.04, 0.03, 0.03]} />
            <meshStandardMaterial color="#1f2228" metalness={0.52} roughness={0.4} />
          </mesh>
          {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((gx, gi) => (
            <mesh key={gi} position={[gx, 0, 0]} castShadow>
              <boxGeometry args={[0.02, 1.92, 0.02]} />
              <meshStandardMaterial color="#1f2228" metalness={0.52} roughness={0.4} />
            </mesh>
          ))}
        </group>

        {/* White Structural Concrete Corner Pillar & Upper Arch Beam (02-foto.jpg) */}
        <mesh position={[flightW / 2 + 0.1, floorHeight / 2, 0.48]} castShadow receiveShadow>
          <boxGeometry args={[0.2, floorHeight, 0.2]} />
          <meshStandardMaterial color="#f2f3f0" roughness={0.84} />
        </mesh>
        <mesh
          position={[flightW / 2 + upperLen / 2 + 0.1, floorHeight - 0.11, 0.48]}
          castShadow
        >
          <boxGeometry args={[upperLen + 0.2, 0.22, 0.2]} />
          <meshStandardMaterial color="#f2f3f0" roughness={0.84} />
        </mesh>

        {/* Small White Dome CCTV Camera on Upper Stair Beam (visible in 02-foto.jpg) */}
        <group position={[flightW / 2 + upperLen * 0.65, floorHeight - 0.24, 0.48]}>
          <mesh>
            <cylinderGeometry args={[0.045, 0.05, 0.04, 12]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.025, 0.01]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshStandardMaterial color="#181b20" roughness={0.2} metalness={0.5} />
          </mesh>
        </group>

        {/* Upper Flight climbing East (+X) along North wall above the tiled shared kitchen */}
        {Array.from({ length: upperSteps }).map((_, i) => {
          const x = flightW / 2 + (i + 0.5) * upperRun;
          const y = landingY + (i + 0.5) * upperRise;
          return (
            <group key={`us-${i}`} position={[x, y, 0]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[upperRun + 0.03, upperRise + 0.04, flightW]} />
                <meshStandardMaterial color="#e5ded0" roughness={0.48} />
              </mesh>
              {/* White plastered stepped concrete side stringer facing South (+Z) */}
              <mesh position={[0, 0, flightW / 2 + 0.018]}>
                <boxGeometry args={[upperRun + 0.04, upperRise + 0.05, 0.035]} />
                <meshStandardMaterial color="#f2f3ef" roughness={0.82} />
              </mesh>
            </group>
          );
        })}

        {/* Sloped White Plastered Concrete Stair Waist Underside (visible in 01 & 02) */}
        <mesh
          position={[
            flightW / 2 + upperLen / 2,
            (landingY + floorHeight) / 2 - 0.14,
            0,
          ]}
          rotation={[0, 0, upperSlope]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[upperHyp, 0.16, flightW + 0.04]} />
          <meshStandardMaterial color="#efefe9" roughness={0.85} />
        </mesh>

        {/* Dark Wrought-Iron Handrail & Decorative Balusters along South Edge of Upper Flight */}
        <group position={[0, 0, flightW / 2 + 0.02]}>
          <mesh
            position={[
              flightW / 2 + upperLen / 2,
              (landingY + floorHeight) / 2 + 0.86,
              0,
            ]}
            rotation={[0, 0, upperSlope]}
            castShadow
          >
            <boxGeometry args={[upperHyp + 0.08, 0.045, 0.045]} />
            <meshStandardMaterial color="#252220" metalness={0.48} roughness={0.44} />
          </mesh>
          {Array.from({ length: 11 }).map((_, bIdx) => {
            const t = bIdx / 10;
            const bx = flightW / 2 + t * upperLen;
            const by = landingY + t * (floorHeight - landingY);
            return (
              <mesh key={`ub-${bIdx}`} position={[bx, by + 0.44, 0]} castShadow>
                <boxGeometry args={[0.022, 0.86, 0.022]} />
                <meshStandardMaterial color="#282422" metalness={0.48} roughness={0.44} />
              </mesh>
            );
          })}
        </group>
      </group>
    );
  }

  if (isKostConcrete) {
    // Concrete tiled staircase with white stringer/beam, ornate dark-iron railing, upper iron security grille & CCTV (02-foto-bangunan.jpg)
    return (
      <group position={[stair.x, baseY, stair.z]} rotation={[0, dirRotY, 0]}>
        {Array.from({ length: steps }).map((_, i) => {
          const y = (i + 0.5) * stepRise;
          const z = stair.depth / 2 - (i + 0.5) * stepRun;
          return (
            <group key={i} position={[0, y, z]}>
              {/* Cream-tiled concrete step riser & tread */}
              <mesh castShadow receiveShadow>
                <boxGeometry args={[stair.width, stepRise + 0.04, stepRun + 0.03]} />
                <meshStandardMaterial color="#e5ded0" roughness={0.48} />
              </mesh>
              {/* White stepped concrete side edge */}
              <mesh position={[stair.width / 2 + 0.015, 0, 0]}>
                <boxGeometry args={[0.03, stepRise + 0.05, stepRun + 0.04]} />
                <meshStandardMaterial color="#f1f1ed" roughness={0.8} />
              </mesh>
            </group>
          );
        })}

        {/* Sloped white plastered concrete stair waist soffit */}
        <mesh
          position={[0, floorHeight / 2 - 0.14, 0]}
          rotation={[slopeAngle, 0, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[stair.width + 0.05, 0.16, hyp]} />
          <meshStandardMaterial color="#eeefeb" roughness={0.85} />
        </mesh>

        {/* White concrete structural corner pillar & top beam (02-foto-bangunan.jpg) */}
        <mesh position={[stair.width / 2 + 0.09, floorHeight / 2, stair.depth / 2 - 0.15]} castShadow>
          <boxGeometry args={[0.16, floorHeight, 0.16]} />
          <meshStandardMaterial color="#f2f3ef" roughness={0.85} />
        </mesh>
        <mesh position={[0, floorHeight - 0.1, stair.depth / 2 - 0.15]} castShadow>
          <boxGeometry args={[stair.width + 0.34, 0.18, 0.16]} />
          <meshStandardMaterial color="#f2f3ef" roughness={0.85} />
        </mesh>

        {/* Small white CCTV security camera mounted on the upper stair beam (02) */}
        <group position={[0.12, floorHeight - 0.22, stair.depth / 2 - 0.15]}>
          <mesh>
            <cylinderGeometry args={[0.045, 0.05, 0.04, 12]} />
            <meshStandardMaterial color="#f4f5f6" roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.025, 0.01]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshStandardMaterial color="#1a1d22" roughness={0.2} metalness={0.5} />
          </mesh>
        </group>

        {/* Dark-iron ornate staircase handrail & balusters */}
        {railOffsets.map((rx, rIdx) => (
          <group key={`krail-${rIdx}`}>
            <mesh
              position={[rx, floorHeight / 2 + 0.88, 0]}
              rotation={[slopeAngle, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.045, 0.045, hyp + 0.08]} />
              <meshStandardMaterial color="#2a2422" roughness={0.48} metalness={0.45} />
            </mesh>
            {Array.from({ length: 11 }).map((__, bIdx) => {
              const t = bIdx / 10;
              const bz = stair.depth / 2 - t * stair.depth;
              const by = t * floorHeight;
              return (
                <mesh key={bIdx} position={[rx, by + 0.45, bz]} castShadow>
                  <boxGeometry args={[0.022, 0.88, 0.022]} />
                  <meshStandardMaterial color="#2c2624" roughness={0.48} metalness={0.45} />
                </mesh>
              );
            })}
          </group>
        ))}

        {/* Upper landing black iron vertical-bar security grille (left side of 02-foto-bangunan.jpg) */}
        <group position={[-stair.width / 2 - 0.04, floorHeight - 0.65, -stair.depth / 2 + 0.42]}>
          <mesh position={[0, 0.52, 0]}>
            <boxGeometry args={[0.03, 0.035, 0.78]} />
            <meshStandardMaterial color="#22252a" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <boxGeometry args={[0.03, 0.035, 0.78]} />
            <meshStandardMaterial color="#22252a" metalness={0.5} roughness={0.4} />
          </mesh>
          {[-0.32, -0.16, 0, 0.16, 0.32].map((gz, gi) => (
            <mesh key={gi} position={[0, 0, gz]}>
              <boxGeometry args={[0.022, 1.04, 0.022]} />
              <meshStandardMaterial color="#22252a" metalness={0.5} roughness={0.4} />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  return (
    <group position={[stair.x, baseY, stair.z]} rotation={[0, dirRotY, 0]}>
      {Array.from({ length: steps }).map((_, i) => {
        const y = (i + 0.5) * stepRise;
        const z = stair.depth / 2 - (i + 0.5) * stepRun;
        return (
          <group key={i} position={[0, y, z]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[stair.width, isWhiteSteel ? 0.05 : 0.08, stepRun + 0.025]} />
              <meshStandardMaterial
                color={isWhiteSteel ? "#e8e7e2" : accentWoodColor}
                roughness={0.6}
              />
            </mesh>
            {/* Dark charcoal front anti-slip tread nosing (seen in photos 11, 17, 22) */}
            {isWhiteSteel && (
              <mesh position={[0, 0.027, stepRun / 2 - 0.015]}>
                <boxGeometry args={[stair.width, 0.012, 0.04]} />
                <meshStandardMaterial color="#1f2328" roughness={0.5} />
              </mesh>
            )}
          </group>
        );
      })}
      {/* Side stringers */}
      {[-stair.width / 2 - 0.03, stair.width / 2 + 0.03].map((sx, idx) => (
        <mesh
          key={idx}
          position={[sx, floorHeight / 2, 0]}
          rotation={[slopeAngle, 0, 0]}
          castShadow
        >
          <boxGeometry args={[0.055, isWhiteSteel ? 0.14 : 0.18, hyp]} />
          <meshStandardMaterial
            color={isWhiteSteel ? "#f3f3f0" : "#2f343c"}
            metalness={isWhiteSteel ? 0.15 : 0.35}
            roughness={0.45}
          />
        </mesh>
      ))}
      {/* White Vertical-Bar Staircase Handrail */}
      {isWhiteSteel &&
        railOffsets.map((rx, rIdx) => (
          <group key={`srail-${rIdx}`}>
            {/* Sloped white steel top handrail */}
            <mesh
              position={[rx, floorHeight / 2 + 0.92, 0]}
              rotation={[slopeAngle, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.045, 0.045, hyp + 0.1]} />
              <meshStandardMaterial color="#f4f4f1" roughness={0.42} metalness={0.15} />
            </mesh>
            {/* Closely-spaced vertical white hollow balusters */}
            {Array.from({ length: 14 }).map((__, bIdx) => {
              const t = bIdx / 13;
              const bz = stair.depth / 2 - t * stair.depth;
              const by = t * floorHeight;
              return (
                <mesh key={bIdx} position={[rx, by + 0.48, bz]} castShadow>
                  <boxGeometry args={[0.024, 0.94, 0.024]} />
                  <meshStandardMaterial color="#f4f4f1" roughness={0.42} metalness={0.15} />
                </mesh>
              );
            })}
          </group>
        ))}
    </group>
  );
}

function RoofMesh({
  bounds,
  baseY,
  roofStyle,
  roofColor,
  accentWoodColor,
}: {
  bounds: { x: number; z: number; width: number; depth: number };
  baseY: number;
  roofStyle:
    | "tropical_gable"
    | "modern_flat"
    | "parapet_mono_red"
    | "stepped_modern_flat"
    | "non_ac_stepped_flat";
  roofColor: string;
  accentWoodColor: string;
}) {
  const ridgeHeight = 2.05;
  const halfW = bounds.width / 2;
  const slopeAngle = Math.atan2(ridgeHeight, halfW);
  const slopeLength = Math.hypot(halfW, ridgeHeight) + 0.35;

  const gableGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-halfW + 0.35, 0);
    shape.lineTo(halfW - 0.35, 0);
    shape.lineTo(0, ridgeHeight - 0.08);
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, [halfW]);

  if (roofStyle === "stepped_modern_flat" || roofStyle === "non_ac_stepped_flat") {
    // Multi-stepped white/cool-grey modern flat concrete overhang fascia & TV mast (04-foto-fasilitas-bersama.jpg)
    return (
      <group position={[bounds.x, baseY, bounds.z]}>
        {/* Main flat concrete roof slab */}
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[bounds.width + 0.2, 0.24, bounds.depth + 0.2]} />
          <meshStandardMaterial color="#dde0dc" roughness={0.85} />
        </mesh>

        {/* Dark waterproof roof deck membrane slightly recessed inside parapet */}
        <mesh position={[0, 0.25, -0.05]} receiveShadow>
          <boxGeometry args={[bounds.width - 0.25, 0.06, bounds.depth - 0.35]} />
          <meshStandardMaterial color={roofColor} roughness={0.82} />
        </mesh>

        {/* Left & Center-Front Iconic Stepped Multi-Tier Concrete Cornice Overhang (04) */}
        <group position={[-0.75, 0, bounds.depth / 2 + 0.32]}>
          {/* Lower fascia step */}
          <mesh position={[0, 0.08, -0.06]} castShadow receiveShadow>
            <boxGeometry args={[bounds.width - 1.4, 0.16, 0.72]} />
            <meshStandardMaterial color="#e4e6e2" roughness={0.82} />
          </mesh>
          {/* Mid stepped cornice molding */}
          <mesh position={[0, 0.24, 0.04]} castShadow receiveShadow>
            <boxGeometry args={[bounds.width - 1.15, 0.16, 0.86]} />
            <meshStandardMaterial color="#eceee9" roughness={0.8} />
          </mesh>
          {/* Upper crown lip */}
          <mesh position={[0, 0.39, 0.12]} castShadow>
            <boxGeometry args={[bounds.width - 1.0, 0.14, 0.94]} />
            <meshStandardMaterial color="#f3f4f0" roughness={0.78} />
          </mesh>
        </group>

        {/* Right-Side Lower Stepped Wing Fascia Overhang (above AC-201 window bay in 04) */}
        <group position={[bounds.width / 2 - 0.85, 0, bounds.depth / 2 + 0.22]}>
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.95, 0.22, 0.62]} />
            <meshStandardMaterial color="#e2e4e0" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.27, 0.06]} castShadow>
            <boxGeometry args={[2.05, 0.12, 0.7]} />
            <meshStandardMaterial color="#eef0ec" roughness={0.8} />
          </mesh>
        </group>

        {/* Side & Rear Low Parapet Walls */}
        <mesh position={[-bounds.width / 2 - 0.04, 0.34, 0]} castShadow>
          <boxGeometry args={[0.16, 0.34, bounds.depth + 0.24]} />
          <meshStandardMaterial color="#e3e5e1" roughness={0.85} />
        </mesh>
        <mesh position={[bounds.width / 2 + 0.04, 0.34, 0]} castShadow>
          <boxGeometry args={[0.16, 0.34, bounds.depth + 0.24]} />
          <meshStandardMaterial color="#e3e5e1" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.34, -bounds.depth / 2 - 0.04]} castShadow>
          <boxGeometry args={[bounds.width + 0.24, 0.34, 0.16]} />
          <meshStandardMaterial color="#e3e5e1" roughness={0.85} />
        </mesh>

        {/* Slim Rooftop TV Antenna Mast (visible center-top in 04-foto-fasilitas-bersama.jpg) */}
        <mesh position={[-0.25, 1.15, 0.4]}>
          <cylinderGeometry args={[0.018, 0.022, 1.85, 8]} />
          <meshStandardMaterial color="#8d949e" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  if (roofStyle === "parapet_mono_red") {
    const ribCount = Math.max(8, Math.floor(bounds.width / 0.52));
    return (
      <group position={[bounds.x, baseY, bounds.z]}>
        {/* White front overhang soffit */}
        <mesh position={[0, 0.04, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[bounds.width + 0.24, 0.09, bounds.depth + 0.65]} />
          <meshStandardMaterial color="#f0efe9" roughness={0.85} />
        </mesh>

        {/* Iconic bold black front parapet fascia beam (matches 02, 03, 04) */}
        <mesh position={[0, 0.24, bounds.depth / 2 + 0.56]} castShadow receiveShadow>
          <boxGeometry args={[bounds.width + 0.28, 0.42, 0.16]} />
          <meshStandardMaterial color="#23272d" roughness={0.62} />
        </mesh>

        {/* Side parapet cap trims */}
        {[-bounds.width / 2 - 0.1, bounds.width / 2 + 0.1].map((sx, i) => (
          <mesh key={i} position={[sx, 0.22, 0.24]} castShadow>
            <boxGeometry args={[0.14, 0.36, bounds.depth + 0.72]} />
            <meshStandardMaterial color="#2a2e35" roughness={0.65} />
          </mesh>
        ))}

        {/* Sloped reddish-terracotta corrugated metal roof behind parapet */}
        <group position={[0, 0.46, -0.05]} rotation={[-0.085, 0, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[bounds.width + 0.08, 0.09, bounds.depth + 0.15]} />
            <meshStandardMaterial color={roofColor} roughness={0.62} metalness={0.22} />
          </mesh>
          {/* Corrugated metal rib seams */}
          {Array.from({ length: ribCount }).map((_, idx) => {
            const rx = -bounds.width / 2 + ((idx + 0.5) / ribCount) * bounds.width;
            return (
              <mesh key={idx} position={[rx, 0.055, 0]} castShadow>
                <boxGeometry args={[0.045, 0.035, bounds.depth + 0.12]} />
                <meshStandardMaterial color="#872e26" roughness={0.58} metalness={0.25} />
              </mesh>
            );
          })}
          {/* Twin translucent skylight panels (one per unit, seen in 02-foto-bangunan.jpg) */}
          {[-2.0, 2.0].map((sx, i) => (
            <mesh key={`sky-${i}`} position={[sx, 0.06, 1.55]}>
              <boxGeometry args={[0.92, 0.04, 0.85]} />
              <meshStandardMaterial
                color="#e5f2fb"
                transparent
                opacity={0.78}
                roughness={0.18}
              />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  return (
    <group position={[bounds.x, baseY, bounds.z]}>
      {/* Teak Soffit Fascia Slab */}
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[bounds.width, 0.14, bounds.depth]} />
        <meshStandardMaterial color={accentWoodColor} roughness={0.65} />
      </mesh>

      {/* Left Roof Slope */}
      <mesh
        position={[-halfW / 2, ridgeHeight / 2 + 0.08, 0]}
        rotation={[0, 0, slopeAngle]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[slopeLength, 0.14, bounds.depth + 0.35]} />
        <meshStandardMaterial color={roofColor} roughness={0.72} />
      </mesh>

      {/* Right Roof Slope */}
      <mesh
        position={[halfW / 2, ridgeHeight / 2 + 0.08, 0]}
        rotation={[0, 0, -slopeAngle]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[slopeLength, 0.14, bounds.depth + 0.35]} />
        <meshStandardMaterial color={roofColor} roughness={0.72} />
      </mesh>

      {/* Ridge Cap */}
      <mesh position={[0, ridgeHeight + 0.12, 0]} castShadow>
        <boxGeometry args={[0.26, 0.16, bounds.depth + 0.4]} />
        <meshStandardMaterial color="#2a2e34" roughness={0.6} />
      </mesh>

      {/* Front & Back Gable Triangles */}
      <mesh
        geometry={gableGeo}
        position={[0, 0.08, bounds.depth / 2 - 0.35]}
        castShadow
      >
        <meshStandardMaterial color="#efe9df" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh
        geometry={gableGeo}
        position={[0, 0.08, -bounds.depth / 2 + 0.35]}
        castShadow
      >
        <meshStandardMaterial color="#efe9df" roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/**
 * Photo-accurate exterior compound for Kontrakan Mezzanine (Kav 8 No 1 / 59A):
 * Concrete courtyard, twin green turf strips, central planter bed & tropical foliage,
 * left white-block / right dusty-rose perimeter walls with charcoal base,
 * black steel front awning canopy & facade horizontal trim band,
 * central red-brick pier with concrete columns, and twin white vertical-bar steel gates.
 */
function MezzanineCompoundExterior({
  lotWidth,
  lotDepth,
  lightingMode,
  showCanopy,
}: {
  lotWidth: number;
  lotDepth: number;
  lightingMode: "day" | "evening";
  showCanopy: boolean;
}) {
  const gateBarsLeft = 16;
  const gateBarsRight = 16;

  return (
    <group>
      {/* Base paved concrete lot slab */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[lotWidth, 0.08, lotDepth]} />
        <meshStandardMaterial
          color={lightingMode === "day" ? "#d4d2cb" : "#3a3f48"}
          roughness={0.86}
        />
      </mesh>

      {/* Front street concrete apron (+Z beyond gate line) */}
      <mesh position={[0, -0.01, 8.35]} receiveShadow>
        <boxGeometry args={[lotWidth + 1.2, 0.07, 1.8]} />
        <meshStandardMaterial
          color={lightingMode === "day" ? "#bdb9af" : "#2f343d"}
          roughness={0.92}
        />
      </mesh>

      {/* Concrete paving slab joint lines in courtyard */}
      {[3.1, 4.3, 5.5, 6.7].map((gz, i) => (
        <mesh key={`cj-${i}`} position={[0, 0.022, gz]}>
          <boxGeometry args={[8.1, 0.004, 0.025]} />
          <meshStandardMaterial color="#9e9b93" roughness={0.9} />
        </mesh>
      ))}

      {/* Twin Green Artificial-Turf Strips in Left & Right Driveway Lanes (02, 03, 04) */}
      {[-2.62, 2.62].map((tx, idx) => (
        <mesh key={`turf-${idx}`} position={[tx, 0.026, 5.05]} receiveShadow>
          <boxGeometry args={[0.64, 0.015, 4.35]} />
          <meshStandardMaterial
            color={lightingMode === "day" ? "#2f8c43" : "#1f592c"}
            roughness={0.92}
          />
        </mesh>
      ))}

      {/* Central Courtyard Planter Bed & Lush Tropical Shrub / Palm (04-foto-bangunan.jpg) */}
      <group position={[0, 0, 4.45]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.3, 0.24, 2.35]} />
          <meshStandardMaterial color="#c6c2b8" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.12, 0.05, 2.16]} />
          <meshStandardMaterial color="#4a3b2e" roughness={0.95} />
        </mesh>
        {/* Central guava / leafy shrub */}
        <mesh position={[0, 0.88, -0.45]} castShadow>
          <dodecahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial color="#4c7f3b" roughness={0.86} />
        </mesh>
        <mesh position={[0.35, 1.25, -0.35]} castShadow>
          <dodecahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#5c9347" roughness={0.86} />
        </mesh>
        <mesh position={[-0.3, 1.15, -0.6]} castShadow>
          <dodecahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#3f6f31" roughness={0.86} />
        </mesh>
        {/* Front palm cluster in planter */}
        <mesh position={[0, 0.65, 0.55]} castShadow>
          <dodecahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#679b42" roughness={0.85} />
        </mesh>
      </group>

      {/* Low White Concrete Porch Bench/Planter Ledges right in front of Veranda (04) */}
      {[-1.15, 1.15].map((bx, i) => (
        <mesh key={`bench-${i}`} position={[bx, 0.26, 2.38]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.44, 0.34]} />
          <meshStandardMaterial color="#eae8e1" roughness={0.82} />
        </mesh>
      ))}

      {/* Left Side Planter Curb + Foliage along West Perimeter Wall */}
      <group position={[-3.82, 0, 4.1]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.24, 3.6]} />
          <meshStandardMaterial color="#c9c5bc" roughness={0.88} />
        </mesh>
        {[-1.1, -0.2, 0.85].map((pz, i) => (
          <mesh key={i} position={[0.02, 0.65 + (i === 0 ? 0.28 : 0), pz]} castShadow>
            <dodecahedronGeometry args={[i === 0 ? 0.42 : 0.3, 0]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#3f7337" : "#568a44"} roughness={0.86} />
          </mesh>
        ))}
      </group>

      {/* Right Side Planter Curb + Foliage along East Perimeter Wall */}
      <group position={[3.82, 0, 3.55]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.24, 2.7]} />
          <meshStandardMaterial color="#c9c5bc" roughness={0.88} />
        </mesh>
        {[-0.85, 0.2, 0.95].map((pz, i) => (
          <mesh key={i} position={[-0.02, 0.62 + (i === 0 ? 0.25 : 0), pz]} castShadow>
            <dodecahedronGeometry args={[i === 0 ? 0.4 : 0.28, 0]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#4d823b" : "#3a6933"} roughness={0.86} />
          </mesh>
        ))}
      </group>

      {/* Left (West) Perimeter Wall: Off-White Concrete Block Upper + Charcoal Wainscot (02, 04) */}
      <group position={[-4.22, 0, 4.35]}>
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 1.44, 6.4]} />
          <meshStandardMaterial color="#555a61" roughness={0.88} />
        </mesh>
        <mesh position={[0, 2.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 1.62, 6.4]} />
          <meshStandardMaterial color="#e6e5df" roughness={0.9} />
        </mesh>
      </group>

      {/* Right (East) Perimeter Wall: Dusty Rose Plaster Upper + Charcoal Wainscot (02, 03, 04) */}
      <group position={[4.22, 0, 4.35]}>
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 1.44, 6.4]} />
          <meshStandardMaterial color="#555a61" roughness={0.88} />
        </mesh>
        <mesh position={[0, 2.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.2, 1.62, 6.4]} />
          <meshStandardMaterial color="#d9b4ac" roughness={0.88} />
        </mesh>
      </group>

      {/* Back Lot Perimeter Wall behind the outdoor utility yards */}
      <mesh position={[0, 1.15, -7.85]} castShadow receiveShadow>
        <boxGeometry args={[8.64, 2.3, 0.18]} />
        <meshStandardMaterial color="#dedcd5" roughness={0.9} />
      </mesh>

      {/* ===================== FRONT FENCE: RED-BRICK PIER + TWIN WHITE GATES (02, 03) ===================== */}
      <group position={[0, 0, 7.5]}>
        {/* Central Exposed Red-Brick Feature Wall */}
        <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.06, 2.04, 0.24]} />
          <meshStandardMaterial color="#9c3f2e" roughness={0.88} />
        </mesh>
        {/* Subtle horizontal brick mortar lines */}
        {[0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75].map((by, i) => (
          <mesh key={`bm-${i}`} position={[0, by, 0]}>
            <boxGeometry args={[2.08, 0.015, 0.25]} />
            <meshStandardMaterial color="#6e3328" roughness={0.92} />
          </mesh>
        ))}
        {/* Flanking Raw Grey Concrete Pillars + Top Lintel Cap */}
        {[-1.16, 1.16].map((px, i) => (
          <mesh key={`cp-${i}`} position={[px, 1.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.28, 2.16, 0.3]} />
            <meshStandardMaterial color="#a9a59c" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, 2.12, 0]} castShadow>
          <boxGeometry args={[2.62, 0.14, 0.32]} />
          <meshStandardMaterial color="#a4a097" roughness={0.9} />
        </mesh>

        {/* Left White Vertical-Bar Folding Steel Gate (X = -4.12 to -1.30) */}
        <group position={[-2.71, 0, 0]}>
          <mesh position={[0, 1.82, 0]} castShadow>
            <boxGeometry args={[2.8, 0.055, 0.055]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[2.8, 0.055, 0.055]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.97, 0]}>
            <boxGeometry args={[2.8, 0.035, 0.035]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
          </mesh>
          {Array.from({ length: gateBarsLeft }).map((_, idx) => {
            const x = -1.38 + (idx / (gateBarsLeft - 1)) * 2.76;
            const isPost = idx === 0 || idx === gateBarsLeft - 1 || idx === Math.floor(gateBarsLeft / 2);
            return (
              <mesh key={idx} position={[x, 0.97, 0]} castShadow>
                <boxGeometry args={[isPost ? 0.05 : 0.026, 1.74, isPost ? 0.05 : 0.026]} />
                <meshStandardMaterial color="#f6f6f4" roughness={0.4} metalness={0.2} />
              </mesh>
            );
          })}
        </group>

        {/* Right White Vertical-Bar Folding Steel Gate (X = +1.30 to +4.12) */}
        <group position={[2.71, 0, 0]}>
          <mesh position={[0, 1.82, 0]} castShadow>
            <boxGeometry args={[2.8, 0.055, 0.055]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow>
            <boxGeometry args={[2.8, 0.055, 0.055]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.97, 0]}>
            <boxGeometry args={[2.8, 0.035, 0.035]} />
            <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
          </mesh>
          {Array.from({ length: gateBarsRight }).map((_, idx) => {
            const x = -1.38 + (idx / (gateBarsRight - 1)) * 2.76;
            const isPost = idx === 0 || idx === gateBarsRight - 1 || idx === Math.floor(gateBarsRight / 2);
            return (
              <mesh key={idx} position={[x, 0.97, 0]} castShadow>
                <boxGeometry args={[isPost ? 0.05 : 0.026, 1.74, isPost ? 0.05 : 0.026]} />
                <meshStandardMaterial color="#f6f6f4" roughness={0.4} metalness={0.2} />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* ===================== FRONT BLACK STEEL FACADE TRIM & AWNING CANOPY (04) ===================== */}
      {/* Horizontal black steel trim band across front facade above doors & windows */}
      <mesh position={[0, 2.38, 1.28]} castShadow>
        <boxGeometry args={[8.12, 0.12, 0.08]} />
        <meshStandardMaterial color="#1f2329" roughness={0.48} metalness={0.35} />
      </mesh>
      {/* Center vertical black steel divider pillar between Unit A and Unit B */}
      <mesh position={[0, 1.5, 1.28]} castShadow>
        <boxGeometry args={[0.12, 2.8, 0.1]} />
        <meshStandardMaterial color="#1f2329" roughness={0.48} metalness={0.35} />
      </mesh>

      {showCanopy && (
        <group>
          {/* Full-width dark steel front awning canopy over veranda */}
          <group position={[0, 2.74, 2.08]} rotation={[0.09, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[8.28, 0.07, 1.85]} />
              <meshStandardMaterial color="#252930" roughness={0.5} metalness={0.38} />
            </mesh>
            {/* Dark fascia front lip */}
            <mesh position={[0, -0.02, 0.92]} castShadow>
              <boxGeometry args={[8.32, 0.12, 0.06]} />
              <meshStandardMaterial color="#1b1f25" roughness={0.45} metalness={0.4} />
            </mesh>
          </group>
          {/* 3 slim black steel support columns (Left, Center, Right) */}
          {[-4.02, 0, 4.02].map((cx, i) => (
            <mesh key={`cancol-${i}`} position={[cx, 1.34, 2.86]} castShadow>
              <boxGeometry args={[0.09, 2.68, 0.09]} />
              <meshStandardMaterial color="#1f2329" roughness={0.45} metalness={0.45} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

/**
 * Unified photo-accurate exterior compound for Kost Achmad Raihan (Wonokromo, Surabaya)
 * Shared by both Tipe Non-AC (1st Floor) and Tipe AC (2nd Floor) because they are the same house.
 * Modeled directly from 04-foto-fasilitas-bersama.jpg / 04-foto.jpg:
 * - Concrete driveway apron & front carport courtyard (Z: +3.0 to +6.6)
 * - Full-width forest-green steel folding gate with spear pickets, solid left backing & right X-lattice bracing
 * - Flanking white plastered masonry gate pillars
 * - Curbside bright-green utility bin, green planter box & clay potted tropical shrubs
 * - Tall front-left breadfruit (sukun) tree + slender ornamental tree
 * - Right-side curved smoky-brown translucent polycarbonate carport canopy with dark steel arch ribs, purlins & posts
 * - Right tall corrugated metal privacy fence wall, left concrete boundary wall & rear perimeter wall
 * - 1F/2F projecting horizontal concrete fascia band, far-left cantilevered 2F balcony extension & 2F louver privacy band
 */
function KostAchmadRaihanExterior({
  lotWidth,
  lotDepth,
  floorHeight,
  lightingMode,
  showUpperFacade,
}: {
  lotWidth: number;
  lotDepth: number;
  floorHeight: number;
  lightingMode: "day" | "evening";
  showUpperFacade: boolean;
}) {
  const gateZ = 6.65;
  const gatePicketCount = 38;
  const archSegments = 10;
  const canopyWidth = 4.5; // covers right half X: +0.05 to +4.55
  const canopyDepth = 3.5; // covers Z: +3.05 to +6.55
  const canopyCenterX = 2.3;
  const canopyCenterZ = 4.8;
  const canopyBaseY = 2.62;
  const canopyArchRise = 0.64;

  return (
    <group>
      {/* Base paved concrete lot slab */}
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[lotWidth, 0.08, lotDepth]} />
        <meshStandardMaterial
          color={lightingMode === "day" ? "#cfcdc6" : "#383d45"}
          roughness={0.88}
        />
      </mesh>

      {/* Street concrete driveway apron in front of green gate (+Z) */}
      <mesh position={[0, 0.01, 7.72]} receiveShadow>
        <boxGeometry args={[lotWidth + 0.8, 0.06, 2.05]} />
        <meshStandardMaterial
          color={lightingMode === "day" ? "#bab6ad" : "#2d323a"}
          roughness={0.94}
        />
      </mesh>

      {/* Subtle driveway expansion seams */}
      {[-1.5, 1.5].map((sx, i) => (
        <mesh key={`ds-${i}`} position={[sx, 0.042, 7.72]}>
          <boxGeometry args={[0.03, 0.005, 2.0]} />
          <meshStandardMaterial color="#8f8c84" roughness={0.9} />
        </mesh>
      ))}

      {/* ===================== SIDE & REAR LOT PERIMETER WALLS ===================== */}
      {/* Right (East) tall corrugated metal privacy fence wall (seen right edge of 04) */}
      <group position={[4.66, 0, 4.82]}>
        <mesh position={[0, 2.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 4.3, 3.7]} />
          <meshStandardMaterial color="#aeb4bc" roughness={0.62} metalness={0.32} />
        </mesh>
        {[-1.4, -0.84, -0.28, 0.28, 0.84, 1.4].map((rz, idx) => (
          <mesh key={idx} position={[-0.08, 2.15, rz]}>
            <boxGeometry args={[0.03, 4.2, 0.04]} />
            <meshStandardMaterial color="#8e959e" roughness={0.55} metalness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Left (West) concrete side yard boundary wall */}
      <mesh position={[-4.66, 1.22, 4.82]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 2.44, 3.7]} />
        <meshStandardMaterial color="#dedfd9" roughness={0.88} />
      </mesh>

      {/* Rear lot perimeter wall */}
      <mesh position={[0, 1.22, -7.8]} castShadow receiveShadow>
        <boxGeometry args={[9.5, 2.44, 0.18]} />
        <meshStandardMaterial color="#d8d7d0" roughness={0.9} />
      </mesh>

      {/* ===================== FULL-WIDTH FOREST-GREEN FOLDING STEEL GATE (04) ===================== */}
      <group position={[0, 0, gateZ]}>
        {/* Left & Right White Plastered Gate Pillars */}
        {[-4.55, 4.55].map((px, i) => (
          <group key={`gp-${i}`} position={[px, 0, 0]}>
            <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.42, 2.04, 0.42]} />
              <meshStandardMaterial color="#e7e7e2" roughness={0.86} />
            </mesh>
            <mesh position={[0, 2.07, 0]} castShadow>
              <boxGeometry args={[0.48, 0.08, 0.48]} />
              <meshStandardMaterial color="#d9dad5" roughness={0.85} />
            </mesh>
          </group>
        ))}

        {/* Solid Dark-Green Lower Sheet-Metal Gate Kickplate */}
        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.68, 0.44, 0.05]} />
          <meshStandardMaterial color="#185a34" roughness={0.52} metalness={0.28} />
        </mesh>

        {/* Horizontal Gate Frame Rails (Bottom, Mid, Top) */}
        {[0.48, 1.28, 1.66].map((ry, i) => (
          <mesh key={`gr-${i}`} position={[0, ry, 0]} castShadow>
            <boxGeometry args={[8.68, 0.048, 0.055]} />
            <meshStandardMaterial color="#154d2c" roughness={0.5} metalness={0.3} />
          </mesh>
        ))}

        {/* Left Side Solid Corrugated Green Backing Panel (04-foto) */}
        <mesh position={[-2.18, 1.06, -0.015]} castShadow>
          <boxGeometry args={[4.2, 1.16, 0.032]} />
          <meshStandardMaterial color="#1c643a" roughness={0.58} metalness={0.25} />
        </mesh>

        {/* Right Side Folding Gate Leaves Backing + X-Lattice Bracing */}
        <mesh position={[2.18, 1.06, -0.015]} castShadow>
          <boxGeometry args={[4.2, 1.16, 0.028]} />
          <meshStandardMaterial color="#1e6c3f" roughness={0.54} metalness={0.28} />
        </mesh>
        {[0.55, 1.62, 2.68, 3.74].map((dx, i) => (
          <group key={`xd-${i}`} position={[dx, 0.9, 0.02]}>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.76, 0.024, 0.024]} />
              <meshStandardMaterial color="#124427" roughness={0.5} metalness={0.32} />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.76, 0.024, 0.024]} />
              <meshStandardMaterial color="#124427" roughness={0.5} metalness={0.32} />
            </mesh>
          </group>
        ))}

        {/* Vertical Pointed Green Steel Pickets across full gate width */}
        {Array.from({ length: gatePicketCount }).map((_, idx) => {
          const t = idx / (gatePicketCount - 1);
          const gx = -4.28 + t * 8.56;
          const isFoldSeam = idx === 0 || idx === gatePicketCount - 1 || idx % 9 === 0;
          return (
            <group key={`pk-${idx}`} position={[gx, 0, 0.01]}>
              <mesh position={[0, 1.06, 0]} castShadow>
                <boxGeometry
                  args={[isFoldSeam ? 0.045 : 0.024, 1.72, isFoldSeam ? 0.05 : 0.026]}
                />
                <meshStandardMaterial color="#1a6136" roughness={0.48} metalness={0.32} />
              </mesh>
              {/* Pointed spear finial tip */}
              <mesh position={[0, 1.95, 0]}>
                <coneGeometry args={[0.02, 0.09, 4]} />
                <meshStandardMaterial color="#16532f" roughness={0.45} metalness={0.35} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* ===================== OUTSIDE-GATE GREEN BIN, POTS & TROPICAL TREES (LEFT, 04) ===================== */}
      {/* Iconic Bright-Green Utility / Trash Box outside left gate */}
      <group position={[-3.18, 0, 7.18]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.86, 0.72, 0.56]} />
          <meshStandardMaterial color="#279253" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.74, 0]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.92, 0.065, 0.62]} />
          <meshStandardMaterial color="#2ea45f" roughness={0.55} />
        </mesh>
      </group>

      {/* Cluster of Clay Pots & Green Square Planter Box along Left Gate */}
      {[
        { x: -2.38, z: 7.2, r: 0.16, h: 0.3, fh: 0.55, pot: "#9a958b", leaf: "#336d32" },
        { x: -1.94, z: 7.24, r: 0.15, h: 0.34, fh: 0.68, pot: "#c8b99e", leaf: "#42853c" },
        { x: -1.54, z: 7.22, r: 0.14, h: 0.28, fh: 0.52, pot: "#d4c5ab", leaf: "#3a7836" },
      ].map((p, idx) => (
        <group key={`pot-${idx}`} position={[p.x, 0, p.z]}>
          <mesh position={[0, p.h / 2, 0]} castShadow>
            <cylinderGeometry args={[p.r, p.r * 0.8, p.h, 10]} />
            <meshStandardMaterial color={p.pot} roughness={0.82} />
          </mesh>
          <mesh position={[0, p.h + p.fh * 0.42, 0]} castShadow>
            <dodecahedronGeometry args={[p.fh * 0.45, 0]} />
            <meshStandardMaterial color={p.leaf} roughness={0.86} />
          </mesh>
        </group>
      ))}
      <group position={[-1.08, 0, 7.12]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.52, 0.44, 0.44]} />
          <meshStandardMaterial color="#289454" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#3c7d3c" roughness={0.86} />
        </mesh>
      </group>

      {/* Tall Lush Tropical Breadfruit (Sukun) Tree rising on Left Front (04) */}
      <group position={[-2.4, 0, 5.75]}>
        <mesh position={[0, 2.35, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.22, 4.7, 9]} />
          <meshStandardMaterial color="#5c4635" roughness={0.92} />
        </mesh>
        <mesh position={[-0.25, 3.65, 0.25]} castShadow>
          <dodecahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color="#2f6632" roughness={0.86} />
        </mesh>
        <mesh position={[0.45, 4.4, -0.1]} castShadow>
          <dodecahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial color="#3c793b" roughness={0.86} />
        </mesh>
        <mesh position={[-0.35, 5.15, 0.1]} castShadow>
          <dodecahedronGeometry args={[1.12, 1]} />
          <meshStandardMaterial color="#367038" roughness={0.86} />
        </mesh>
        <mesh position={[0.2, 5.95, 0.18]} castShadow>
          <dodecahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial color="#468642" roughness={0.85} />
        </mesh>
        {/* Secondary slender variegated ornamental tree right beside trunk */}
        <group position={[1.45, 0, 0.28]}>
          <mesh position={[0, 1.55, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.068, 3.1, 7]} />
            <meshStandardMaterial color="#67543f" roughness={0.9} />
          </mesh>
          {[1.3, 2.1, 2.95, 3.65].map((ly, li) => (
            <mesh key={li} position={[0, ly, 0]} castShadow>
              <dodecahedronGeometry args={[0.42 - li * 0.03, 0]} />
              <meshStandardMaterial
                color={li % 2 === 0 ? "#5a8c32" : "#7ca83e"}
                roughness={0.85}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* ===================== UPPER FACADE, LEFT 2F TERRACE & CURVED CANOPY (04) ===================== */}
      {showUpperFacade && (
        <group>
          {/* Horizontal 1F/2F projecting white concrete floor-band fascia ledge */}
          <mesh position={[0, floorHeight - 0.04, 3.18]} castShadow receiveShadow>
            <boxGeometry args={[9.25, 0.22, 0.44]} />
            <meshStandardMaterial color="#dfe1dc" roughness={0.84} />
          </mesh>

          {/* Left Cantilevered 2F Concrete Terrace Wing with Horizontal Pipe Railings (far-left of 04) */}
          <group position={[-3.32, floorHeight, 3.58]}>
            <mesh position={[0, -0.06, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.36, 0.16, 1.15]} />
              <meshStandardMaterial color="#dde1e5" roughness={0.84} />
            </mesh>
            {/* Front & West Low Plaster Curb */}
            <mesh position={[0, 0.14, 0.52]} castShadow>
              <boxGeometry args={[2.36, 0.26, 0.12]} />
              <meshStandardMaterial color="#e5e8eb" roughness={0.85} />
            </mesh>
            <mesh position={[-1.12, 0.14, 0]} castShadow>
              <boxGeometry args={[0.12, 0.26, 1.15]} />
              <meshStandardMaterial color="#e5e8eb" roughness={0.85} />
            </mesh>
            {/* 3 Horizontal Metal Pipe Rails */}
            {[0.44, 0.68, 0.92].map((ry, i) => (
              <React.Fragment key={`lb-r-${i}`}>
                <mesh position={[0, ry, 0.52]} castShadow>
                  <boxGeometry args={[2.32, 0.028, 0.028]} />
                  <meshStandardMaterial color="#6d747d" metalness={0.45} roughness={0.42} />
                </mesh>
                <mesh position={[-1.12, ry, 0]} castShadow>
                  <boxGeometry args={[0.028, 0.028, 1.12]} />
                  <meshStandardMaterial color="#6d747d" metalness={0.45} roughness={0.42} />
                </mesh>
              </React.Fragment>
            ))}
            {/* Support pillar underneath far-left corner */}
            <mesh position={[-1.08, -floorHeight / 2, 0.48]} castShadow>
              <boxGeometry args={[0.16, floorHeight, 0.16]} />
              <meshStandardMaterial color="#dce0e4" roughness={0.85} />
            </mesh>
          </group>

          {/* 2F Center-Right White Horizontal Louver Privacy Band above Curved Canopy (04) */}
          <group position={[0.98, floorHeight + 1.52, 3.06]}>
            {[-0.44, -0.22, 0.0, 0.22, 0.44].map((ly, i) => (
              <mesh key={`fl-${i}`} position={[0, ly, 0]} castShadow>
                <boxGeometry args={[1.6, 0.058, 0.06]} />
                <meshStandardMaterial color="#e6e9ec" roughness={0.78} />
              </mesh>
            ))}
          </group>

          {/* Arched Translucent Smoky-Brown Polycarbonate Carport Canopy (Right Half) */}
          <group position={[canopyCenterX, canopyBaseY, canopyCenterZ]}>
            {Array.from({ length: archSegments }).map((_, idx) => {
              const t0 = idx / archSegments;
              const t1 = (idx + 1) / archSegments;
              const x0 = -canopyWidth / 2 + t0 * canopyWidth;
              const x1 = -canopyWidth / 2 + t1 * canopyWidth;
              const y0 = canopyArchRise * (1 - Math.pow(2 * t0 - 1, 2));
              const y1 = canopyArchRise * (1 - Math.pow(2 * t1 - 1, 2));
              const midX = (x0 + x1) / 2;
              const midY = (y0 + y1) / 2;
              const segLen = Math.hypot(x1 - x0, y1 - y0) + 0.015;
              const angle = Math.atan2(y1 - y0, x1 - x0);
              return (
                <group
                  key={`arch-${idx}`}
                  position={[midX, midY, 0]}
                  rotation={[0, 0, angle]}
                >
                  {/* Translucent smoky-brown polycarbonate roof sheet */}
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[segLen, 0.03, canopyDepth]} />
                    <meshStandardMaterial
                      color="#6b4534"
                      transparent
                      opacity={0.74}
                      roughness={0.22}
                      metalness={0.18}
                    />
                  </mesh>
                  {/* Curved dark steel arch ribs (front, mid, back) */}
                  {[-canopyDepth / 2 + 0.06, 0, canopyDepth / 2 - 0.06].map((rz, rIdx) => (
                    <mesh key={rIdx} position={[0, -0.028, rz]}>
                      <boxGeometry args={[segLen, 0.045, 0.045]} />
                      <meshStandardMaterial color="#3c424a" metalness={0.5} roughness={0.42} />
                    </mesh>
                  ))}
                </group>
              );
            })}

            {/* Longitudinal steel purlins running front-to-back along the arch */}
            {[-0.36, 0, 0.36].map((frac, pIdx) => {
              const px = frac * canopyWidth;
              const py = canopyArchRise * (1 - Math.pow(frac * 2, 2)) - 0.03;
              return (
                <mesh key={`pl-${pIdx}`} position={[px, py, 0]}>
                  <boxGeometry args={[0.04, 0.04, canopyDepth]} />
                  <meshStandardMaterial color="#3a4048" metalness={0.5} roughness={0.42} />
                </mesh>
              );
            })}

            {/* Slim Dark Steel Carport Support Columns */}
            {[
              [-canopyWidth / 2 + 0.08, -canopyBaseY / 2, canopyDepth / 2 - 0.12],
              [canopyWidth / 2 - 0.08, -canopyBaseY / 2, canopyDepth / 2 - 0.12],
              [-canopyWidth / 2 + 0.08, -canopyBaseY / 2, -canopyDepth / 2 + 0.12],
            ].map(([sx, sy, sz], i) => (
              <mesh key={`cp-${i}`} position={[sx, sy, sz]} castShadow>
                <boxGeometry args={[0.075, canopyBaseY, 0.075]} />
                <meshStandardMaterial color="#3c424a" metalness={0.5} roughness={0.45} />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </group>
  );
}

function WalkWaypoint({
  targetRoom,
  currentFloor,
  floorHeight,
  onClick,
}: {
  targetRoom: RoomSpec;
  currentFloor: number;
  floorHeight: number;
  onClick: () => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const y = targetRoom.floor * floorHeight + 0.14;

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const pulse = 1 + Math.sin(clock.getElapsedTime() * 3.2) * 0.1;
    ringRef.current.scale.set(pulse, pulse, 1);
  });

  const floorHint =
    targetRoom.floor > currentFloor
      ? "↑ Upstairs: "
      : targetRoom.floor < currentFloor
        ? "↓ Downstairs: "
        : "→ ";

  return (
    <group position={[targetRoom.walkPoint.x, y, targetRoom.walkPoint.z]}>
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <ringGeometry args={[0.24, 0.36, 28]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.92} side={THREE.DoubleSide} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <circleGeometry args={[0.18, 24]} />
        <meshBasicMaterial color="#b8643b" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <SceneHtml position={[0, 0.55, 0]} center zIndexRange={[25, 0]}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="flex items-center gap-1 whitespace-nowrap rounded-full border border-white/70 bg-[#181a1f]/88 px-3 py-1 text-xs font-medium text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#b8643b]"
        >
          <span>
            {floorHint}
            {targetRoom.code}
          </span>
        </button>
      </SceneHtml>
    </group>
  );
}

function RoomOutlineFrame({
  width,
  depth,
  color,
}: {
  width: number;
  depth: number;
  color: string;
}) {
  const thickness = 0.06;
  const y = 0.114;
  return (
    <group raycast={() => null}>
      <mesh position={[0, y, -depth / 2 + thickness / 2]} raycast={() => null}>
        <boxGeometry args={[width, 0.018, thickness]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[0, y, depth / 2 - thickness / 2]} raycast={() => null}>
        <boxGeometry args={[width, 0.018, thickness]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[-width / 2 + thickness / 2, y, 0]} raycast={() => null}>
        <boxGeometry args={[thickness, 0.018, depth]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[width / 2 - thickness / 2, y, 0]} raycast={() => null}>
        <boxGeometry args={[thickness, 0.018, depth]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function FurnitureSelectionGizmo({
  x,
  z,
  rotationY,
  width,
  depth,
  color,
  selected,
}: {
  x: number;
  z: number;
  rotationY: number;
  width: number;
  depth: number;
  color: string;
  selected: boolean;
}) {
  const pad = 0.09;
  const w = Math.max(0.38, width + pad * 2);
  const d = Math.max(0.38, depth + pad * 2);
  const bar = selected ? 0.042 : 0.026;
  const y = 0.022;

  return (
    <group position={[x, y, z]} rotation={[0, rotationY, 0]} raycast={() => null}>
      {/* Soft footprint tint */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, 0]} raycast={() => null}>
        <planeGeometry args={[w, d]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.18 : 0.1} />
      </mesh>
      {/* 4 perimeter outline bars */}
      <mesh position={[0, 0, -d / 2]} raycast={() => null}>
        <boxGeometry args={[w, 0.014, bar]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[0, 0, d / 2]} raycast={() => null}>
        <boxGeometry args={[w, 0.014, bar]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[-w / 2, 0, 0]} raycast={() => null}>
        <boxGeometry args={[bar, 0.014, d]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[w / 2, 0, 0]} raycast={() => null}>
        <boxGeometry args={[bar, 0.014, d]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {/* Front-facing direction indicator arrow (+Z) */}
      {selected && (
        <mesh
          position={[0, 0.008, d / 2 + 0.14]}
          rotation={[Math.PI / 2, 0, 0]}
          raycast={() => null}
        >
          <coneGeometry args={[0.1, 0.2, 3]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}

function NonInteractiveGhost({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.raycast = () => {};
      }
    });
  });

  return <group ref={groupRef}>{children}</group>;
}

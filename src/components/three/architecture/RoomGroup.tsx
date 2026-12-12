"use client";

import React from "react";
import type { ThreeEvent } from "@react-three/fiber";
import type {
  FloorMaterial,
  FurnitureItem,
  FurnitureKind,
  PropertyType,
  RoomSpec,
  RoomStatus,
  WallSide,
} from "@/types/property";
import { formatIDR, getStatusMeta } from "@/lib/format";
import { getFurnitureMeta } from "@/lib/furniture-catalog";
import { clampToRoom, snapToGrid } from "@/lib/math";
import { FurnitureMesh } from "../FurnitureMesh";
import { SceneHtml } from "../SceneHtml";
import { WallSegment } from "../WallSegment";
import {
  FurnitureSelectionGizmo,
  NonInteractiveGhost,
  NOOP_RAYCAST,
  RoomOutlineFrame,
} from "./SceneOverlays";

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

export interface PlacementGhost {
  roomId: string;
  x: number;
  z: number;
}

export interface RoomGroupProps {
  room: RoomSpec;
  propertyType: PropertyType;
  wholePropertyStatus?: RoomStatus;
  floorHeight: number;
  floorCount: number;
  exteriorWallColor: string;
  accentWoodColor: string;
  viewMode: "dollhouse" | "walkthrough";
  visibleFloor: "all" | number;
  maxVisibleFloor: number;
  lightingMode: "day" | "evening";
  showStatusOverlay: boolean;
  isSelected: boolean;
  isHovered: boolean;
  isActiveWalkRoom: boolean;
  editorActive: boolean;
  showRoomBadges: boolean;
  snapGrid: number;
  placingItem: {
    kind: FurnitureKind;
    rotationY: number;
    color?: string;
    scale: number;
  } | null;
  placementGhost: { x: number; z: number } | null;
  selectedFurnitureIndex: number | null;
  hoveredFurnitureIndex: number | null;
  isDraggingRef: React.RefObject<boolean>;
  onSelectRoom: (room: RoomSpec) => void;
  onHoverRoom: (roomId: string | null) => void;
  onHoverFurniture: (roomId: string, index: number | null) => void;
  onStartDragFurniture: (
    room: RoomSpec,
    index: number,
    item: FurnitureItem,
    yOffset: number,
    event: ThreeEvent<PointerEvent>
  ) => void;
  onPlaceFurniture?: (roomId: string, x: number, z: number, shiftKey: boolean) => void;
  onUpdatePlacementGhost: (ghost: PlacementGhost) => void;
}

function shouldShowRoomBadge(
  room: RoomSpec,
  propertyType: PropertyType,
  viewMode: "dollhouse" | "walkthrough",
  visibleFloor: "all" | number,
  maxVisibleFloor: number,
  floorCount: number,
  editorActive: boolean,
  showRoomBadges: boolean
): boolean {
  if (room.isVoid || viewMode !== "dollhouse") return false;
  if (editorActive && !showRoomBadges) return false;

  const isTopCutaway = visibleFloor !== "all" && room.floor === maxVisibleFloor;
  const isTopFloorAll = visibleFloor === "all" && room.floor === floorCount - 1;

  if (editorActive) return isTopCutaway || isTopFloorAll;

  if (isTopCutaway) {
    if (propertyType === "boarding_house") {
      return room.rentable || room.category === "kitchen" || room.category === "bedroom";
    }
    return room.category === "bedroom" || room.category === "living" || room.category === "kitchen";
  }

  if (isTopFloorAll) {
    return propertyType === "boarding_house"
      ? room.rentable
      : room.category === "bedroom" || room.category === "living" || room.category === "kitchen";
  }

  return false;
}

export const RoomGroup = React.memo(function RoomGroup({
  room,
  propertyType,
  wholePropertyStatus,
  floorHeight,
  floorCount,
  exteriorWallColor,
  accentWoodColor,
  viewMode,
  visibleFloor,
  maxVisibleFloor,
  lightingMode,
  showStatusOverlay,
  isSelected,
  isHovered,
  isActiveWalkRoom,
  editorActive,
  showRoomBadges,
  snapGrid,
  placingItem,
  placementGhost,
  selectedFurnitureIndex,
  hoveredFurnitureIndex,
  isDraggingRef,
  onSelectRoom,
  onHoverRoom,
  onHoverFurniture,
  onStartDragFurniture,
  onPlaceFurniture,
  onUpdatePlacementGhost,
}: RoomGroupProps) {
  const yOffset = room.floor * floorHeight;
  const floorStyle = FLOOR_COLORS[room.floorMaterial];
  const statusMeta = getStatusMeta(
    propertyType === "rented_house" ? (wholePropertyStatus ?? "available") : room.status
  );

  const showCeiling =
    !room.openCeiling &&
    room.category !== "balcony" &&
    room.category !== "terrace" &&
    (viewMode === "walkthrough" || (visibleFloor === "all" && room.floor < floorCount - 1));

  const showBadge = shouldShowRoomBadge(
    room,
    propertyType,
    viewMode,
    visibleFloor,
    maxVisibleFloor,
    floorCount,
    editorActive,
    showRoomBadges
  );

  const projectToRoomFloor = (pointX: number, pointZ: number) =>
    clampToRoom(
      snapToGrid(pointX - room.bounds.x, snapGrid),
      snapToGrid(pointZ - room.bounds.z, snapGrid),
      room.bounds.width,
      room.bounds.depth
    );

  return (
    <group position={[room.bounds.x, yOffset, room.bounds.z]}>
      {!room.isVoid && (
        <mesh
          position={[0, 0.05, 0]}
          receiveShadow
          castShadow
          onClick={(e) => {
            if (viewMode !== "dollhouse") return;
            e.stopPropagation();
            if (editorActive && placingItem && onPlaceFurniture) {
              const pos = projectToRoomFloor(e.point.x, e.point.z);
              onPlaceFurniture(room.id, pos.x, pos.z, e.shiftKey);
              return;
            }
            onSelectRoom(room);
          }}
          onPointerMove={(e) => {
            if (viewMode !== "dollhouse" || !editorActive || !placingItem) return;
            e.stopPropagation();
            const pos = projectToRoomFloor(e.point.x, e.point.z);
            onUpdatePlacementGhost({ roomId: room.id, x: pos.x, z: pos.z });
          }}
          onPointerOver={(e) => {
            if (viewMode !== "dollhouse") return;
            e.stopPropagation();
            onHoverRoom(room.id);
            document.body.style.cursor = editorActive && placingItem ? "crosshair" : "pointer";
          }}
          onPointerOut={() => {
            onHoverRoom(null);
            if (!isDraggingRef.current) {
              document.body.style.cursor = "auto";
            }
          }}
        >
          <boxGeometry args={[room.bounds.width, 0.1, room.bounds.depth]} />
          <meshStandardMaterial color={floorStyle.color} roughness={floorStyle.roughness} />
        </mesh>
      )}

      {!room.isVoid &&
        viewMode === "dollhouse" &&
        (isSelected ||
          isHovered ||
          (showStatusOverlay && (room.rentable || propertyType === "rented_house"))) && (
          <mesh position={[0, 0.106, 0]} rotation={[-Math.PI / 2, 0, 0]} raycast={NOOP_RAYCAST}>
            <planeGeometry args={[room.bounds.width - 0.18, room.bounds.depth - 0.18]} />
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
                editorActive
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

      {editorActive && !room.isVoid && isSelected && viewMode === "dollhouse" && (
        <RoomOutlineFrame width={room.bounds.width} depth={room.bounds.depth} color="#9E472A" />
      )}

      {ALL_SIDES.map((side) => (
        <WallSegment
          key={side}
          side={side}
          roomWidth={room.bounds.width}
          roomDepth={room.bounds.depth}
          height={floorHeight}
          wallColor={room.wallColor ?? exteriorWallColor}
          openings={room.openings.filter((o) => o.side === side)}
          isOpenSide={room.openSides?.includes(side)}
          hasRailing={room.railingSides?.includes(side)}
          railingStyle={room.railingStyle}
          isWalkthrough={viewMode === "walkthrough"}
          accentWoodColor={accentWoodColor}
        />
      ))}

      <group position={[0, 0.1, 0]}>
        {room.furniture.map((item, idx) => {
          if (!editorActive || viewMode !== "dollhouse") {
            return <FurnitureMesh key={`${room.id}-f-${idx}`} item={item} />;
          }

          const isFurnSelected = selectedFurnitureIndex === idx;
          const isFurnHovered = !placingItem && hoveredFurnitureIndex === idx;
          const meta = isFurnSelected || isFurnHovered ? getFurnitureMeta(item.kind) : null;
          const itemScale = item.scale ?? 1;

          return (
            <group
              key={`${room.id}-f-${idx}`}
              onPointerDown={(e) => {
                if (e.button !== 0 || placingItem) return;
                e.stopPropagation();
                onStartDragFurniture(room, idx, item, yOffset, e);
              }}
              onClick={(e) => {
                if (placingItem) return;
                e.stopPropagation();
              }}
              onPointerOver={(e) => {
                if (placingItem) return;
                e.stopPropagation();
                onHoverFurniture(room.id, idx);
                if (!isDraggingRef.current) {
                  document.body.style.cursor = "grab";
                }
              }}
              onPointerOut={() => {
                onHoverFurniture(room.id, null);
                if (!isDraggingRef.current) {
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

        {editorActive && viewMode === "dollhouse" && placingItem && placementGhost && (() => {
          const meta = getFurnitureMeta(placingItem.kind);
          return (
            <NonInteractiveGhost>
              <FurnitureMesh
                item={{
                  kind: placingItem.kind,
                  x: placementGhost.x,
                  z: placementGhost.z,
                  rotationY: placingItem.rotationY,
                  color: placingItem.color,
                  scale: placingItem.scale,
                }}
              />
              <FurnitureSelectionGizmo
                x={placementGhost.x}
                z={placementGhost.z}
                rotationY={placingItem.rotationY}
                width={meta.footprint.width * placingItem.scale}
                depth={meta.footprint.depth * placingItem.scale}
                color="#234E3C"
                selected
              />
            </NonInteractiveGhost>
          );
        })()}
      </group>

      {showCeiling && (
        <RoomCeiling
          width={room.bounds.width}
          depth={room.bounds.depth}
          floorHeight={floorHeight}
          hasSkylight={Boolean(room.hasSkylight)}
          lightingMode={lightingMode}
          viewMode={viewMode}
        />
      )}

      {(lightingMode === "evening" || (viewMode === "walkthrough" && isActiveWalkRoom)) &&
        room.category !== "balcony" &&
        room.category !== "terrace" && (
          <pointLight
            position={[0, floorHeight - 0.45, 0]}
            intensity={lightingMode === "evening" ? 7 : 4.5}
            distance={7.5}
            decay={2}
            color="#ffe2ba"
          />
        )}

      {showBadge && (
        <SceneHtml position={[0, floorHeight + 0.35, 0]} center distanceFactor={16} zIndexRange={[20, 0]}>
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
              style={{ backgroundColor: room.rentable ? statusMeta.hex : "#64748b" }}
            />
            <span>{room.code}</span>
            {room.rentable && room.monthlyRent > 0 && (
              <span className={`text-[10px] font-medium ${isSelected ? "text-stone-300" : "text-stone-500"}`}>
                {formatIDR(room.monthlyRent).replace("Rp", "Rp ")}
              </span>
            )}
          </button>
        </SceneHtml>
      )}
    </group>
  );
});

function RoomCeiling({
  width,
  depth,
  floorHeight,
  hasSkylight,
  lightingMode,
  viewMode,
}: {
  width: number;
  depth: number;
  floorHeight: number;
  hasSkylight: boolean;
  lightingMode: "day" | "evening";
  viewMode: "dollhouse" | "walkthrough";
}) {
  return (
    <group>
      <mesh position={[0, floorHeight - 0.04, 0]} receiveShadow>
        <boxGeometry args={[width, 0.08, depth]} />
        <meshStandardMaterial color="#f5f2ec" roughness={0.9} />
      </mesh>
      {hasSkylight ? (
        <>
          <mesh position={[0.15, floorHeight - 0.09, 0.1]}>
            <boxGeometry args={[0.92, 0.06, 0.72]} />
            <meshStandardMaterial color="#2a2e35" roughness={0.5} />
          </mesh>
          <mesh position={[0.15, floorHeight - 0.105, 0.1]}>
            <boxGeometry args={[0.8, 0.03, 0.6]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={lightingMode === "day" ? "#e6f4ff" : "#3a4d6b"}
              emissiveIntensity={lightingMode === "day" ? 1.4 : 0.35}
            />
          </mesh>
          <mesh position={[-0.25, floorHeight - 0.42, -0.35]}>
            <cylinderGeometry args={[0.006, 0.006, 0.68, 6]} />
            <meshStandardMaterial color="#b44332" />
          </mesh>
          <mesh position={[-0.25, floorHeight - 0.78, -0.35]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial
              color="#fffdf5"
              emissive="#fff2cc"
              emissiveIntensity={lightingMode === "evening" ? 2.4 : 0.85}
            />
          </mesh>
        </>
      ) : (
        <mesh position={[0, floorHeight - 0.1, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.03, 16]} />
          <meshStandardMaterial
            color="#fff7e6"
            emissive="#ffdca8"
            emissiveIntensity={
              lightingMode === "evening" ? 2.2 : viewMode === "walkthrough" ? 0.9 : 0.2
            }
          />
        </mesh>
      )}
    </group>
  );
}

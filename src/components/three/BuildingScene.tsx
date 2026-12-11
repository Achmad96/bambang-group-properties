"use client";

import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type {
  FloorMaterial,
  Property,
  RoomSpec,
  StaircaseSpec,
  WallSide,
} from "@/types/property";
import { formatIDR, getStatusMeta } from "@/lib/format";
import { FurnitureMesh } from "./FurnitureMesh";
import { WallSegment } from "./WallSegment";

export type ViewMode = "dollhouse" | "walkthrough";
export type FloorFilter = "all" | number;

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
}

const FLOOR_COLORS: Record<FloorMaterial, { color: string; roughness: number }> = {
  oak: { color: "#c49a6c", roughness: 0.65 },
  tile_cream: { color: "#ebe4d6", roughness: 0.4 },
  tile_slate: { color: "#767e88", roughness: 0.5 },
  terrazzo: { color: "#e4ddd1", roughness: 0.45 },
  deck_wood: { color: "#9c6b43", roughness: 0.72 },
  concrete_warm: { color: "#cfc8bc", roughness: 0.85 },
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
}: BuildingSceneProps) {
  const { building } = property;
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);

  const showRoof = viewMode === "walkthrough" || visibleFloor === "all";
  const maxVisibleFloor =
    viewMode === "walkthrough" || visibleFloor === "all"
      ? building.floorCount - 1
      : visibleFloor;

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

        {/* Property Lot Lawn */}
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
            viewMode === "walkthrough" ||
            (visibleFloor === "all" && room.floor < building.floorCount - 1);

          const isTopCutawayFloor =
            viewMode === "dollhouse" &&
            (visibleFloor === "all"
              ? false
              : room.floor === maxVisibleFloor);

          const showBadge =
            viewMode === "dollhouse" &&
            (isTopCutawayFloor ||
              (visibleFloor === "all" && room.floor === building.floorCount - 1)) &&
            (property.type === "boarding_house"
              ? room.rentable || room.category === "kitchen"
              : room.category === "bedroom" ||
                room.category === "living" ||
                room.category === "kitchen");

          return (
            <group
              key={room.id}
              position={[room.bounds.x, yOffset, room.bounds.z]}
            >
              {/* Floor Slab */}
              <mesh
                position={[0, 0.05, 0]}
                receiveShadow
                castShadow
                onClick={(e) => {
                  if (viewMode !== "dollhouse") return;
                  e.stopPropagation();
                  onSelectRoom(room);
                }}
                onPointerOver={(e) => {
                  if (viewMode !== "dollhouse") return;
                  e.stopPropagation();
                  setHoveredRoomId(room.id);
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  setHoveredRoomId((prev) => (prev === room.id ? null : prev));
                  document.body.style.cursor = "auto";
                }}
              >
                <boxGeometry args={[room.bounds.width, 0.1, room.bounds.depth]} />
                <meshStandardMaterial
                  color={floorStyle.color}
                  roughness={floorStyle.roughness}
                />
              </mesh>

              {/* Status / Selection Floor Highlight Overlay */}
              {viewMode === "dollhouse" &&
                (isSelected ||
                  isHovered ||
                  (showStatusOverlay &&
                    (room.rentable || property.type === "rented_house"))) && (
                  <mesh position={[0, 0.106, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                    <planeGeometry
                      args={[room.bounds.width - 0.18, room.bounds.depth - 0.18]}
                    />
                    <meshBasicMaterial
                      color={
                        isSelected
                          ? "#b8643b"
                          : showStatusOverlay && room.rentable
                            ? statusMeta.hex
                            : "#246a4f"
                      }
                      transparent
                      opacity={isSelected ? 0.34 : isHovered ? 0.22 : 0.16}
                    />
                  </mesh>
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
                  accentWoodColor={building.accentWoodColor}
                />
              ))}

              {/* Furniture Pieces */}
              <group position={[0, 0.1, 0]}>
                {room.furniture.map((item, idx) => (
                  <FurnitureMesh key={`${room.id}-f-${idx}`} item={item} />
                ))}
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
                    {/* Recessed Warm Ceiling Lamp */}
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
                <Html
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
                    className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-semibold shadow-md backdrop-blur-md transition-all ${
                      isSelected
                        ? "scale-105 border-[#b8643b] bg-[#181a1f] text-white"
                        : "border-white/80 bg-white/92 text-[#181a1f] hover:scale-105 hover:bg-white"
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
                </Html>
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
          roofColor={building.roofColor}
          accentWoodColor={building.accentWoodColor}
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
  const steps = 12;
  const stepRise = floorHeight / steps;
  const stepRun = stair.depth / steps;
  const baseY = stair.fromFloor * floorHeight;

  return (
    <group position={[stair.x, baseY, stair.z]}>
      {Array.from({ length: steps }).map((_, i) => {
        const y = (i + 0.5) * stepRise;
        const z = stair.depth / 2 - (i + 0.5) * stepRun;
        return (
          <mesh key={i} position={[0, y, z]} castShadow receiveShadow>
            <boxGeometry args={[stair.width, 0.08, stepRun + 0.03]} />
            <meshStandardMaterial color={accentWoodColor} roughness={0.6} />
          </mesh>
        );
      })}
      {/* Side stringers */}
      {[-stair.width / 2 - 0.03, stair.width / 2 + 0.03].map((sx, idx) => (
        <mesh
          key={idx}
          position={[sx, floorHeight / 2, 0]}
          rotation={[Math.atan2(floorHeight, stair.depth), 0, 0]}
          castShadow
        >
          <boxGeometry
            args={[
              0.06,
              0.18,
              Math.hypot(floorHeight, stair.depth),
            ]}
          />
          <meshStandardMaterial color="#2f343c" metalness={0.35} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function RoofMesh({
  bounds,
  baseY,
  roofColor,
  accentWoodColor,
}: {
  bounds: { x: number; z: number; width: number; depth: number };
  baseY: number;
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
      <Html position={[0, 0.55, 0]} center zIndexRange={[25, 0]}>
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
      </Html>
    </group>
  );
}

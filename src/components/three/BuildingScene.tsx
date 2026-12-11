"use client";

import React, { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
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
import { SceneHtml } from "./SceneHtml";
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
  tile_white: { color: "#ecebe7", roughness: 0.35 },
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

        {/* Property Lot Lawn or Mezzanine Paved Compound */}
        {building.exteriorElements.mezzanineCompound ? (
          <MezzanineCompoundExterior
            lotWidth={building.lotWidth}
            lotDepth={building.lotDepth}
            lightingMode={lightingMode}
            showCanopy={viewMode === "walkthrough" || visibleFloor === "all" || visibleFloor === 1}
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
              {/* Floor Slab (skipped for upper double-height voids) */}
              {!room.isVoid && (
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
              )}

              {/* Status / Selection Floor Highlight Overlay */}
              {!room.isVoid &&
                viewMode === "dollhouse" &&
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
                      opacity={isSelected ? 0.34 : isHovered ? 0.22 : 0.14}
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
                  railingStyle={room.railingStyle}
                  isWalkthrough={viewMode === "walkthrough"}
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
  const steps = isWhiteSteel ? 11 : 12;
  const stepRise = floorHeight / steps;
  const stepRun = stair.depth / steps;
  const baseY = stair.fromFloor * floorHeight;

  let dirRotY = 0;
  if (stair.direction === "south") dirRotY = Math.PI;
  else if (stair.direction === "east") dirRotY = -Math.PI / 2;
  else if (stair.direction === "west") dirRotY = Math.PI / 2;

  const slopeAngle = Math.atan2(floorHeight, stair.depth);
  const hyp = Math.hypot(floorHeight, stair.depth);
  const railSide = stair.railingSide ?? (isWhiteSteel ? "right" : "none");
  const railOffsets: number[] =
    railSide === "both"
      ? [-stair.width / 2 - 0.02, stair.width / 2 + 0.02]
      : railSide === "left"
        ? [-stair.width / 2 - 0.02]
        : railSide === "right"
          ? [stair.width / 2 + 0.02]
          : [];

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
  roofStyle: "tropical_gable" | "modern_flat" | "parapet_mono_red";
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

"use client";

import React from "react";
import type { WallOpening, WallSide } from "@/types/property";

interface WallSegmentProps {
  side: WallSide;
  roomWidth: number;
  roomDepth: number;
  height: number;
  wallColor: string;
  openings: WallOpening[];
  isOpenSide?: boolean;
  hasRailing?: boolean;
  railingStyle?: "glass" | "white_bars" | "horizontal_bars";
  isWalkthrough?: boolean;
  accentWoodColor: string;
}

const WALL_THICKNESS = 0.14;

export function WallSegment({
  side,
  roomWidth,
  roomDepth,
  height,
  wallColor,
  openings,
  isOpenSide = false,
  hasRailing = false,
  railingStyle = "glass",
  isWalkthrough = false,
  accentWoodColor,
}: WallSegmentProps) {
  const length = side === "north" || side === "south" ? roomWidth : roomDepth;

  // Transform wall into its local coordinate frame where X runs along the wall length (-L/2 .. +L/2)
  let position: [number, number, number] = [0, 0, 0];
  let rotationY = 0;

  switch (side) {
    case "north":
      position = [0, 0, -roomDepth / 2];
      rotationY = 0;
      break;
    case "south":
      position = [0, 0, roomDepth / 2];
      rotationY = 0;
      break;
    case "east":
      position = [roomWidth / 2, 0, 0];
      rotationY = Math.PI / 2;
      break;
    case "west":
      position = [-roomWidth / 2, 0, 0];
      rotationY = Math.PI / 2;
      break;
  }

  if (isOpenSide) {
    if (!hasRailing) return null;

    // Support stair_gap openings along a railing side
    const gaps = openings
      .filter((o) => o.type === "stair_gap")
      .sort((a, b) => a.offset - b.offset);

    const railSpans: { start: number; end: number }[] = [];
    let rCursor = -length / 2;
    for (const gap of gaps) {
      const gStart = Math.max(-length / 2, gap.offset - gap.width / 2);
      const gEnd = Math.min(length / 2, gap.offset + gap.width / 2);
      if (gStart > rCursor + 0.05) {
        railSpans.push({ start: rCursor, end: gStart });
      }
      rCursor = Math.max(rCursor, gEnd);
    }
    if (rCursor < length / 2 - 0.05) {
      railSpans.push({ start: rCursor, end: length / 2 });
    }

    if (railingStyle === "horizontal_bars") {
      return (
        <group position={position} rotation={[0, rotationY, 0]}>
          {railSpans.map((span, sIdx) => {
            const spanLen = span.end - span.start;
            const cx = (span.start + span.end) / 2;
            const postCount = Math.max(3, Math.round(spanLen / 1.25) + 1);
            return (
              <group key={`rail-hb-${sIdx}`} position={[cx, 0, 0]}>
                {/* Low white plaster parapet curb */}
                <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
                  <boxGeometry args={[spanLen, 0.28, 0.12]} />
                  <meshStandardMaterial color="#e6e9ec" roughness={0.85} />
                </mesh>
                {/* 4 horizontal white/light-grey metal balcony rails (04-foto.jpg) */}
                {[0.44, 0.64, 0.84, 1.04].map((ry, rIdx) => (
                  <mesh key={rIdx} position={[0, ry, 0]} castShadow>
                    <boxGeometry
                      args={[
                        spanLen,
                        rIdx === 3 ? 0.045 : 0.026,
                        rIdx === 3 ? 0.05 : 0.03,
                      ]}
                    />
                    <meshStandardMaterial
                      color={rIdx === 3 ? "#d8dde2" : "#e9ecef"}
                      roughness={0.42}
                      metalness={0.28}
                    />
                  </mesh>
                ))}
                {/* Vertical slim dark-accented steel posts */}
                {Array.from({ length: postCount }).map((_, idx) => {
                  const t = postCount === 1 ? 0.5 : idx / (postCount - 1);
                  const px = -spanLen / 2 + t * spanLen;
                  return (
                    <mesh key={idx} position={[px, 0.62, 0]} castShadow>
                      <boxGeometry args={[0.04, 0.86, 0.045]} />
                      <meshStandardMaterial color="#4b5563" metalness={0.35} roughness={0.48} />
                    </mesh>
                  );
                })}
              </group>
            );
          })}
        </group>
      );
    }

    if (railingStyle === "white_bars") {
      return (
        <group position={position} rotation={[0, rotationY, 0]}>
          {railSpans.map((span, sIdx) => {
            const spanLen = span.end - span.start;
            const cx = (span.start + span.end) / 2;
            const barCount = Math.max(3, Math.round(spanLen / 0.14) + 1);
            return (
              <group key={`rail-wb-${sIdx}`} position={[cx, 0, 0]}>
                {/* Top white square steel handrail */}
                <mesh position={[0, 1.0, 0]} castShadow>
                  <boxGeometry args={[spanLen, 0.045, 0.045]} />
                  <meshStandardMaterial color="#f2f2ef" roughness={0.45} metalness={0.15} />
                </mesh>
                {/* Bottom white steel rail */}
                <mesh position={[0, 0.07, 0]} castShadow>
                  <boxGeometry args={[spanLen, 0.035, 0.035]} />
                  <meshStandardMaterial color="#f2f2ef" roughness={0.45} metalness={0.15} />
                </mesh>
                {/* Closely spaced white vertical hollow steel bars */}
                {Array.from({ length: barCount }).map((_, idx) => {
                  const t = barCount === 1 ? 0.5 : idx / (barCount - 1);
                  const px = -spanLen / 2 + t * spanLen;
                  const isEnd = idx === 0 || idx === barCount - 1;
                  return (
                    <mesh key={idx} position={[px, 0.52, 0]} castShadow>
                      <boxGeometry
                        args={[
                          isEnd ? 0.04 : 0.022,
                          isEnd ? 1.02 : 0.94,
                          isEnd ? 0.04 : 0.022,
                        ]}
                      />
                      <meshStandardMaterial
                        color="#f4f4f1"
                        roughness={0.42}
                        metalness={0.15}
                      />
                    </mesh>
                  );
                })}
              </group>
            );
          })}
        </group>
      );
    }

    return (
      <group position={position} rotation={[0, rotationY, 0]}>
        {railSpans.map((span, sIdx) => {
          const spanLen = span.end - span.start;
          const cx = (span.start + span.end) / 2;
          const postCount = Math.max(2, Math.floor(spanLen / 1.2) + 1);
          return (
            <group key={`rail-gl-${sIdx}`} position={[cx, 0, 0]}>
              {/* Top wooden handrail */}
              <mesh position={[0, 1.0, 0]} castShadow>
                <boxGeometry args={[spanLen, 0.06, 0.08]} />
                <meshStandardMaterial color={accentWoodColor} roughness={0.55} />
              </mesh>
              {/* Tempered glass balustrade */}
              <mesh position={[0, 0.52, 0]}>
                <boxGeometry args={[spanLen - 0.1, 0.84, 0.025]} />
                <meshStandardMaterial
                  color="#cde0ec"
                  transparent
                  opacity={0.32}
                  roughness={0.12}
                  metalness={0.2}
                />
              </mesh>
              {/* Vertical dark steel posts */}
              {Array.from({ length: postCount }).map((_, idx) => {
                const t = postCount === 1 ? 0 : idx / (postCount - 1);
                const px = -spanLen / 2 + t * spanLen;
                return (
                  <mesh key={idx} position={[px, 0.5, 0]} castShadow>
                    <boxGeometry args={[0.045, 1.0, 0.045]} />
                    <meshStandardMaterial color="#2f343c" metalness={0.4} roughness={0.45} />
                  </mesh>
                );
              })}
            </group>
          );
        })}
      </group>
    );
  }

  // Sort openings along the wall from -length/2 to +length/2
  const sorted = [...openings].sort((a, b) => a.offset - b.offset);

  const solidSpans: { start: number; end: number }[] = [];
  let cursor = -length / 2;

  for (const op of sorted) {
    const opStart = Math.max(-length / 2, op.offset - op.width / 2);
    const opEnd = Math.min(length / 2, op.offset + op.width / 2);
    if (opStart > cursor + 0.02) {
      solidSpans.push({ start: cursor, end: opStart });
    }
    cursor = Math.max(cursor, opEnd);
  }
  if (cursor < length / 2 - 0.02) {
    solidSpans.push({ start: cursor, end: length / 2 });
  }

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Full-height solid wall sections between openings */}
      {solidSpans.map((span, idx) => {
        const w = span.end - span.start;
        const cx = (span.start + span.end) / 2;
        return (
          <mesh
            key={`solid-${idx}`}
            position={[cx, height / 2, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[w, height, WALL_THICKNESS]} />
            <meshStandardMaterial color={wallColor} roughness={0.88} />
          </mesh>
        );
      })}

      {/* Openings: header, sill, frame, glass, roster */}
      {sorted.map((op, idx) => {
        const defaultSill =
          op.type === "window" ||
          op.type === "nako_louver" ||
          op.type === "nako_grille" ||
          op.type === "green_screen_window" ||
          op.type === "roster"
            ? (op.sillHeight ?? (op.type === "green_screen_window" ? 1.32 : 0.85))
            : 0;
        const defaultHeight =
          op.type === "window" ||
          op.type === "nako_louver" ||
          op.type === "nako_grille" ||
          op.type === "green_screen_window" ||
          op.type === "roster"
            ? (op.height ?? (op.type === "green_screen_window" ? 1.15 : 1.35))
            : op.type === "archway"
              ? (op.height ?? 2.35)
              : op.type === "door_transom"
                ? (op.height ?? 2.12) + 0.42
                : (op.height ?? 2.15);
        const transomH = op.hasMeshTransom ? 0.34 : 0;
        const topY = Math.min(height, defaultSill + defaultHeight);
        const totalTopY = Math.min(height, topY + transomH);
        const openH = Math.max(0.1, topY - defaultSill);
        const headerH = Math.max(0, height - totalTopY);
        const frameCol = op.frameColor ?? accentWoodColor;
        const doorLeafTopY =
          op.type === "door_transom"
            ? Math.min(topY - 0.34, op.height ?? 2.12)
            : topY;

        return (
          <group key={`op-${idx}`} position={[op.offset, 0, 0]}>
            {/* Wall above opening (and optional mesh transom) */}
            {headerH > 0.02 && (
              <mesh
                position={[0, totalTopY + headerH / 2, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[op.width, headerH, WALL_THICKNESS]} />
                <meshStandardMaterial color={wallColor} roughness={0.88} />
              </mesh>
            )}

            {/* Upper Mosquito-Mesh Ventilation Transom (Bovenlicht, 01-foto & 02-foto) */}
            {transomH > 0 && (
              <group position={[0, topY + transomH / 2, 0]}>
                <mesh position={[0, transomH / 2 - 0.02, 0]}>
                  <boxGeometry args={[op.width, 0.04, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={frameCol} roughness={0.55} />
                </mesh>
                <mesh position={[-op.width / 2 + 0.025, 0, 0]}>
                  <boxGeometry args={[0.05, transomH, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={frameCol} roughness={0.55} />
                </mesh>
                <mesh position={[op.width / 2 - 0.025, 0, 0]}>
                  <boxGeometry args={[0.05, transomH, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={frameCol} roughness={0.55} />
                </mesh>
                <mesh>
                  <boxGeometry args={[op.width - 0.08, transomH - 0.06, 0.02]} />
                  <meshStandardMaterial
                    color="#d8dce0"
                    transparent
                    opacity={0.52}
                    roughness={0.8}
                  />
                </mesh>
              </group>
            )}

            {/* Wall below window / roster */}
            {defaultSill > 0.02 && (
              <mesh
                position={[0, defaultSill / 2, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[op.width, defaultSill, WALL_THICKNESS]} />
                <meshStandardMaterial color={wallColor} roughness={0.88} />
              </mesh>
            )}

            {/* Architectural Frame for Doors / Transom Doors / Archways */}
            {(op.type === "door" || op.type === "door_transom" || op.type === "archway") && (
              <group>
                {/* Left jamb */}
                <mesh position={[-op.width / 2 + 0.03, topY / 2, 0]}>
                  <boxGeometry args={[0.06, topY, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={frameCol} roughness={0.5} />
                </mesh>
                {/* Right jamb */}
                <mesh position={[op.width / 2 - 0.03, topY / 2, 0]}>
                  <boxGeometry args={[0.06, topY, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={frameCol} roughness={0.5} />
                </mesh>
                {/* Top lintel */}
                <mesh position={[0, topY - 0.03, 0]}>
                  <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={frameCol} roughness={0.5} />
                </mesh>

                {/* 2-Pane Glass Transom Window (Bovenlicht) above Door (01 & 02) */}
                {op.type === "door_transom" && topY > doorLeafTopY + 0.12 && (
                  <group>
                    <mesh position={[0, doorLeafTopY, 0]}>
                      <boxGeometry args={[op.width, 0.055, WALL_THICKNESS + 0.025]} />
                      <meshStandardMaterial color={frameCol} roughness={0.5} />
                    </mesh>
                    <mesh position={[0, (doorLeafTopY + topY) / 2, 0]}>
                      <boxGeometry args={[0.04, topY - doorLeafTopY - 0.06, 0.07]} />
                      <meshStandardMaterial color={frameCol} roughness={0.5} />
                    </mesh>
                    <mesh position={[0, (doorLeafTopY + topY) / 2, 0]}>
                      <boxGeometry args={[op.width - 0.1, topY - doorLeafTopY - 0.08, 0.02]} />
                      <meshStandardMaterial
                        color="#d7e6ee"
                        transparent
                        opacity={0.44}
                        roughness={0.18}
                        metalness={0.15}
                      />
                    </mesh>
                  </group>
                )}

                {/* Paneled Door Leaf (closed in Exterior/Dollhouse, swung open in Walkthrough) */}
                {(op.type === "door" || op.type === "door_transom") && op.doorColor && (
                  <group
                    position={[-op.width / 2 + 0.06, 0, 0]}
                    rotation={[0, isWalkthrough ? 1.32 : 0, 0]}
                  >
                    <mesh
                      position={[(op.width - 0.12) / 2, (doorLeafTopY - 0.06) / 2, 0]}
                      castShadow
                      receiveShadow
                    >
                      <boxGeometry args={[op.width - 0.12, doorLeafTopY - 0.06, 0.045]} />
                      <meshStandardMaterial color={op.doorColor} roughness={0.58} />
                    </mesh>
                    {/* Recessed horizontal door panels */}
                    {[0.42, 0.84, 1.26, 1.68].map((py, pIdx) =>
                      py < doorLeafTopY - 0.25 ? (
                        <mesh
                          key={pIdx}
                          position={[(op.width - 0.12) / 2, py, 0]}
                        >
                          <boxGeometry args={[op.width - 0.28, 0.28, 0.058]} />
                          <meshStandardMaterial
                            color={op.doorColor}
                            roughness={0.68}
                          />
                        </mesh>
                      ) : null
                    )}
                    {/* Brass / Dark Door Handle */}
                    <mesh position={[op.width - 0.22, 1.0, 0.038]}>
                      <boxGeometry args={[0.03, 0.18, 0.04]} />
                      <meshStandardMaterial
                        color={op.type === "door_transom" ? "#b09252" : "#1f2328"}
                        metalness={0.55}
                        roughness={0.35}
                      />
                    </mesh>
                  </group>
                )}
              </group>
            )}

            {/* Indonesian Nako Glass-Louver Window with Iron Security Grille Bars (02 & 06) */}
            {op.type === "nako_grille" && (() => {
              const slatCount = Math.max(4, Math.floor((openH - 0.1) / 0.17));
              return (
                <group position={[0, defaultSill + openH / 2, 0]}>
                  <mesh position={[0, openH / 2 - 0.03, 0]}>
                    <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  <mesh position={[0, -openH / 2 + 0.03, 0]}>
                    <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  <mesh position={[-op.width / 2 + 0.03, 0, 0]}>
                    <boxGeometry args={[0.06, openH, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  <mesh position={[op.width / 2 - 0.03, 0, 0]}>
                    <boxGeometry args={[0.06, openH, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  {Array.from({ length: slatCount }).map((_, sIdx) => {
                    const sy = -openH / 2 + 0.1 + ((sIdx + 0.5) / slatCount) * (openH - 0.2);
                    return (
                      <mesh key={`slat-${sIdx}`} position={[0, sy, 0]} rotation={[0.22, 0, 0]}>
                        <boxGeometry args={[op.width - 0.12, 0.12, 0.012]} />
                        <meshStandardMaterial
                          color="#a7c4cf"
                          transparent
                          opacity={0.42}
                          roughness={0.15}
                          metalness={0.2}
                        />
                      </mesh>
                    );
                  })}
                  {Array.from({ length: 5 }).map((_, gIdx) => {
                    const gy = -openH / 2 + 0.16 + (gIdx / 4) * (openH - 0.32);
                    return (
                      <mesh key={`gh-${gIdx}`} position={[0, gy, 0.035]}>
                        <boxGeometry args={[op.width - 0.1, 0.016, 0.016]} />
                        <meshStandardMaterial color="#1f2328" metalness={0.5} roughness={0.4} />
                      </mesh>
                    );
                  })}
                  {[-op.width * 0.24, 0, op.width * 0.24].map((gx, gIdx) => (
                    <mesh key={`gv-${gIdx}`} position={[gx, 0, 0.035]}>
                      <boxGeometry args={[0.016, openH - 0.1, 0.016]} />
                      <meshStandardMaterial color="#1f2328" metalness={0.5} roughness={0.4} />
                    </mesh>
                  ))}
                </group>
              );
            })()}

            {/* High Wood-Framed Window with Dark-Brown Valance Box & Dark-Green Screen (03 & 05) */}
            {op.type === "green_screen_window" && (
              <group position={[0, defaultSill + openH / 2, 0]}>
                <mesh position={[0, openH / 2 - 0.03, 0]}>
                  <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color="#4b2f1d" roughness={0.6} />
                </mesh>
                <mesh position={[0, -openH / 2 + 0.03, 0]}>
                  <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color="#4b2f1d" roughness={0.6} />
                </mesh>
                <mesh position={[-op.width / 2 + 0.03, 0, 0]}>
                  <boxGeometry args={[0.06, openH, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color="#4b2f1d" roughness={0.6} />
                </mesh>
                <mesh position={[op.width / 2 - 0.03, 0, 0]}>
                  <boxGeometry args={[0.06, openH, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color="#4b2f1d" roughness={0.6} />
                </mesh>
                <mesh position={[0, openH / 2 + 0.04, 0]} castShadow>
                  <boxGeometry args={[op.width + 0.14, 0.15, WALL_THICKNESS + 0.16]} />
                  <meshStandardMaterial color="#4a2e1d" roughness={0.58} />
                </mesh>
                <mesh position={[-op.width * 0.23, 0, 0.015]}>
                  <boxGeometry args={[op.width * 0.48, openH - 0.08, 0.018]} />
                  <meshStandardMaterial color="#1d5d3f" roughness={0.88} />
                </mesh>
                <mesh position={[op.width * 0.23, 0, -0.005]}>
                  <boxGeometry args={[op.width * 0.48, openH - 0.08, 0.016]} />
                  <meshStandardMaterial
                    color="#1a242c"
                    transparent
                    opacity={0.52}
                    roughness={0.15}
                  />
                </mesh>
              </group>
            )}

            {/* Terracotta Geometric Roster-Block Ventilation Window */}
            {op.type === "roster" && (() => {
              const rColor = op.rosterColor ?? "#8e4431";
              const rFrame = op.frameColor ?? "#1e2228";
              const innerW = Math.max(0.2, op.width - 0.08);
              const innerH = Math.max(0.2, openH - 0.08);
              const cols = Math.max(2, Math.round(innerW / 0.24));
              const rows = Math.max(2, Math.round(innerH / 0.24));
              const cellW = innerW / cols;
              const cellH = innerH / rows;
              return (
                <group position={[0, defaultSill + openH / 2, 0]}>
                  {/* Outer Perimeter Frame */}
                  <mesh position={[0, openH / 2 - 0.025, 0]}>
                    <boxGeometry args={[op.width, 0.05, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={rFrame} roughness={0.5} metalness={0.25} />
                  </mesh>
                  <mesh position={[0, -openH / 2 + 0.025, 0]}>
                    <boxGeometry args={[op.width, 0.05, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={rFrame} roughness={0.5} metalness={0.25} />
                  </mesh>
                  <mesh position={[-op.width / 2 + 0.025, 0, 0]}>
                    <boxGeometry args={[0.05, openH, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={rFrame} roughness={0.5} metalness={0.25} />
                  </mesh>
                  <mesh position={[op.width / 2 - 0.025, 0, 0]}>
                    <boxGeometry args={[0.05, openH, WALL_THICKNESS + 0.025]} />
                    <meshStandardMaterial color={rFrame} roughness={0.5} metalness={0.25} />
                  </mesh>

                  {/* Terracotta Roster Block Grid Bars (Horizontal) */}
                  {Array.from({ length: rows + 1 }).map((_, rIdx) => {
                    const y = -innerH / 2 + rIdx * cellH;
                    return (
                      <mesh key={`rh-${rIdx}`} position={[0, y, 0]} castShadow>
                        <boxGeometry args={[innerW, 0.032, 0.11]} />
                        <meshStandardMaterial color={rColor} roughness={0.82} />
                      </mesh>
                    );
                  })}

                  {/* Terracotta Roster Block Grid Bars (Vertical) */}
                  {Array.from({ length: cols + 1 }).map((_, cIdx) => {
                    const x = -innerW / 2 + cIdx * cellW;
                    return (
                      <mesh key={`rv-${cIdx}`} position={[x, 0, 0]} castShadow>
                        <boxGeometry args={[0.032, innerH, 0.11]} />
                        <meshStandardMaterial color={rColor} roughness={0.82} />
                      </mesh>
                    );
                  })}

                  {/* Geometric Star/Diamond Lattice Diagonals inside each roster block */}
                  {Array.from({ length: rows }).map((_, rIdx) =>
                    Array.from({ length: cols }).map((__, cIdx) => {
                      const cx = -innerW / 2 + (cIdx + 0.5) * cellW;
                      const cy = -innerH / 2 + (rIdx + 0.5) * cellH;
                      const diag = Math.min(cellW, cellH) * 0.92;
                      return (
                        <group key={`rc-${rIdx}-${cIdx}`} position={[cx, cy, 0]}>
                          <mesh rotation={[0, 0, Math.PI / 4]}>
                            <boxGeometry args={[diag, 0.022, 0.085]} />
                            <meshStandardMaterial color={rColor} roughness={0.84} />
                          </mesh>
                          <mesh rotation={[0, 0, -Math.PI / 4]}>
                            <boxGeometry args={[diag, 0.022, 0.085]} />
                            <meshStandardMaterial color={rColor} roughness={0.84} />
                          </mesh>
                        </group>
                      );
                    })
                  )}
                </group>
              );
            })()}

            {/* Indonesian Nako Glass-Louver Window with Security Bars & Tied Curtain (01, 02, 03) */}
            {op.type === "nako_louver" && (() => {
              const innerW = Math.max(0.24, op.width - 0.1);
              const innerH = Math.max(0.3, openH - 0.1);
              const slatCount = Math.max(6, Math.round(innerH / 0.15));
              const slatStep = innerH / slatCount;
              const barCount = Math.max(4, Math.round(innerH / 0.24));
              return (
                <group position={[0, defaultSill + openH / 2, 0]}>
                  {/* Dark brown timber kusen perimeter frame */}
                  <mesh position={[0, openH / 2 - 0.03, 0]}>
                    <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.028]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  <mesh position={[0, -openH / 2 + 0.03, 0]}>
                    <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.028]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  <mesh position={[-op.width / 2 + 0.03, 0, 0]}>
                    <boxGeometry args={[0.06, openH, WALL_THICKNESS + 0.028]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>
                  <mesh position={[op.width / 2 - 0.03, 0, 0]}>
                    <boxGeometry args={[0.06, openH, WALL_THICKNESS + 0.028]} />
                    <meshStandardMaterial color={frameCol} roughness={0.55} />
                  </mesh>

                  {/* Metal louver clip tracks on left & right inner jambs */}
                  {[-innerW / 2 + 0.015, innerW / 2 - 0.015].map((jx, i) => (
                    <mesh key={`clip-${i}`} position={[jx, 0, 0]}>
                      <boxGeometry args={[0.022, innerH, 0.045]} />
                      <meshStandardMaterial color="#3c4047" metalness={0.5} roughness={0.4} />
                    </mesh>
                  ))}

                  {/* Horizontal tilted clear nako glass louver slats (03-foto.jpg) */}
                  {Array.from({ length: slatCount }).map((_, sIdx) => {
                    const sy = -innerH / 2 + (sIdx + 0.5) * slatStep;
                    return (
                      <mesh key={`slat-${sIdx}`} position={[0, sy, 0]} rotation={[0.42, 0, 0]}>
                        <boxGeometry args={[innerW - 0.03, slatStep * 0.92, 0.012]} />
                        <meshStandardMaterial
                          color="#cde6df"
                          transparent
                          opacity={0.42}
                          roughness={0.08}
                          metalness={0.25}
                        />
                      </mesh>
                    );
                  })}

                  {/* Exterior horizontal black security trellis bars (02-foto.jpg) */}
                  {Array.from({ length: barCount }).map((_, bIdx) => {
                    const by = -innerH / 2 + ((bIdx + 0.5) / barCount) * innerH;
                    return (
                      <mesh key={`bar-${bIdx}`} position={[0, by, -0.055]}>
                        <boxGeometry args={[innerW, 0.014, 0.014]} />
                        <meshStandardMaterial color="#1f2328" metalness={0.45} roughness={0.45} />
                      </mesh>
                    );
                  })}

                  {/* Interior tied cream window curtain (01-foto.jpg) */}
                  {op.curtainColor && (
                    <group position={[0, 0.02, 0.085]}>
                      {/* Silver curtain rod */}
                      <mesh position={[0, openH / 2 - 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.008, 0.008, op.width - 0.04, 8]} />
                        <meshStandardMaterial color="#cfd5dc" metalness={0.65} roughness={0.25} />
                      </mesh>
                      {/* Upper gathered cream curtain drape */}
                      <mesh position={[0, openH * 0.19, 0]}>
                        <boxGeometry args={[innerW * 0.78, openH * 0.44, 0.025]} />
                        <meshStandardMaterial color={op.curtainColor} roughness={0.92} />
                      </mesh>
                      {/* Tied waist band */}
                      <mesh position={[0, -openH * 0.05, 0.006]}>
                        <boxGeometry args={[innerW * 0.24, 0.06, 0.035]} />
                        <meshStandardMaterial color="#c8c2b0" roughness={0.9} />
                      </mesh>
                      {/* Lower flared curtain tail */}
                      <mesh position={[0, -openH * 0.28, 0]}>
                        <boxGeometry args={[innerW * 0.34, openH * 0.42, 0.024]} />
                        <meshStandardMaterial color={op.curtainColor} roughness={0.92} />
                      </mesh>
                    </group>
                  )}
                </group>
              );
            })()}

            {/* Window Frame & Glass */}
            {(op.type === "window" || op.type === "sliding_glass") && (
              <group position={[0, defaultSill + openH / 2, 0]}>
                {/* Outer dark frame bars */}
                <mesh position={[0, openH / 2 - 0.025, 0]}>
                  <boxGeometry args={[op.width, 0.05, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                <mesh position={[0, -openH / 2 + 0.025, 0]}>
                  <boxGeometry args={[op.width, 0.05, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                <mesh position={[-op.width / 2 + 0.025, 0, 0]}>
                  <boxGeometry args={[0.05, openH, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                <mesh position={[op.width / 2 - 0.025, 0, 0]}>
                  <boxGeometry args={[0.05, openH, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                {/* Center mullion */}
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[0.04, openH - 0.06, 0.05]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                {/* Glass Pane */}
                <mesh>
                  <boxGeometry
                    args={[op.width - 0.08, openH - 0.08, 0.02]}
                  />
                  <meshStandardMaterial
                    color="#c5e3f6"
                    transparent
                    opacity={op.type === "sliding_glass" ? 0.24 : 0.34}
                    roughness={0.08}
                    metalness={0.25}
                  />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}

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
  railingStyle?: "glass" | "white_bars";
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
          op.type === "window" || op.type === "roster"
            ? (op.sillHeight ?? 0.85)
            : 0;
        const defaultHeight =
          op.type === "window" || op.type === "roster"
            ? (op.height ?? 1.35)
            : op.type === "archway"
              ? (op.height ?? 2.35)
              : (op.height ?? 2.15);
        const topY = Math.min(height, defaultSill + defaultHeight);
        const openH = Math.max(0.1, topY - defaultSill);
        const headerH = Math.max(0, height - topY);
        const frameCol = op.frameColor ?? accentWoodColor;

        return (
          <group key={`op-${idx}`} position={[op.offset, 0, 0]}>
            {/* Wall above opening */}
            {headerH > 0.02 && (
              <mesh
                position={[0, topY + headerH / 2, 0]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[op.width, headerH, WALL_THICKNESS]} />
                <meshStandardMaterial color={wallColor} roughness={0.88} />
              </mesh>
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

            {/* Architectural Frame for Doors / Archways */}
            {(op.type === "door" || op.type === "archway") && (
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

                {/* Paneled Door Leaf (closed in Exterior/Dollhouse, swung open in Walkthrough) */}
                {op.type === "door" && op.doorColor && (
                  <group
                    position={[-op.width / 2 + 0.06, 0, 0]}
                    rotation={[0, isWalkthrough ? 1.32 : 0, 0]}
                  >
                    <mesh
                      position={[(op.width - 0.12) / 2, (topY - 0.06) / 2, 0]}
                      castShadow
                      receiveShadow
                    >
                      <boxGeometry args={[op.width - 0.12, topY - 0.06, 0.045]} />
                      <meshStandardMaterial color={op.doorColor} roughness={0.58} />
                    </mesh>
                    {/* Recessed horizontal door panels */}
                    {[0.42, 0.84, 1.26, 1.68].map((py, pIdx) =>
                      py < topY - 0.25 ? (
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
                    {/* Dark Door Handle */}
                    <mesh
                      position={[op.width - 0.22, 1.0, 0.038]}
                    >
                      <boxGeometry args={[0.03, 0.18, 0.04]} />
                      <meshStandardMaterial color="#1f2328" metalness={0.5} roughness={0.35} />
                    </mesh>
                  </group>
                )}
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

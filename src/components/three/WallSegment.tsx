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
    const postCount = Math.max(2, Math.floor(length / 1.2) + 1);
    return (
      <group position={position} rotation={[0, rotationY, 0]}>
        {/* Top wooden handrail */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[length, 0.06, 0.08]} />
          <meshStandardMaterial color={accentWoodColor} roughness={0.55} />
        </mesh>
        {/* Tempered glass balustrade */}
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[length - 0.1, 0.84, 0.025]} />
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
          const px = -length / 2 + t * length;
          return (
            <mesh key={idx} position={[px, 0.5, 0]} castShadow>
              <boxGeometry args={[0.045, 1.0, 0.045]} />
              <meshStandardMaterial color="#2f343c" metalness={0.4} roughness={0.45} />
            </mesh>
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

      {/* Openings: header, sill, frame, glass */}
      {sorted.map((op, idx) => {
        const defaultSill =
          op.type === "window" ? (op.sillHeight ?? 0.85) : 0;
        const defaultHeight =
          op.type === "window"
            ? (op.height ?? 1.35)
            : op.type === "archway"
              ? (op.height ?? 2.35)
              : (op.height ?? 2.15);
        const topY = Math.min(height, defaultSill + defaultHeight);
        const headerH = Math.max(0, height - topY);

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

            {/* Wall below window */}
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
                  <meshStandardMaterial color={accentWoodColor} roughness={0.55} />
                </mesh>
                {/* Right jamb */}
                <mesh position={[op.width / 2 - 0.03, topY / 2, 0]}>
                  <boxGeometry args={[0.06, topY, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={accentWoodColor} roughness={0.55} />
                </mesh>
                {/* Top lintel */}
                <mesh position={[0, topY - 0.03, 0]}>
                  <boxGeometry args={[op.width, 0.06, WALL_THICKNESS + 0.025]} />
                  <meshStandardMaterial color={accentWoodColor} roughness={0.55} />
                </mesh>
              </group>
            )}

            {/* Window Frame & Glass */}
            {(op.type === "window" || op.type === "sliding_glass") && (
              <group position={[0, defaultSill + (topY - defaultSill) / 2, 0]}>
                {/* Outer dark frame bars */}
                <mesh position={[0, (topY - defaultSill) / 2 - 0.025, 0]}>
                  <boxGeometry args={[op.width, 0.05, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                <mesh position={[0, -(topY - defaultSill) / 2 + 0.025, 0]}>
                  <boxGeometry args={[op.width, 0.05, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                <mesh position={[-op.width / 2 + 0.025, 0, 0]}>
                  <boxGeometry args={[0.05, topY - defaultSill, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                <mesh position={[op.width / 2 - 0.025, 0, 0]}>
                  <boxGeometry args={[0.05, topY - defaultSill, WALL_THICKNESS + 0.02]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                {/* Center mullion */}
                <mesh position={[0, 0, 0]}>
                  <boxGeometry args={[0.04, topY - defaultSill - 0.06, 0.05]} />
                  <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
                </mesh>
                {/* Glass Pane */}
                <mesh>
                  <boxGeometry
                    args={[op.width - 0.08, topY - defaultSill - 0.08, 0.02]}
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

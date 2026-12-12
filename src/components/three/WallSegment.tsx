"use client";

import React from "react";
import { computeWallSpans } from "@/lib/math";
import type { RoomSpec, WallOpening, WallSide } from "@/types/property";
import { WallOpeningMesh } from "./architecture/WallOpeningMesh";
import { WallRailing } from "./architecture/WallRailing";

interface WallSegmentProps {
  side: WallSide;
  roomWidth: number;
  roomDepth: number;
  height: number;
  wallColor: string;
  openings: WallOpening[];
  isOpenSide?: boolean;
  hasRailing?: boolean;
  railingStyle?: RoomSpec["railingStyle"];
  isWalkthrough?: boolean;
  accentWoodColor: string;
}

const WALL_THICKNESS = 0.14;

function getWallTransform(
  side: WallSide,
  roomWidth: number,
  roomDepth: number
): { position: [number, number, number]; rotationY: number; length: number } {
  switch (side) {
    case "north":
      return { position: [0, 0, -roomDepth / 2], rotationY: 0, length: roomWidth };
    case "south":
      return { position: [0, 0, roomDepth / 2], rotationY: 0, length: roomWidth };
    case "east":
      return { position: [roomWidth / 2, 0, 0], rotationY: Math.PI / 2, length: roomDepth };
    case "west":
      return { position: [-roomWidth / 2, 0, 0], rotationY: Math.PI / 2, length: roomDepth };
  }
}

export const WallSegment = React.memo(function WallSegment({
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
  const { position, rotationY, length } = getWallTransform(side, roomWidth, roomDepth);

  if (isOpenSide) {
    if (!hasRailing) return null;
    return (
      <group position={position} rotation={[0, rotationY, 0]}>
        <WallRailing
          length={length}
          openings={openings}
          style={railingStyle}
          accentWoodColor={accentWoodColor}
        />
      </group>
    );
  }

  const sortedOpenings = [...openings].sort((a, b) => a.offset - b.offset);
  const solidSpans = computeWallSpans(length, sortedOpenings);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {solidSpans.map((span, idx) => (
        <mesh
          key={`solid-${idx}`}
          position={[(span.start + span.end) / 2, height / 2, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[span.end - span.start, height, WALL_THICKNESS]} />
          <meshStandardMaterial color={wallColor} roughness={0.88} />
        </mesh>
      ))}

      {sortedOpenings.map((op, idx) => (
        <WallOpeningMesh
          key={`op-${idx}`}
          opening={op}
          wallHeight={height}
          wallThickness={WALL_THICKNESS}
          wallColor={wallColor}
          accentWoodColor={accentWoodColor}
          isWalkthrough={isWalkthrough}
        />
      ))}
    </group>
  );
});

"use client";

import React from "react";

export interface FurniturePartProps {
  color?: string;
}

export type FurnitureComponent = React.FC<FurniturePartProps>;

interface CornerPostsProps {
  hx: number;
  hz: number;
  y: number;
  height: number;
  color: string;
  roughness?: number;
  metalness?: number;
  castShadow?: boolean;
  shape?: "box" | "cylinder";
  size?: number;
  radiusTop?: number;
  radiusBottom?: number;
  segments?: number;
}

export function CornerPosts({
  hx,
  hz,
  y,
  height,
  color,
  roughness = 0.6,
  metalness = 0,
  castShadow = true,
  shape = "box",
  size = 0.05,
  radiusTop = 0.014,
  radiusBottom,
  segments = 8,
}: CornerPostsProps) {
  const corners: [number, number][] = [
    [-hx, -hz],
    [hx, -hz],
    [-hx, hz],
    [hx, hz],
  ];

  return (
    <>
      {corners.map(([x, z], i) => (
        <mesh key={i} position={[x, y, z]} castShadow={castShadow}>
          {shape === "cylinder" ? (
            <cylinderGeometry args={[radiusTop, radiusBottom ?? radiusTop, height, segments]} />
          ) : (
            <boxGeometry args={[size, height, size]} />
          )}
          <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
        </mesh>
      ))}
    </>
  );
}

interface DiningChairProps {
  position: [number, number, number];
  rotationY: number;
  seatColor: string;
  backColor: string;
  legColor: string;
  seatSize?: number;
  backY?: number;
  backZ?: number;
  backHeight?: number;
  legSize?: number;
  legOffset?: number;
}

export function DiningChair({
  position,
  rotationY,
  seatColor,
  backColor,
  legColor,
  seatSize = 0.42,
  backY = 0.72,
  backZ = -0.18,
  backHeight = 0.48,
  legSize = 0.04,
  legOffset = 0.17,
}: DiningChairProps) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[seatSize, 0.055, seatSize]} />
        <meshStandardMaterial color={seatColor} roughness={0.75} />
      </mesh>
      <mesh position={[0, backY, backZ]} castShadow>
        <boxGeometry args={[seatSize - 0.02, backHeight, 0.05]} />
        <meshStandardMaterial color={backColor} roughness={0.75} />
      </mesh>
      <CornerPosts
        hx={legOffset}
        hz={legOffset}
        y={0.22}
        height={0.44}
        size={legSize}
        color={legColor}
      />
    </group>
  );
}

interface TableclothSkirtProps {
  width: number;
  depth: number;
  y: number;
  drop: number;
  color: string;
  thickness?: number;
}

export function TableclothSkirt({
  width,
  depth,
  y,
  drop,
  color,
  thickness = 0.016,
}: TableclothSkirtProps) {
  return (
    <>
      <mesh position={[0, y, depth / 2]}>
        <boxGeometry args={[width, drop, thickness]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[0, y, -depth / 2]}>
        <boxGeometry args={[width, drop, thickness]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[-width / 2, y, 0]}>
        <boxGeometry args={[thickness, drop, depth]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[width / 2, y, 0]}>
        <boxGeometry args={[thickness, drop, depth]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
    </>
  );
}

interface LpgCylinderProps {
  position: [number, number, number];
  bodyColor?: string;
  neckColor?: string;
  capColor?: string;
}

export function LpgCylinder({
  position,
  bodyColor = "#6ea565",
  neckColor = "#60803a",
  capColor,
}: LpgCylinderProps) {
  return (
    <group position={position}>
      <mesh castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.34, 14]} />
        <meshStandardMaterial color={bodyColor} roughness={0.5} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.075, 0.09, 0.07, 12]} />
        <meshStandardMaterial color={neckColor} roughness={0.52} />
      </mesh>
      {capColor && (
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 0.04, 10]} />
          <meshStandardMaterial color={capColor} roughness={0.4} />
        </mesh>
      )}
    </group>
  );
}

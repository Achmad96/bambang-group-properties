"use client";

import React, { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { RoomSpec } from "@/types/property";
import { SceneHtml } from "../SceneHtml";

export const NOOP_RAYCAST = () => {};

function PerimeterOutline({
  width,
  depth,
  barThickness,
  barHeight,
  y,
  color,
  inset = false,
}: {
  width: number;
  depth: number;
  barThickness: number;
  barHeight: number;
  y: number;
  color: string;
  inset?: boolean;
}) {
  const offset = inset ? barThickness / 2 : 0;
  return (
    <>
      <mesh position={[0, y, -depth / 2 + offset]} raycast={NOOP_RAYCAST}>
        <boxGeometry args={[width, barHeight, barThickness]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[0, y, depth / 2 - offset]} raycast={NOOP_RAYCAST}>
        <boxGeometry args={[width, barHeight, barThickness]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[-width / 2 + offset, y, 0]} raycast={NOOP_RAYCAST}>
        <boxGeometry args={[barThickness, barHeight, depth]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh position={[width / 2 - offset, y, 0]} raycast={NOOP_RAYCAST}>
        <boxGeometry args={[barThickness, barHeight, depth]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </>
  );
}

export function RoomOutlineFrame({
  width,
  depth,
  color,
}: {
  width: number;
  depth: number;
  color: string;
}) {
  return (
    <group raycast={NOOP_RAYCAST}>
      <PerimeterOutline
        width={width}
        depth={depth}
        barThickness={0.06}
        barHeight={0.018}
        y={0.114}
        color={color}
        inset
      />
    </group>
  );
}

export function FurnitureSelectionGizmo({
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

  return (
    <group position={[x, 0.022, z]} rotation={[0, rotationY, 0]} raycast={NOOP_RAYCAST}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.004, 0]} raycast={NOOP_RAYCAST}>
        <planeGeometry args={[w, d]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.18 : 0.1} />
      </mesh>
      <PerimeterOutline
        width={w}
        depth={d}
        barThickness={selected ? 0.042 : 0.026}
        barHeight={0.014}
        y={0}
        color={color}
      />
      {selected && (
        <mesh
          position={[0, 0.008, d / 2 + 0.14]}
          rotation={[Math.PI / 2, 0, 0]}
          raycast={NOOP_RAYCAST}
        >
          <coneGeometry args={[0.1, 0.2, 3]} />
          <meshBasicMaterial color={color} />
        </mesh>
      )}
    </group>
  );
}

export function NonInteractiveGhost({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useLayoutEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.raycast = NOOP_RAYCAST;
      }
    });
  });

  return <group ref={groupRef}>{children}</group>;
}

export function WalkWaypoint({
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

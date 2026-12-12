"use client";

import React from "react";
import type { FurnitureComponent } from "./primitives";

const AcUnit: FurnitureComponent = () => (
  <group position={[0, 2.38, 0]}>
    <mesh castShadow>
      <boxGeometry args={[0.92, 0.26, 0.22]} />
      <meshStandardMaterial color="#f5f5f5" roughness={0.35} />
    </mesh>
    <mesh position={[0, -0.07, 0.112]}>
      <boxGeometry args={[0.82, 0.04, 0.01]} />
      <meshStandardMaterial color="#cbd2d9" />
    </mesh>
    <mesh position={[0.35, 0.04, 0.113]}>
      <boxGeometry args={[0.05, 0.025, 0.008]} />
      <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.8} />
    </mesh>
  </group>
);

const WallFan: FurnitureComponent = () => (
  <group position={[0, 2.15, 0]}>
    <mesh position={[0, 0, -0.06]}>
      <boxGeometry args={[0.16, 0.22, 0.08]} />
      <meshStandardMaterial color="#e5e7eb" roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.04, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.24, 0.24, 0.06, 18]} />
      <meshStandardMaterial color="#cbd5e1" roughness={0.35} metalness={0.3} />
    </mesh>
    <mesh position={[0, 0.04, 0.115]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.07, 0.07, 0.02, 12]} />
      <meshStandardMaterial color="#3b82f6" />
    </mesh>
  </group>
);

const CeilingFanWhite: FurnitureComponent = () => (
  <group position={[0, 2.78, 0]}>
    <mesh position={[0, 0.03, 0]}>
      <cylinderGeometry args={[0.055, 0.055, 0.04, 12]} />
      <meshStandardMaterial color="#f1f1ed" roughness={0.5} />
    </mesh>
    <mesh position={[0, -0.24, 0]}>
      <cylinderGeometry args={[0.012, 0.012, 0.52, 8]} />
      <meshStandardMaterial color="#e8e6e0" roughness={0.5} />
    </mesh>
    <mesh position={[0, -0.52, 0]} castShadow>
      <cylinderGeometry args={[0.085, 0.11, 0.09, 14]} />
      <meshStandardMaterial color="#f3f2ec" roughness={0.42} />
    </mesh>
    {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((ang, i) => (
      <group key={i} position={[0, -0.52, 0]} rotation={[0, ang, 0]}>
        <mesh position={[0.24, 0, 0]} rotation={[0.14, 0, 0]} castShadow>
          <boxGeometry args={[0.38, 0.014, 0.095]} />
          <meshStandardMaterial color="#ebe6d8" roughness={0.5} />
        </mesh>
      </group>
    ))}
  </group>
);

const Plant: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.19, 0]} castShadow>
      <cylinderGeometry args={[0.17, 0.13, 0.36, 12]} />
      <meshStandardMaterial color="#c47a56" roughness={0.7} />
    </mesh>
    <mesh position={[0, 0.56, 0]} castShadow>
      <dodecahedronGeometry args={[0.25, 0]} />
      <meshStandardMaterial color="#3c7350" roughness={0.85} />
    </mesh>
    <mesh position={[0.1, 0.72, 0.05]} castShadow>
      <dodecahedronGeometry args={[0.17, 0]} />
      <meshStandardMaterial color="#4e8c63" roughness={0.85} />
    </mesh>
    <mesh position={[-0.1, 0.68, -0.06]} castShadow>
      <dodecahedronGeometry args={[0.16, 0]} />
      <meshStandardMaterial color="#2e5c40" roughness={0.85} />
    </mesh>
  </group>
);

const WallArtTrio: FurnitureComponent = () => (
  <group position={[0, 1.55, 0]}>
    {(
      [
        [-0.42, 0.18, "#d49a6a"],
        [0.0, 0.06, "#c98b5b"],
        [0.42, -0.1, "#9aa9c4"],
      ] as const
    ).map(([ax, ay, accent], i) => (
      <group key={i} position={[ax, ay, 0.02]}>
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.32, 0.02]} />
          <meshStandardMaterial color="#1e2228" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <boxGeometry args={[0.14, 0.22, 0.005]} />
          <meshStandardMaterial color={accent} roughness={0.7} />
        </mesh>
      </group>
    ))}
  </group>
);

const DoormatStriped: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.008, 0]} receiveShadow>
      <boxGeometry args={[0.56, 0.012, 0.36]} />
      <meshStandardMaterial color={color ?? "#2b8274"} roughness={0.95} />
    </mesh>
    {[-0.14, 0.16].map((sx, i) => (
      <mesh key={i} position={[sx, 0.015, 0]}>
        <boxGeometry args={[0.14, 0.005, 0.35]} />
        <meshStandardMaterial color="#c94f78" roughness={0.95} />
      </mesh>
    ))}
  </group>
);

export const DECOR_FURNITURE = {
  ac_unit: AcUnit,
  wall_fan: WallFan,
  ceiling_fan_white: CeilingFanWhite,
  plant: Plant,
  wall_art_trio: WallArtTrio,
  doormat_striped: DoormatStriped,
};

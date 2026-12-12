"use client";

import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { BuildingSpec } from "@/types/property";

interface RoofMeshProps {
  bounds: BuildingSpec["roofBounds"];
  baseY: number;
  roofStyle: BuildingSpec["roofStyle"];
  roofColor: string;
  accentWoodColor: string;
}

export const RoofMesh = React.memo(function RoofMesh({
  bounds,
  baseY,
  roofStyle,
  roofColor,
  accentWoodColor,
}: RoofMeshProps) {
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

  useEffect(() => {
    return () => gableGeo.dispose();
  }, [gableGeo]);

  if (roofStyle === "stepped_modern_flat" || roofStyle === "non_ac_stepped_flat") {
    return (
      <group position={[bounds.x, baseY, bounds.z]}>
        <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[bounds.width + 0.2, 0.24, bounds.depth + 0.2]} />
          <meshStandardMaterial color="#dde0dc" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.25, -0.05]} receiveShadow>
          <boxGeometry args={[bounds.width - 0.25, 0.06, bounds.depth - 0.35]} />
          <meshStandardMaterial color={roofColor} roughness={0.82} />
        </mesh>

        <group position={[-0.75, 0, bounds.depth / 2 + 0.32]}>
          <mesh position={[0, 0.08, -0.06]} castShadow receiveShadow>
            <boxGeometry args={[bounds.width - 1.4, 0.16, 0.72]} />
            <meshStandardMaterial color="#e4e6e2" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.24, 0.04]} castShadow receiveShadow>
            <boxGeometry args={[bounds.width - 1.15, 0.16, 0.86]} />
            <meshStandardMaterial color="#eceee9" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.39, 0.12]} castShadow>
            <boxGeometry args={[bounds.width - 1.0, 0.14, 0.94]} />
            <meshStandardMaterial color="#f3f4f0" roughness={0.78} />
          </mesh>
        </group>

        <group position={[bounds.width / 2 - 0.85, 0, bounds.depth / 2 + 0.22]}>
          <mesh position={[0, 0.12, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.95, 0.22, 0.62]} />
            <meshStandardMaterial color="#e2e4e0" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.27, 0.06]} castShadow>
            <boxGeometry args={[2.05, 0.12, 0.7]} />
            <meshStandardMaterial color="#eef0ec" roughness={0.8} />
          </mesh>
        </group>

        {[-bounds.width / 2 - 0.04, bounds.width / 2 + 0.04].map((px, i) => (
          <mesh key={i} position={[px, 0.34, 0]} castShadow>
            <boxGeometry args={[0.16, 0.34, bounds.depth + 0.24]} />
            <meshStandardMaterial color="#e3e5e1" roughness={0.85} />
          </mesh>
        ))}
        <mesh position={[0, 0.34, -bounds.depth / 2 - 0.04]} castShadow>
          <boxGeometry args={[bounds.width + 0.24, 0.34, 0.16]} />
          <meshStandardMaterial color="#e3e5e1" roughness={0.85} />
        </mesh>

        <mesh position={[-0.25, 1.15, 0.4]}>
          <cylinderGeometry args={[0.018, 0.022, 1.85, 8]} />
          <meshStandardMaterial color="#8d949e" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  if (roofStyle === "parapet_mono_red") {
    const ribCount = Math.max(8, Math.floor(bounds.width / 0.52));
    return (
      <group position={[bounds.x, baseY, bounds.z]}>
        <mesh position={[0, 0.04, 0.25]} castShadow receiveShadow>
          <boxGeometry args={[bounds.width + 0.24, 0.09, bounds.depth + 0.65]} />
          <meshStandardMaterial color="#f0efe9" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.24, bounds.depth / 2 + 0.56]} castShadow receiveShadow>
          <boxGeometry args={[bounds.width + 0.28, 0.42, 0.16]} />
          <meshStandardMaterial color="#23272d" roughness={0.62} />
        </mesh>
        {[-bounds.width / 2 - 0.1, bounds.width / 2 + 0.1].map((sx, i) => (
          <mesh key={i} position={[sx, 0.22, 0.24]} castShadow>
            <boxGeometry args={[0.14, 0.36, bounds.depth + 0.72]} />
            <meshStandardMaterial color="#2a2e35" roughness={0.65} />
          </mesh>
        ))}

        <group position={[0, 0.46, -0.05]} rotation={[-0.085, 0, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[bounds.width + 0.08, 0.09, bounds.depth + 0.15]} />
            <meshStandardMaterial color={roofColor} roughness={0.62} metalness={0.22} />
          </mesh>
          {Array.from({ length: ribCount }).map((_, idx) => (
            <mesh
              key={idx}
              position={[-bounds.width / 2 + ((idx + 0.5) / ribCount) * bounds.width, 0.055, 0]}
              castShadow
            >
              <boxGeometry args={[0.045, 0.035, bounds.depth + 0.12]} />
              <meshStandardMaterial color="#872e26" roughness={0.58} metalness={0.25} />
            </mesh>
          ))}
          {[-2.0, 2.0].map((sx, i) => (
            <mesh key={i} position={[sx, 0.06, 1.55]}>
              <boxGeometry args={[0.92, 0.04, 0.85]} />
              <meshStandardMaterial color="#e5f2fb" transparent opacity={0.78} roughness={0.18} />
            </mesh>
          ))}
        </group>
      </group>
    );
  }

  return (
    <group position={[bounds.x, baseY, bounds.z]}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[bounds.width, 0.14, bounds.depth]} />
        <meshStandardMaterial color={accentWoodColor} roughness={0.65} />
      </mesh>
      <mesh
        position={[-halfW / 2, ridgeHeight / 2 + 0.08, 0]}
        rotation={[0, 0, slopeAngle]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[slopeLength, 0.14, bounds.depth + 0.35]} />
        <meshStandardMaterial color={roofColor} roughness={0.72} />
      </mesh>
      <mesh
        position={[halfW / 2, ridgeHeight / 2 + 0.08, 0]}
        rotation={[0, 0, -slopeAngle]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[slopeLength, 0.14, bounds.depth + 0.35]} />
        <meshStandardMaterial color={roofColor} roughness={0.72} />
      </mesh>
      <mesh position={[0, ridgeHeight + 0.12, 0]} castShadow>
        <boxGeometry args={[0.26, 0.16, bounds.depth + 0.4]} />
        <meshStandardMaterial color="#2a2e34" roughness={0.6} />
      </mesh>
      {[bounds.depth / 2 - 0.35, -bounds.depth / 2 + 0.35].map((gz, i) => (
        <mesh key={i} geometry={gableGeo} position={[0, 0.08, gz]} castShadow>
          <meshStandardMaterial color="#efe9df" roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
});

"use client";

import React from "react";
import type { StaircaseSpec } from "@/types/property";

interface StaircaseMeshProps {
  stair: StaircaseSpec;
  floorHeight: number;
  accentWoodColor: string;
  visible: boolean;
}

function CctvDome({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.045, 0.05, 0.04, 12]} />
        <meshStandardMaterial color="#f5f5f3" roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.025, 0.01]}>
        <sphereGeometry args={[0.032, 10, 10]} />
        <meshStandardMaterial color="#181b20" roughness={0.2} metalness={0.5} />
      </mesh>
    </group>
  );
}

function getDirectionRotation(direction: StaircaseSpec["direction"]): number {
  switch (direction) {
    case "south":
      return Math.PI;
    case "east":
      return -Math.PI / 2;
    case "west":
      return Math.PI / 2;
    default:
      return 0;
  }
}

export const StaircaseMesh = React.memo(function StaircaseMesh({
  stair,
  floorHeight,
  accentWoodColor,
  visible,
}: StaircaseMeshProps) {
  if (!visible) return null;

  const isWhiteSteel = stair.style === "white_steel";
  const isKostConcrete = stair.style === "kost_concrete_iron";
  const isLWroughtIron = stair.style === "l_wrought_iron";
  const steps = isWhiteSteel ? 11 : isKostConcrete ? 13 : 12;
  const stepRise = floorHeight / steps;
  const stepRun = stair.depth / steps;
  const baseY = stair.fromFloor * floorHeight;
  const dirRotY = getDirectionRotation(stair.direction);
  const slopeAngle = Math.atan2(floorHeight, stair.depth);
  const hyp = Math.hypot(floorHeight, stair.depth);

  const railSide = stair.railingSide ?? (isWhiteSteel || isKostConcrete ? "right" : "none");
  const railOffsets: number[] =
    railSide === "both"
      ? [-stair.width / 2 - 0.02, stair.width / 2 + 0.02]
      : railSide === "left"
        ? [-stair.width / 2 - 0.02]
        : railSide === "right"
          ? [stair.width / 2 + 0.02]
          : [];

  if (isLWroughtIron) {
    return <LWroughtIronStair stair={stair} baseY={baseY} floorHeight={floorHeight} />;
  }

  if (isKostConcrete) {
    return (
      <KostConcreteStair
        stair={stair}
        baseY={baseY}
        dirRotY={dirRotY}
        floorHeight={floorHeight}
        steps={steps}
        stepRise={stepRise}
        stepRun={stepRun}
        slopeAngle={slopeAngle}
        hyp={hyp}
        railOffsets={railOffsets}
      />
    );
  }

  return (
    <group position={[stair.x, baseY, stair.z]} rotation={[0, dirRotY, 0]}>
      {Array.from({ length: steps }).map((_, i) => (
        <group key={i} position={[0, (i + 0.5) * stepRise, stair.depth / 2 - (i + 0.5) * stepRun]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[stair.width, isWhiteSteel ? 0.05 : 0.08, stepRun + 0.025]} />
            <meshStandardMaterial color={isWhiteSteel ? "#e8e7e2" : accentWoodColor} roughness={0.6} />
          </mesh>
          {isWhiteSteel && (
            <mesh position={[0, 0.027, stepRun / 2 - 0.015]}>
              <boxGeometry args={[stair.width, 0.012, 0.04]} />
              <meshStandardMaterial color="#1f2328" roughness={0.5} />
            </mesh>
          )}
        </group>
      ))}

      {[-stair.width / 2 - 0.03, stair.width / 2 + 0.03].map((sx, idx) => (
        <mesh key={idx} position={[sx, floorHeight / 2, 0]} rotation={[slopeAngle, 0, 0]} castShadow>
          <boxGeometry args={[0.055, isWhiteSteel ? 0.14 : 0.18, hyp]} />
          <meshStandardMaterial
            color={isWhiteSteel ? "#f3f3f0" : "#2f343c"}
            metalness={isWhiteSteel ? 0.15 : 0.35}
            roughness={0.45}
          />
        </mesh>
      ))}

      {isWhiteSteel &&
        railOffsets.map((rx, rIdx) => (
          <group key={rIdx}>
            <mesh position={[rx, floorHeight / 2 + 0.92, 0]} rotation={[slopeAngle, 0, 0]} castShadow>
              <boxGeometry args={[0.045, 0.045, hyp + 0.1]} />
              <meshStandardMaterial color="#f4f4f1" roughness={0.42} metalness={0.15} />
            </mesh>
            {Array.from({ length: 14 }).map((__, bIdx) => {
              const t = bIdx / 13;
              return (
                <mesh
                  key={bIdx}
                  position={[rx, t * floorHeight + 0.48, stair.depth / 2 - t * stair.depth]}
                  castShadow
                >
                  <boxGeometry args={[0.024, 0.94, 0.024]} />
                  <meshStandardMaterial color="#f4f4f1" roughness={0.42} metalness={0.15} />
                </mesh>
              );
            })}
          </group>
        ))}
    </group>
  );
});

function LWroughtIronStair({
  stair,
  baseY,
  floorHeight,
}: {
  stair: StaircaseSpec;
  baseY: number;
  floorHeight: number;
}) {
  const lowerSteps = 4;
  const upperSteps = 10;
  const landingY = floorHeight * 0.31;
  const lowerRise = landingY / lowerSteps;
  const upperRise = (floorHeight - landingY) / upperSteps;
  const lowerRun = 0.28;
  const upperRun = 0.28;
  const flightW = stair.width;
  const upperLen = upperSteps * upperRun;
  const upperSlope = Math.atan2(floorHeight - landingY, upperLen);
  const upperHyp = Math.hypot(floorHeight - landingY, upperLen);
  const lowerLen = lowerSteps * lowerRun;
  const lowerSlope = Math.atan2(landingY, lowerLen);
  const lowerHyp = Math.hypot(landingY, lowerLen);

  return (
    <group position={[stair.x, baseY, stair.z]}>
      {Array.from({ length: lowerSteps }).map((_, i) => (
        <mesh
          key={`ls-${i}`}
          position={[0, (i + 0.5) * lowerRise, 0.52 + lowerLen - (i + 0.5) * lowerRun]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[flightW, (i + 1) * lowerRise, lowerRun + 0.02]} />
          <meshStandardMaterial color="#dfd8c8" roughness={0.5} />
        </mesh>
      ))}

      <mesh
        position={[flightW / 2 - 0.03, landingY / 2 + 0.78, 0.52 + lowerLen / 2]}
        rotation={[lowerSlope, 0, 0]}
        castShadow
      >
        <boxGeometry args={[0.045, 0.045, lowerHyp + 0.1]} />
        <meshStandardMaterial color="#22252a" metalness={0.48} roughness={0.45} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => {
        const t = i / 4;
        return (
          <mesh
            key={`lb-${i}`}
            position={[flightW / 2 - 0.03, t * landingY + 0.4, 0.52 + lowerLen - t * lowerLen]}
            castShadow
          >
            <boxGeometry args={[0.022, 0.82, 0.022]} />
            <meshStandardMaterial color="#22252a" metalness={0.48} roughness={0.45} />
          </mesh>
        );
      })}

      <mesh position={[0, landingY / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[flightW + 0.06, landingY, 1.06]} />
        <meshStandardMaterial color="#e3ddd0" roughness={0.52} />
      </mesh>

      <group position={[0, landingY + 1.02, -0.44]}>
        {[0.96, -0.96, 0].map((ry, i) => (
          <mesh key={i} position={[0, ry, 0]}>
            <boxGeometry args={[flightW - 0.04, i === 2 ? 0.03 : 0.04, i === 2 ? 0.03 : 0.04]} />
            <meshStandardMaterial color="#1f2228" metalness={0.52} roughness={0.4} />
          </mesh>
        ))}
        {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((gx, gi) => (
          <mesh key={gi} position={[gx, 0, 0]} castShadow>
            <boxGeometry args={[0.02, 1.92, 0.02]} />
            <meshStandardMaterial color="#1f2228" metalness={0.52} roughness={0.4} />
          </mesh>
        ))}
      </group>

      <mesh position={[flightW / 2 + 0.1, floorHeight / 2, 0.48]} castShadow receiveShadow>
        <boxGeometry args={[0.2, floorHeight, 0.2]} />
        <meshStandardMaterial color="#f2f3f0" roughness={0.84} />
      </mesh>
      <mesh position={[flightW / 2 + upperLen / 2 + 0.1, floorHeight - 0.11, 0.48]} castShadow>
        <boxGeometry args={[upperLen + 0.2, 0.22, 0.2]} />
        <meshStandardMaterial color="#f2f3f0" roughness={0.84} />
      </mesh>
      <CctvDome position={[flightW / 2 + upperLen * 0.65, floorHeight - 0.24, 0.48]} />

      {Array.from({ length: upperSteps }).map((_, i) => (
        <group key={`us-${i}`} position={[flightW / 2 + (i + 0.5) * upperRun, landingY + (i + 0.5) * upperRise, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[upperRun + 0.03, upperRise + 0.04, flightW]} />
            <meshStandardMaterial color="#e5ded0" roughness={0.48} />
          </mesh>
          <mesh position={[0, 0, flightW / 2 + 0.018]}>
            <boxGeometry args={[upperRun + 0.04, upperRise + 0.05, 0.035]} />
            <meshStandardMaterial color="#f2f3ef" roughness={0.82} />
          </mesh>
        </group>
      ))}

      <mesh
        position={[flightW / 2 + upperLen / 2, (landingY + floorHeight) / 2 - 0.14, 0]}
        rotation={[0, 0, upperSlope]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[upperHyp, 0.16, flightW + 0.04]} />
        <meshStandardMaterial color="#efefe9" roughness={0.85} />
      </mesh>

      <group position={[0, 0, flightW / 2 + 0.02]}>
        <mesh
          position={[flightW / 2 + upperLen / 2, (landingY + floorHeight) / 2 + 0.86, 0]}
          rotation={[0, 0, upperSlope]}
          castShadow
        >
          <boxGeometry args={[upperHyp + 0.08, 0.045, 0.045]} />
          <meshStandardMaterial color="#252220" metalness={0.48} roughness={0.44} />
        </mesh>
        {Array.from({ length: 11 }).map((_, bIdx) => {
          const t = bIdx / 10;
          return (
            <mesh
              key={bIdx}
              position={[flightW / 2 + t * upperLen, landingY + t * (floorHeight - landingY) + 0.44, 0]}
              castShadow
            >
              <boxGeometry args={[0.022, 0.86, 0.022]} />
              <meshStandardMaterial color="#282422" metalness={0.48} roughness={0.44} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function KostConcreteStair({
  stair,
  baseY,
  dirRotY,
  floorHeight,
  steps,
  stepRise,
  stepRun,
  slopeAngle,
  hyp,
  railOffsets,
}: {
  stair: StaircaseSpec;
  baseY: number;
  dirRotY: number;
  floorHeight: number;
  steps: number;
  stepRise: number;
  stepRun: number;
  slopeAngle: number;
  hyp: number;
  railOffsets: number[];
}) {
  return (
    <group position={[stair.x, baseY, stair.z]} rotation={[0, dirRotY, 0]}>
      {Array.from({ length: steps }).map((_, i) => (
        <group key={i} position={[0, (i + 0.5) * stepRise, stair.depth / 2 - (i + 0.5) * stepRun]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[stair.width, stepRise + 0.04, stepRun + 0.03]} />
            <meshStandardMaterial color="#e5ded0" roughness={0.48} />
          </mesh>
          <mesh position={[stair.width / 2 + 0.015, 0, 0]}>
            <boxGeometry args={[0.03, stepRise + 0.05, stepRun + 0.04]} />
            <meshStandardMaterial color="#f1f1ed" roughness={0.8} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, floorHeight / 2 - 0.14, 0]} rotation={[slopeAngle, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[stair.width + 0.05, 0.16, hyp]} />
        <meshStandardMaterial color="#eeefeb" roughness={0.85} />
      </mesh>

      <mesh position={[stair.width / 2 + 0.09, floorHeight / 2, stair.depth / 2 - 0.15]} castShadow>
        <boxGeometry args={[0.16, floorHeight, 0.16]} />
        <meshStandardMaterial color="#f2f3ef" roughness={0.85} />
      </mesh>
      <mesh position={[0, floorHeight - 0.1, stair.depth / 2 - 0.15]} castShadow>
        <boxGeometry args={[stair.width + 0.34, 0.18, 0.16]} />
        <meshStandardMaterial color="#f2f3ef" roughness={0.85} />
      </mesh>
      <CctvDome position={[0.12, floorHeight - 0.22, stair.depth / 2 - 0.15]} />

      {railOffsets.map((rx, rIdx) => (
        <group key={rIdx}>
          <mesh position={[rx, floorHeight / 2 + 0.88, 0]} rotation={[slopeAngle, 0, 0]} castShadow>
            <boxGeometry args={[0.045, 0.045, hyp + 0.08]} />
            <meshStandardMaterial color="#2a2422" roughness={0.48} metalness={0.45} />
          </mesh>
          {Array.from({ length: 11 }).map((__, bIdx) => {
            const t = bIdx / 10;
            return (
              <mesh
                key={bIdx}
                position={[rx, t * floorHeight + 0.45, stair.depth / 2 - t * stair.depth]}
                castShadow
              >
                <boxGeometry args={[0.022, 0.88, 0.022]} />
                <meshStandardMaterial color="#2c2624" roughness={0.48} metalness={0.45} />
              </mesh>
            );
          })}
        </group>
      ))}

      <group position={[-stair.width / 2 - 0.04, floorHeight - 0.65, -stair.depth / 2 + 0.42]}>
        {[0.52, -0.52].map((ry, i) => (
          <mesh key={i} position={[0, ry, 0]}>
            <boxGeometry args={[0.03, 0.035, 0.78]} />
            <meshStandardMaterial color="#22252a" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
        {[-0.32, -0.16, 0, 0.16, 0.32].map((gz, gi) => (
          <mesh key={gi} position={[0, 0, gz]}>
            <boxGeometry args={[0.022, 1.04, 0.022]} />
            <meshStandardMaterial color="#22252a" metalness={0.5} roughness={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

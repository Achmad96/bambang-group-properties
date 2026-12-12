"use client";

import React from "react";

interface KostAchmadRaihanExteriorProps {
  lotWidth: number;
  lotDepth: number;
  floorHeight: number;
  lightingMode: "day" | "evening";
  showUpperFacade: boolean;
}

const GATE_Z = 6.65;
const GATE_PICKET_COUNT = 38;
const ARCH_SEGMENTS = 10;
const CANOPY_WIDTH = 4.5;
const CANOPY_DEPTH = 3.5;
const CANOPY_CENTER_X = 2.3;
const CANOPY_CENTER_Z = 4.8;
const CANOPY_BASE_Y = 2.62;
const CANOPY_ARCH_RISE = 0.64;

export function KostAchmadRaihanExterior({
  lotWidth,
  lotDepth,
  floorHeight,
  lightingMode,
  showUpperFacade,
}: KostAchmadRaihanExteriorProps) {
  return (
    <group>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[lotWidth, 0.08, lotDepth]} />
        <meshStandardMaterial color={lightingMode === "day" ? "#cfcdc6" : "#383d45"} roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.01, 7.72]} receiveShadow>
        <boxGeometry args={[lotWidth + 0.8, 0.06, 2.05]} />
        <meshStandardMaterial color={lightingMode === "day" ? "#bab6ad" : "#2d323a"} roughness={0.94} />
      </mesh>

      {[-1.5, 1.5].map((sx, i) => (
        <mesh key={i} position={[sx, 0.042, 7.72]}>
          <boxGeometry args={[0.03, 0.005, 2.0]} />
          <meshStandardMaterial color="#8f8c84" roughness={0.9} />
        </mesh>
      ))}

      <group position={[4.66, 0, 4.82]}>
        <mesh position={[0, 2.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.14, 4.3, 3.7]} />
          <meshStandardMaterial color="#aeb4bc" roughness={0.62} metalness={0.32} />
        </mesh>
        {[-1.4, -0.84, -0.28, 0.28, 0.84, 1.4].map((rz, idx) => (
          <mesh key={idx} position={[-0.08, 2.15, rz]}>
            <boxGeometry args={[0.03, 4.2, 0.04]} />
            <meshStandardMaterial color="#8e959e" roughness={0.55} metalness={0.35} />
          </mesh>
        ))}
      </group>

      <mesh position={[-4.66, 1.22, 4.82]} castShadow receiveShadow>
        <boxGeometry args={[0.18, 2.44, 3.7]} />
        <meshStandardMaterial color="#dedfd9" roughness={0.88} />
      </mesh>
      <mesh position={[0, 1.22, -7.8]} castShadow receiveShadow>
        <boxGeometry args={[9.5, 2.44, 0.18]} />
        <meshStandardMaterial color="#d8d7d0" roughness={0.9} />
      </mesh>

      <group position={[0, 0, GATE_Z]}>
        {[-4.55, 4.55].map((px, i) => (
          <group key={i} position={[px, 0, 0]}>
            <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.42, 2.04, 0.42]} />
              <meshStandardMaterial color="#e7e7e2" roughness={0.86} />
            </mesh>
            <mesh position={[0, 2.07, 0]} castShadow>
              <boxGeometry args={[0.48, 0.08, 0.48]} />
              <meshStandardMaterial color="#d9dad5" roughness={0.85} />
            </mesh>
          </group>
        ))}

        <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
          <boxGeometry args={[8.68, 0.44, 0.05]} />
          <meshStandardMaterial color="#185a34" roughness={0.52} metalness={0.28} />
        </mesh>
        {[0.48, 1.28, 1.66].map((ry, i) => (
          <mesh key={i} position={[0, ry, 0]} castShadow>
            <boxGeometry args={[8.68, 0.048, 0.055]} />
            <meshStandardMaterial color="#154d2c" roughness={0.5} metalness={0.3} />
          </mesh>
        ))}

        <mesh position={[-2.18, 1.06, -0.015]} castShadow>
          <boxGeometry args={[4.2, 1.16, 0.032]} />
          <meshStandardMaterial color="#1c643a" roughness={0.58} metalness={0.25} />
        </mesh>
        <mesh position={[2.18, 1.06, -0.015]} castShadow>
          <boxGeometry args={[4.2, 1.16, 0.028]} />
          <meshStandardMaterial color="#1e6c3f" roughness={0.54} metalness={0.28} />
        </mesh>

        {[0.55, 1.62, 2.68, 3.74].map((dx, i) => (
          <group key={i} position={[dx, 0.9, 0.02]}>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.76, 0.024, 0.024]} />
              <meshStandardMaterial color="#124427" roughness={0.5} metalness={0.32} />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.76, 0.024, 0.024]} />
              <meshStandardMaterial color="#124427" roughness={0.5} metalness={0.32} />
            </mesh>
          </group>
        ))}

        {Array.from({ length: GATE_PICKET_COUNT }).map((_, idx) => {
          const gx = -4.28 + (idx / (GATE_PICKET_COUNT - 1)) * 8.56;
          const isFoldSeam = idx === 0 || idx === GATE_PICKET_COUNT - 1 || idx % 9 === 0;
          return (
            <group key={idx} position={[gx, 0, 0.01]}>
              <mesh position={[0, 1.06, 0]} castShadow>
                <boxGeometry args={[isFoldSeam ? 0.045 : 0.024, 1.72, isFoldSeam ? 0.05 : 0.026]} />
                <meshStandardMaterial color="#1a6136" roughness={0.48} metalness={0.32} />
              </mesh>
              <mesh position={[0, 1.95, 0]}>
                <coneGeometry args={[0.02, 0.09, 4]} />
                <meshStandardMaterial color="#16532f" roughness={0.45} metalness={0.35} />
              </mesh>
            </group>
          );
        })}
      </group>

      <group position={[-3.18, 0, 7.18]}>
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.86, 0.72, 0.56]} />
          <meshStandardMaterial color="#279253" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.74, 0]} rotation={[0.08, 0, 0]} castShadow>
          <boxGeometry args={[0.92, 0.065, 0.62]} />
          <meshStandardMaterial color="#2ea45f" roughness={0.55} />
        </mesh>
      </group>

      {[
        { x: -2.38, z: 7.2, r: 0.16, h: 0.3, fh: 0.55, pot: "#9a958b", leaf: "#336d32" },
        { x: -1.94, z: 7.24, r: 0.15, h: 0.34, fh: 0.68, pot: "#c8b99e", leaf: "#42853c" },
        { x: -1.54, z: 7.22, r: 0.14, h: 0.28, fh: 0.52, pot: "#d4c5ab", leaf: "#3a7836" },
      ].map((p, idx) => (
        <group key={idx} position={[p.x, 0, p.z]}>
          <mesh position={[0, p.h / 2, 0]} castShadow>
            <cylinderGeometry args={[p.r, p.r * 0.8, p.h, 10]} />
            <meshStandardMaterial color={p.pot} roughness={0.82} />
          </mesh>
          <mesh position={[0, p.h + p.fh * 0.42, 0]} castShadow>
            <dodecahedronGeometry args={[p.fh * 0.45, 0]} />
            <meshStandardMaterial color={p.leaf} roughness={0.86} />
          </mesh>
        </group>
      ))}
      <group position={[-1.08, 0, 7.12]}>
        <mesh position={[0, 0.22, 0]} castShadow>
          <boxGeometry args={[0.52, 0.44, 0.44]} />
          <meshStandardMaterial color="#289454" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#3c7d3c" roughness={0.86} />
        </mesh>
      </group>

      <group position={[-2.4, 0, 5.75]}>
        <mesh position={[0, 2.35, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.22, 4.7, 9]} />
          <meshStandardMaterial color="#5c4635" roughness={0.92} />
        </mesh>
        {(
          [
            [-0.25, 3.65, 0.25, 1.05, "#2f6632"],
            [0.45, 4.4, -0.1, 1.18, "#3c793b"],
            [-0.35, 5.15, 0.1, 1.12, "#367038"],
            [0.2, 5.95, 0.18, 0.92, "#468642"],
          ] as const
        ).map(([x, y, z, r, col], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <dodecahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color={col} roughness={0.86} />
          </mesh>
        ))}
        <group position={[1.45, 0, 0.28]}>
          <mesh position={[0, 1.55, 0]} castShadow>
            <cylinderGeometry args={[0.048, 0.068, 3.1, 7]} />
            <meshStandardMaterial color="#67543f" roughness={0.9} />
          </mesh>
          {[1.3, 2.1, 2.95, 3.65].map((ly, li) => (
            <mesh key={li} position={[0, ly, 0]} castShadow>
              <dodecahedronGeometry args={[0.42 - li * 0.03, 0]} />
              <meshStandardMaterial color={li % 2 === 0 ? "#5a8c32" : "#7ca83e"} roughness={0.85} />
            </mesh>
          ))}
        </group>
      </group>

      {showUpperFacade && (
        <group>
          <mesh position={[0, floorHeight - 0.04, 3.18]} castShadow receiveShadow>
            <boxGeometry args={[9.25, 0.22, 0.44]} />
            <meshStandardMaterial color="#dfe1dc" roughness={0.84} />
          </mesh>

          <group position={[-3.32, floorHeight, 3.58]}>
            <mesh position={[0, -0.06, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.36, 0.16, 1.15]} />
              <meshStandardMaterial color="#dde1e5" roughness={0.84} />
            </mesh>
            <mesh position={[0, 0.14, 0.52]} castShadow>
              <boxGeometry args={[2.36, 0.26, 0.12]} />
              <meshStandardMaterial color="#e5e8eb" roughness={0.85} />
            </mesh>
            <mesh position={[-1.12, 0.14, 0]} castShadow>
              <boxGeometry args={[0.12, 0.26, 1.15]} />
              <meshStandardMaterial color="#e5e8eb" roughness={0.85} />
            </mesh>
            {[0.44, 0.68, 0.92].map((ry, i) => (
              <React.Fragment key={i}>
                <mesh position={[0, ry, 0.52]} castShadow>
                  <boxGeometry args={[2.32, 0.028, 0.028]} />
                  <meshStandardMaterial color="#6d747d" metalness={0.45} roughness={0.42} />
                </mesh>
                <mesh position={[-1.12, ry, 0]} castShadow>
                  <boxGeometry args={[0.028, 0.028, 1.12]} />
                  <meshStandardMaterial color="#6d747d" metalness={0.45} roughness={0.42} />
                </mesh>
              </React.Fragment>
            ))}
            <mesh position={[-1.08, -floorHeight / 2, 0.48]} castShadow>
              <boxGeometry args={[0.16, floorHeight, 0.16]} />
              <meshStandardMaterial color="#dce0e4" roughness={0.85} />
            </mesh>
          </group>

          <group position={[0.98, floorHeight + 1.52, 3.06]}>
            {[-0.44, -0.22, 0.0, 0.22, 0.44].map((ly, i) => (
              <mesh key={i} position={[0, ly, 0]} castShadow>
                <boxGeometry args={[1.6, 0.058, 0.06]} />
                <meshStandardMaterial color="#e6e9ec" roughness={0.78} />
              </mesh>
            ))}
          </group>

          <group position={[CANOPY_CENTER_X, CANOPY_BASE_Y, CANOPY_CENTER_Z]}>
            {Array.from({ length: ARCH_SEGMENTS }).map((_, idx) => {
              const t0 = idx / ARCH_SEGMENTS;
              const t1 = (idx + 1) / ARCH_SEGMENTS;
              const x0 = -CANOPY_WIDTH / 2 + t0 * CANOPY_WIDTH;
              const x1 = -CANOPY_WIDTH / 2 + t1 * CANOPY_WIDTH;
              const y0 = CANOPY_ARCH_RISE * (1 - (2 * t0 - 1) ** 2);
              const y1 = CANOPY_ARCH_RISE * (1 - (2 * t1 - 1) ** 2);
              const segLen = Math.hypot(x1 - x0, y1 - y0) + 0.015;
              const angle = Math.atan2(y1 - y0, x1 - x0);
              return (
                <group key={idx} position={[(x0 + x1) / 2, (y0 + y1) / 2, 0]} rotation={[0, 0, angle]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[segLen, 0.03, CANOPY_DEPTH]} />
                    <meshStandardMaterial
                      color="#6b4534"
                      transparent
                      opacity={0.74}
                      roughness={0.22}
                      metalness={0.18}
                    />
                  </mesh>
                  {[-CANOPY_DEPTH / 2 + 0.06, 0, CANOPY_DEPTH / 2 - 0.06].map((rz, rIdx) => (
                    <mesh key={rIdx} position={[0, -0.028, rz]}>
                      <boxGeometry args={[segLen, 0.045, 0.045]} />
                      <meshStandardMaterial color="#3c424a" metalness={0.5} roughness={0.42} />
                    </mesh>
                  ))}
                </group>
              );
            })}

            {[-0.36, 0, 0.36].map((frac, pIdx) => (
              <mesh
                key={pIdx}
                position={[frac * CANOPY_WIDTH, CANOPY_ARCH_RISE * (1 - (frac * 2) ** 2) - 0.03, 0]}
              >
                <boxGeometry args={[0.04, 0.04, CANOPY_DEPTH]} />
                <meshStandardMaterial color="#3a4048" metalness={0.5} roughness={0.42} />
              </mesh>
            ))}

            {(
              [
                [-CANOPY_WIDTH / 2 + 0.08, -CANOPY_BASE_Y / 2, CANOPY_DEPTH / 2 - 0.12],
                [CANOPY_WIDTH / 2 - 0.08, -CANOPY_BASE_Y / 2, CANOPY_DEPTH / 2 - 0.12],
                [-CANOPY_WIDTH / 2 + 0.08, -CANOPY_BASE_Y / 2, -CANOPY_DEPTH / 2 + 0.12],
              ] as const
            ).map(([sx, sy, sz], i) => (
              <mesh key={i} position={[sx, sy, sz]} castShadow>
                <boxGeometry args={[0.075, CANOPY_BASE_Y, 0.075]} />
                <meshStandardMaterial color="#3c424a" metalness={0.5} roughness={0.45} />
              </mesh>
            ))}
          </group>
        </group>
      )}
    </group>
  );
}

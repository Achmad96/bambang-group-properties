"use client";

import React from "react";

interface MezzanineCompoundExteriorProps {
  lotWidth: number;
  lotDepth: number;
  lightingMode: "day" | "evening";
  showCanopy: boolean;
}

function WhiteFoldingGate({ x, barCount = 16 }: { x: number; barCount?: number }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 1.82, 0]} castShadow>
        <boxGeometry args={[2.8, 0.055, 0.055]} />
        <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.12, 0]} castShadow>
        <boxGeometry args={[2.8, 0.055, 0.055]} />
        <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.97, 0]}>
        <boxGeometry args={[2.8, 0.035, 0.035]} />
        <meshStandardMaterial color="#f5f5f3" roughness={0.42} metalness={0.2} />
      </mesh>
      {Array.from({ length: barCount }).map((_, idx) => {
        const bx = -1.38 + (idx / (barCount - 1)) * 2.76;
        const isPost = idx === 0 || idx === barCount - 1 || idx === Math.floor(barCount / 2);
        return (
          <mesh key={idx} position={[bx, 0.97, 0]} castShadow>
            <boxGeometry args={[isPost ? 0.05 : 0.026, 1.74, isPost ? 0.05 : 0.026]} />
            <meshStandardMaterial color="#f6f6f4" roughness={0.4} metalness={0.2} />
          </mesh>
        );
      })}
    </group>
  );
}

function SidePerimeterWall({ x, upperColor }: { x: number; upperColor: string }) {
  return (
    <group position={[x, 0, 4.35]}>
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 1.44, 6.4]} />
        <meshStandardMaterial color="#555a61" roughness={0.88} />
      </mesh>
      <mesh position={[0, 2.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 1.62, 6.4]} />
        <meshStandardMaterial color={upperColor} roughness={0.89} />
      </mesh>
    </group>
  );
}

export function MezzanineCompoundExterior({
  lotWidth,
  lotDepth,
  lightingMode,
  showCanopy,
}: MezzanineCompoundExteriorProps) {
  return (
    <group>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[lotWidth, 0.08, lotDepth]} />
        <meshStandardMaterial color={lightingMode === "day" ? "#d4d2cb" : "#3a3f48"} roughness={0.86} />
      </mesh>
      <mesh position={[0, -0.01, 8.35]} receiveShadow>
        <boxGeometry args={[lotWidth + 1.2, 0.07, 1.8]} />
        <meshStandardMaterial color={lightingMode === "day" ? "#bdb9af" : "#2f343d"} roughness={0.92} />
      </mesh>

      {[3.1, 4.3, 5.5, 6.7].map((gz, i) => (
        <mesh key={i} position={[0, 0.022, gz]}>
          <boxGeometry args={[8.1, 0.004, 0.025]} />
          <meshStandardMaterial color="#9e9b93" roughness={0.9} />
        </mesh>
      ))}

      {[-2.62, 2.62].map((tx, idx) => (
        <mesh key={idx} position={[tx, 0.026, 5.05]} receiveShadow>
          <boxGeometry args={[0.64, 0.015, 4.35]} />
          <meshStandardMaterial color={lightingMode === "day" ? "#2f8c43" : "#1f592c"} roughness={0.92} />
        </mesh>
      ))}

      <group position={[0, 0, 4.45]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.3, 0.24, 2.35]} />
          <meshStandardMaterial color="#c6c2b8" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[1.12, 0.05, 2.16]} />
          <meshStandardMaterial color="#4a3b2e" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.88, -0.45]} castShadow>
          <dodecahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial color="#4c7f3b" roughness={0.86} />
        </mesh>
        <mesh position={[0.35, 1.25, -0.35]} castShadow>
          <dodecahedronGeometry args={[0.45, 0]} />
          <meshStandardMaterial color="#5c9347" roughness={0.86} />
        </mesh>
        <mesh position={[-0.3, 1.15, -0.6]} castShadow>
          <dodecahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial color="#3f6f31" roughness={0.86} />
        </mesh>
        <mesh position={[0, 0.65, 0.55]} castShadow>
          <dodecahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#679b42" roughness={0.85} />
        </mesh>
      </group>

      {[-1.15, 1.15].map((bx, i) => (
        <mesh key={i} position={[bx, 0.26, 2.38]} castShadow receiveShadow>
          <boxGeometry args={[1.45, 0.44, 0.34]} />
          <meshStandardMaterial color="#eae8e1" roughness={0.82} />
        </mesh>
      ))}

      <group position={[-3.82, 0, 4.1]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.24, 3.6]} />
          <meshStandardMaterial color="#c9c5bc" roughness={0.88} />
        </mesh>
        {[-1.1, -0.2, 0.85].map((pz, i) => (
          <mesh key={i} position={[0.02, 0.65 + (i === 0 ? 0.28 : 0), pz]} castShadow>
            <dodecahedronGeometry args={[i === 0 ? 0.42 : 0.3, 0]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#3f7337" : "#568a44"} roughness={0.86} />
          </mesh>
        ))}
      </group>

      <group position={[3.82, 0, 3.55]}>
        <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.52, 0.24, 2.7]} />
          <meshStandardMaterial color="#c9c5bc" roughness={0.88} />
        </mesh>
        {[-0.85, 0.2, 0.95].map((pz, i) => (
          <mesh key={i} position={[-0.02, 0.62 + (i === 0 ? 0.25 : 0), pz]} castShadow>
            <dodecahedronGeometry args={[i === 0 ? 0.4 : 0.28, 0]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#4d823b" : "#3a6933"} roughness={0.86} />
          </mesh>
        ))}
      </group>

      <SidePerimeterWall x={-4.22} upperColor="#e6e5df" />
      <SidePerimeterWall x={4.22} upperColor="#d9b4ac" />

      <mesh position={[0, 1.15, -7.85]} castShadow receiveShadow>
        <boxGeometry args={[8.64, 2.3, 0.18]} />
        <meshStandardMaterial color="#dedcd5" roughness={0.9} />
      </mesh>

      <group position={[0, 0, 7.5]}>
        <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.06, 2.04, 0.24]} />
          <meshStandardMaterial color="#9c3f2e" roughness={0.88} />
        </mesh>
        {[0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75].map((by, i) => (
          <mesh key={i} position={[0, by, 0]}>
            <boxGeometry args={[2.08, 0.015, 0.25]} />
            <meshStandardMaterial color="#6e3328" roughness={0.92} />
          </mesh>
        ))}
        {[-1.16, 1.16].map((px, i) => (
          <mesh key={i} position={[px, 1.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.28, 2.16, 0.3]} />
            <meshStandardMaterial color="#a9a59c" roughness={0.9} />
          </mesh>
        ))}
        <mesh position={[0, 2.12, 0]} castShadow>
          <boxGeometry args={[2.62, 0.14, 0.32]} />
          <meshStandardMaterial color="#a4a097" roughness={0.9} />
        </mesh>

        <WhiteFoldingGate x={-2.71} />
        <WhiteFoldingGate x={2.71} />
      </group>

      <mesh position={[0, 2.38, 1.28]} castShadow>
        <boxGeometry args={[8.12, 0.12, 0.08]} />
        <meshStandardMaterial color="#1f2329" roughness={0.48} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.5, 1.28]} castShadow>
        <boxGeometry args={[0.12, 2.8, 0.1]} />
        <meshStandardMaterial color="#1f2329" roughness={0.48} metalness={0.35} />
      </mesh>

      {showCanopy && (
        <group>
          <group position={[0, 2.74, 2.08]} rotation={[0.09, 0, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[8.28, 0.07, 1.85]} />
              <meshStandardMaterial color="#252930" roughness={0.5} metalness={0.38} />
            </mesh>
            <mesh position={[0, -0.02, 0.92]} castShadow>
              <boxGeometry args={[8.32, 0.12, 0.06]} />
              <meshStandardMaterial color="#1b1f25" roughness={0.45} metalness={0.4} />
            </mesh>
          </group>
          {[-4.02, 0, 4.02].map((cx, i) => (
            <mesh key={i} position={[cx, 1.34, 2.86]} castShadow>
              <boxGeometry args={[0.09, 2.68, 0.09]} />
              <meshStandardMaterial color="#1f2329" roughness={0.45} metalness={0.45} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

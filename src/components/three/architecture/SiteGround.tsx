"use client";

import React from "react";
import type { BuildingSpec } from "@/types/property";
import { KostAchmadRaihanExterior } from "./KostAchmadRaihanExterior";
import { MezzanineCompoundExterior } from "./MezzanineCompoundExterior";

interface SiteGroundProps {
  building: BuildingSpec;
  lightingMode: "day" | "evening";
  showUpperExterior: boolean;
}

export const SiteGround = React.memo(function SiteGround({
  building,
  lightingMode,
  showUpperExterior,
}: SiteGroundProps) {
  const { exteriorElements, lotWidth, lotDepth, floorHeight } = building;
  const isKostCompound = Boolean(
    exteriorElements.kostAchmadRaihanCompound ||
      exteriorElements.kostAcCompound ||
      exteriorElements.kostNonAcCompound
  );

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color={lightingMode === "day" ? "#e8e3d9" : "#1d222b"} roughness={0.95} />
      </mesh>

      {exteriorElements.mezzanineCompound ? (
        <MezzanineCompoundExterior
          lotWidth={lotWidth}
          lotDepth={lotDepth}
          lightingMode={lightingMode}
          showCanopy={showUpperExterior}
        />
      ) : isKostCompound ? (
        <KostAchmadRaihanExterior
          lotWidth={lotWidth}
          lotDepth={lotDepth}
          floorHeight={floorHeight}
          lightingMode={lightingMode}
          showUpperFacade={showUpperExterior}
        />
      ) : (
        <>
          <mesh position={[0, -0.02, 0]} receiveShadow>
            <boxGeometry args={[lotWidth, 0.08, lotDepth]} />
            <meshStandardMaterial color={lightingMode === "day" ? "#7ea06b" : "#3a4f38"} roughness={0.92} />
          </mesh>
          <mesh position={[0, 0.05, -lotDepth / 2]} receiveShadow castShadow>
            <boxGeometry args={[lotWidth, 0.25, 0.22]} />
            <meshStandardMaterial color="#d8d1c5" roughness={0.85} />
          </mesh>
          {[-lotWidth / 2, lotWidth / 2].map((cx, i) => (
            <mesh key={i} position={[cx, 0.05, 0]} receiveShadow castShadow>
              <boxGeometry args={[0.22, 0.25, lotDepth]} />
              <meshStandardMaterial color="#d8d1c5" roughness={0.85} />
            </mesh>
          ))}
        </>
      )}

      {exteriorElements.paths?.map((p, idx) => (
        <mesh key={idx} position={[p.x, 0.03, p.z]} receiveShadow>
          <boxGeometry args={[p.width, 0.04, p.depth]} />
          <meshStandardMaterial color="#cfc7ba" roughness={0.85} />
        </mesh>
      ))}

      {exteriorElements.carportPos && (
        <CarportCanopy carport={exteriorElements.carportPos} />
      )}

      {exteriorElements.trees?.map((tree, idx) => {
        const s = tree.scale ?? 1;
        return (
          <group key={idx} position={[tree.x, 0, tree.z]} scale={[s, s, s]}>
            <mesh position={[0, 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.16, 1.8, 8]} />
              <meshStandardMaterial color="#6e4f3a" roughness={0.9} />
            </mesh>
            <mesh position={[0, 2.15, 0]} castShadow>
              <dodecahedronGeometry args={[0.92, 0]} />
              <meshStandardMaterial color="#4a7c52" roughness={0.85} />
            </mesh>
            <mesh position={[0.45, 2.5, 0.2]} castShadow>
              <dodecahedronGeometry args={[0.58, 0]} />
              <meshStandardMaterial color="#5c9163" roughness={0.85} />
            </mesh>
            <mesh position={[-0.4, 2.4, -0.25]} castShadow>
              <dodecahedronGeometry args={[0.54, 0]} />
              <meshStandardMaterial color="#3c6943" roughness={0.85} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
});

function CarportCanopy({
  carport,
}: {
  carport: { x: number; z: number; width: number; depth: number };
}) {
  const hx = carport.width / 2 - 0.14;
  const hz = carport.depth / 2 - 0.14;
  const posts: [number, number][] = [
    [-hx, hz],
    [hx, hz],
    [-hx, -hz],
    [hx, -hz],
  ];

  return (
    <group position={[carport.x, 0, carport.z]}>
      <mesh position={[0, 0.03, 0]} receiveShadow>
        <boxGeometry args={[carport.width, 0.05, carport.depth]} />
        <meshStandardMaterial color="#b7b1a7" roughness={0.82} />
      </mesh>
      <mesh position={[0, 2.55, 0]} castShadow>
        <boxGeometry args={[carport.width, 0.09, carport.depth]} />
        <meshStandardMaterial color="#3c4149" roughness={0.6} />
      </mesh>
      {posts.map(([cx, cz], i) => (
        <mesh key={i} position={[cx, 1.28, cz]} castShadow>
          <boxGeometry args={[0.1, 2.52, 0.1]} />
          <meshStandardMaterial color="#2b3038" metalness={0.4} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

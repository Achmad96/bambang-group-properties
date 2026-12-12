"use client";

import React from "react";
import { CornerPosts, type FurnitureComponent } from "./primitives";

const DeskSet: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.18, 0.05, 0.58]} />
      <meshStandardMaterial color={color ?? "#b07c52"} roughness={0.55} />
    </mesh>
    <CornerPosts hx={0.53} hz={0.23} y={0.36} height={0.72} size={0.05} color="#2f333a" metalness={0.3} />
    <mesh position={[-0.1, 0.78, -0.04]} castShadow>
      <boxGeometry args={[0.34, 0.02, 0.23]} />
      <meshStandardMaterial color="#373c44" metalness={0.5} roughness={0.3} />
    </mesh>
    <mesh position={[-0.1, 0.89, -0.15]} rotation={[-0.2, 0, 0]} castShadow>
      <boxGeometry args={[0.34, 0.22, 0.015]} />
      <meshStandardMaterial color="#272b31" metalness={0.5} roughness={0.3} />
    </mesh>
    <mesh position={[0.42, 0.8, -0.14]}>
      <cylinderGeometry args={[0.06, 0.07, 0.04, 12]} />
      <meshStandardMaterial color="#2e3138" />
    </mesh>
    <mesh position={[0.42, 0.96, -0.14]}>
      <cylinderGeometry args={[0.012, 0.012, 0.3, 8]} />
      <meshStandardMaterial color="#2e3138" />
    </mesh>
    <mesh position={[0.39, 1.09, -0.1]}>
      <coneGeometry args={[0.08, 0.1, 12]} />
      <meshStandardMaterial color="#d49b63" emissive="#ffd9a0" emissiveIntensity={0.35} />
    </mesh>
    <group position={[0, 0, 0.45]}>
      <mesh position={[0, 0.44, 0]} castShadow>
        <boxGeometry args={[0.44, 0.06, 0.44]} />
        <meshStandardMaterial color="#4f5661" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.68, 0.19]} castShadow>
        <boxGeometry args={[0.42, 0.44, 0.05]} />
        <meshStandardMaterial color="#4f5661" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.42, 8]} />
        <meshStandardMaterial color="#272b30" />
      </mesh>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.24, 0.24, 0.04, 10]} />
        <meshStandardMaterial color="#272b30" />
      </mesh>
    </group>
  </group>
);

const StudyDeskCompact: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.76, 0.035, 0.48]} />
      <meshStandardMaterial color="#f3f3f0" roughness={0.45} />
    </mesh>
    <mesh position={[0, 0.64, -0.02]} castShadow>
      <boxGeometry args={[0.66, 0.14, 0.36]} />
      <meshStandardMaterial color="#6e747c" roughness={0.55} />
    </mesh>
    <CornerPosts
      hx={0.33}
      hz={0.2}
      y={0.36}
      height={0.72}
      shape="cylinder"
      radiusTop={0.014}
      color="#8d949c"
      metalness={0.4}
      roughness={0.4}
    />
  </group>
);

const DeskBatikSwivel: FurnitureComponent = () => (
  <group>
    <CornerPosts hx={0.44} hz={0.22} y={0.36} height={0.72} size={0.05} color="#e8e8e4" />
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.96, 0.045, 0.52]} />
      <meshStandardMaterial color="#9a444d" roughness={0.88} />
    </mesh>
    <mesh position={[0, 0.766, 0]}>
      <boxGeometry args={[0.76, 0.008, 0.34]} />
      <meshStandardMaterial color="#d9c69e" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.63, 0.255]}>
      <boxGeometry args={[0.96, 0.2, 0.018]} />
      <meshStandardMaterial color="#8c3b44" roughness={0.9} />
    </mesh>
    {[-0.475, 0.475].map((sx, i) => (
      <mesh key={i} position={[sx, 0.63, 0]}>
        <boxGeometry args={[0.018, 0.2, 0.52]} />
        <meshStandardMaterial color="#8c3b44" roughness={0.9} />
      </mesh>
    ))}
    <group position={[0.06, 0, 0.42]}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.21, 0.21, 0.055, 16]} />
        <meshStandardMaterial color="#23262c" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.68, 0.19]} castShadow>
        <boxGeometry args={[0.38, 0.34, 0.045]} />
        <meshStandardMaterial color="#23262c" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.026, 0.026, 0.4, 8]} />
        <meshStandardMaterial color="#1a1d22" metalness={0.4} />
      </mesh>
      {[0, 1.256, 2.513, 3.77, 5.026].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.sin(ang) * 0.14, 0.05, Math.cos(ang) * 0.14]}
          rotation={[0, ang, 0]}
        >
          <boxGeometry args={[0.032, 0.032, 0.28]} />
          <meshStandardMaterial color="#1a1d22" roughness={0.5} />
        </mesh>
      ))}
    </group>
    <group position={[-0.08, 1.56, -0.25]}>
      <mesh>
        <boxGeometry args={[0.48, 0.045, 0.022]} />
        <meshStandardMaterial color="#ecece8" roughness={0.5} />
      </mesh>
      {[-0.18, -0.09, 0, 0.09, 0.18].map((px, i) => (
        <mesh key={i} position={[px, -0.025, 0.028]}>
          <boxGeometry args={[0.018, 0.04, 0.035]} />
          <meshStandardMaterial color="#cfd5dc" metalness={0.5} />
        </mesh>
      ))}
      <mesh position={[-0.18, -0.14, 0.032]}>
        <boxGeometry args={[0.34, 0.012, 0.012]} />
        <meshStandardMaterial color="#9aa3ad" metalness={0.6} />
      </mesh>
    </group>
  </group>
);

const FoldingTableBatik: FurnitureComponent = ({ color }) => {
  const cloth = color ?? "#263d36";
  return (
    <group>
      <CornerPosts
        hx={0.34}
        hz={0.22}
        y={0.34}
        height={0.68}
        shape="cylinder"
        radiusTop={0.012}
        color="#8a9199"
        metalness={0.5}
        roughness={0.35}
      />
      <mesh position={[0, 0.69, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.05, 0.54]} />
        <meshStandardMaterial color={cloth} roughness={0.88} />
      </mesh>
      {[0.26, -0.26].map((sz, i) => (
        <mesh key={i} position={[0, 0.58, sz]}>
          <boxGeometry args={[0.8, 0.2, 0.02]} />
          <meshStandardMaterial color={cloth} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
};

const TableTealOrange: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.32, -0.21]} castShadow receiveShadow>
      <boxGeometry args={[0.84, 0.64, 0.04]} />
      <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
    </mesh>
    {[-0.4, 0.4].map((sx, i) => (
      <mesh key={i} position={[sx, 0.32, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.05, 0.64, 0.46]} />
        <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
      </mesh>
    ))}
    <mesh position={[0, 0.32, 0]} castShadow>
      <boxGeometry args={[0.04, 0.62, 0.42]} />
      <meshStandardMaterial color="#367270" roughness={0.78} />
    </mesh>
    <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.88, 0.045, 0.48]} />
      <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
    </mesh>
    <mesh position={[0, 0.65, 0]} castShadow>
      <boxGeometry args={[0.9, 0.018, 0.5]} />
      <meshStandardMaterial color="#dc5430" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.57, 0.252]}>
      <boxGeometry args={[0.9, 0.16, 0.014]} />
      <meshStandardMaterial color="#d44d2a" roughness={0.9} />
    </mesh>
    <mesh position={[0.16, 0.69, -0.02]} castShadow>
      <boxGeometry args={[0.28, 0.065, 0.22]} />
      <meshStandardMaterial color="#bfa12c" roughness={0.9} />
    </mesh>
  </group>
);

const MetalShelfRack: FurnitureComponent = () => (
  <group>
    <CornerPosts
      hx={0.46}
      hz={0.2}
      y={0.84}
      height={1.68}
      size={0.032}
      color="#969ea8"
      metalness={0.55}
      roughness={0.4}
    />
    {[0.12, 0.62, 1.12, 1.62].map((sy, i) => (
      <mesh key={i} position={[0, sy, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.94, 0.028, 0.42]} />
        <meshStandardMaterial color="#b09c82" roughness={0.75} />
      </mesh>
    ))}
    <mesh position={[0.2, 0.71, 0]} castShadow>
      <boxGeometry args={[0.32, 0.14, 0.26]} />
      <meshStandardMaterial color="#d96b38" roughness={0.65} />
    </mesh>
    <mesh position={[-0.22, 0.23, 0]} castShadow>
      <boxGeometry args={[0.28, 0.2, 0.24]} />
      <meshStandardMaterial color="#1f6f58" roughness={0.7} />
    </mesh>
  </group>
);

const WallShelf: FurnitureComponent = () => (
  <group position={[0, 1.62, 0]}>
    <mesh position={[0, 0, 0.12]} castShadow>
      <boxGeometry args={[1.18, 0.032, 0.24]} />
      <meshStandardMaterial color="#f2f1ed" roughness={0.55} />
    </mesh>
    {[-0.42, 0.42].map((bx, i) => (
      <mesh key={i} position={[bx, -0.09, 0.08]}>
        <boxGeometry args={[0.02, 0.18, 0.16]} />
        <meshStandardMaterial color="#d0d4da" metalness={0.3} />
      </mesh>
    ))}
  </group>
);

export const STUDY_FURNITURE = {
  desk_set: DeskSet,
  study_desk_compact: StudyDeskCompact,
  desk_batik_swivel: DeskBatikSwivel,
  folding_table_batik: FoldingTableBatik,
  table_teal_orange: TableTealOrange,
  metal_shelf_rack: MetalShelfRack,
  wall_shelf: WallShelf,
};

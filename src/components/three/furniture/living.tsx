"use client";

import React from "react";
import { CornerPosts, type FurnitureComponent } from "./primitives";

const Sofa: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.1, 0.34, 0.88]} />
      <meshStandardMaterial color={color ?? "#d7cbb8"} roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.56, -0.34]} castShadow receiveShadow>
      <boxGeometry args={[2.1, 0.5, 0.22]} />
      <meshStandardMaterial color={color ?? "#cfc1ac"} roughness={0.9} />
    </mesh>
    {[-0.96, 0.96].map((ax, i) => (
      <mesh key={i} position={[ax, 0.44, 0]} castShadow>
        <boxGeometry args={[0.18, 0.36, 0.88]} />
        <meshStandardMaterial color="#c9baa4" roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[-0.68, 0.52, -0.14]} rotation={[0.1, 0.25, 0.1]} castShadow>
      <boxGeometry args={[0.34, 0.32, 0.12]} />
      <meshStandardMaterial color="#b8643b" roughness={0.9} />
    </mesh>
    <mesh position={[0.68, 0.52, -0.14]} rotation={[0.1, -0.2, -0.08]} castShadow>
      <boxGeometry args={[0.34, 0.32, 0.12]} />
      <meshStandardMaterial color="#3f6e5c" roughness={0.9} />
    </mesh>
  </group>
);

const SofaFuton: FurnitureComponent = ({ color }) => (
  <group>
    <CornerPosts
      hx={0.68}
      hz={0.3}
      y={0.09}
      height={0.18}
      shape="cylinder"
      radiusTop={0.028}
      radiusBottom={0.022}
      color="#25282e"
      roughness={0.5}
    />
    <mesh position={[0, 0.26, 0.04]} castShadow receiveShadow>
      <boxGeometry args={[1.55, 0.2, 0.74]} />
      <meshStandardMaterial color={color ?? "#6f4e3c"} roughness={0.88} />
    </mesh>
    <mesh position={[0, 0.54, -0.26]} rotation={[-0.22, 0, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.55, 0.48, 0.16]} />
      <meshStandardMaterial color={color ?? "#684837"} roughness={0.88} />
    </mesh>
    <mesh position={[-0.22, 0.46, -0.08]} rotation={[0.15, 0.12, 0.05]} castShadow>
      <boxGeometry args={[0.36, 0.32, 0.11]} />
      <meshStandardMaterial color="#e6dfd2" roughness={0.9} />
    </mesh>
  </group>
);

const Armchair: FurnitureComponent = ({ color }) => {
  const fabric = color ?? "#8a6d56";
  return (
    <group>
      <CornerPosts
        hx={0.34}
        hz={0.32}
        y={0.12}
        height={0.24}
        shape="cylinder"
        radiusTop={0.026}
        radiusBottom={0.018}
        color="#593c26"
        roughness={0.65}
      />
      <mesh position={[0, 0.32, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.22, 0.74]} />
        <meshStandardMaterial color={fabric} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.64, -0.28]} rotation={[-0.12, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.5, 0.18]} />
        <meshStandardMaterial color={fabric} roughness={0.9} />
      </mesh>
      {[-0.35, 0.35].map((ax, i) => (
        <mesh key={i} position={[ax, 0.49, 0.02]} castShadow>
          <boxGeometry args={[0.12, 0.24, 0.72]} />
          <meshStandardMaterial color={fabric} roughness={0.9} />
        </mesh>
      ))}
      <mesh position={[0, 0.52, -0.14]} rotation={[0.14, 0.08, 0]} castShadow>
        <boxGeometry args={[0.36, 0.28, 0.1]} />
        <meshStandardMaterial color="#eae2d2" roughness={0.92} />
      </mesh>
    </group>
  );
};

const CoffeeTable: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.95, 0.06, 0.56]} />
      <meshStandardMaterial color={color ?? "#9e6d47"} roughness={0.55} />
    </mesh>
    <CornerPosts hx={0.4} hz={0.22} y={0.18} height={0.36} size={0.05} color="#33373e" />
  </group>
);

const TvConsole: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.44, 0.42]} />
      <meshStandardMaterial color={color ?? "#8d5e3c"} roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.96, -0.06]} castShadow>
      <boxGeometry args={[1.28, 0.74, 0.04]} />
      <meshStandardMaterial color="#181b20" metalness={0.35} roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.54, -0.06]}>
      <boxGeometry args={[0.22, 0.14, 0.08]} />
      <meshStandardMaterial color="#2c3037" />
    </mesh>
  </group>
);

const Bookshelf: FurnitureComponent = ({ color }) => {
  const wood = color ?? "#8c5f3d";
  const bookRows: [number, number, number, [number, number, number], string][] = [
    [-0.2, 0.62, 0.01, [0.26, 0.24, 0.2], "#3b5e4c"],
    [0.16, 0.6, 0.02, [0.24, 0.2, 0.19], "#b45a3a"],
    [-0.1, 1.04, 0.01, [0.34, 0.24, 0.2], "#d4c6af"],
    [0.22, 1.02, 0.02, [0.18, 0.2, 0.18], "#2f4259"],
    [-0.14, 1.46, 0.01, [0.28, 0.24, 0.2], "#8f3d33"],
  ];

  return (
    <group>
      {[-0.43, 0.43].map((sx, i) => (
        <mesh key={i} position={[sx, 0.92, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.04, 1.84, 0.34]} />
          <meshStandardMaterial color={wood} roughness={0.62} />
        </mesh>
      ))}
      <mesh position={[0, 0.92, -0.155]} receiveShadow>
        <boxGeometry args={[0.88, 1.82, 0.02]} />
        <meshStandardMaterial color="#724c30" roughness={0.7} />
      </mesh>
      {[0.08, 0.48, 0.9, 1.32, 1.82].map((sy, idx) => (
        <mesh key={idx} position={[0, sy, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.84, 0.035, 0.32]} />
          <meshStandardMaterial color={wood} roughness={0.58} />
        </mesh>
      ))}
      {bookRows.map(([x, y, z, args, col], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <boxGeometry args={args} />
          <meshStandardMaterial color={col} roughness={0.85} />
        </mesh>
      ))}
    </group>
  );
};

const WovenTable: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.84, 0.08, 0.52]} />
      <meshStandardMaterial color="#3c2f2a" roughness={0.8} />
    </mesh>
    <mesh position={[0, 0.585, 0]} castShadow>
      <boxGeometry args={[0.82, 0.02, 0.5]} />
      <meshStandardMaterial color="#ece8df" roughness={0.92} />
    </mesh>
    <CornerPosts hx={0.37} hz={0.22} y={0.26} height={0.52} size={0.05} color="#352924" roughness={0.8} />
    <mesh position={[0.16, 0.68, -0.04]}>
      <cylinderGeometry args={[0.055, 0.055, 0.16, 12]} />
      <meshStandardMaterial color="#cbd5e1" transparent opacity={0.65} roughness={0.15} />
    </mesh>
    <mesh position={[0.16, 0.77, -0.04]}>
      <cylinderGeometry args={[0.05, 0.05, 0.03, 12]} />
      <meshStandardMaterial color="#1f6e52" roughness={0.4} />
    </mesh>
  </group>
);

const BistroSetBlack: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.62, 0.06, 0.44]} />
      <meshStandardMaterial color="#2d3035" roughness={0.78} />
    </mesh>
    <CornerPosts hx={0.27} hz={0.18} y={0.23} height={0.46} size={0.045} color="#26292e" roughness={0.75} />
    <mesh position={[0.04, 0.53, 0]}>
      <boxGeometry args={[0.16, 0.08, 0.1]} />
      <meshStandardMaterial color="#93c5fd" roughness={0.6} />
    </mesh>
    {[-0.58, 0.58].map((cx, idx) => (
      <group key={idx} position={[cx, 0, 0.02]}>
        <mesh position={[0, 0.44, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.03, 14]} />
          <meshStandardMaterial color="#1f2228" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.78, -0.16]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.025, 14]} />
          <meshStandardMaterial color="#1f2228" roughness={0.5} />
        </mesh>
        {[-0.12, 0.12].map((px, j) => (
          <React.Fragment key={j}>
            <mesh position={[px, 0.42, -0.14]} castShadow>
              <cylinderGeometry args={[0.012, 0.012, 0.82, 8]} />
              <meshStandardMaterial color="#22252b" metalness={0.4} />
            </mesh>
            <mesh position={[px, 0.22, 0.12]} castShadow>
              <cylinderGeometry args={[0.012, 0.012, 0.44, 8]} />
              <meshStandardMaterial color="#22252b" metalness={0.4} />
            </mesh>
          </React.Fragment>
        ))}
      </group>
    ))}
  </group>
);

const PatioSet: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.64, 0]} castShadow>
      <cylinderGeometry args={[0.36, 0.36, 0.04, 16]} />
      <meshStandardMaterial color="#9b6a44" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.32, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 0.64, 10]} />
      <meshStandardMaterial color="#30343b" />
    </mesh>
    {[-0.6, 0.6].map((cx, i) => (
      <group key={i} position={[cx, 0, 0]} rotation={[0, cx < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
        <mesh position={[0, 0.42, 0]} castShadow>
          <boxGeometry args={[0.42, 0.06, 0.42]} />
          <meshStandardMaterial color="#8f5d3c" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.66, -0.18]} castShadow>
          <boxGeometry args={[0.42, 0.42, 0.05]} />
          <meshStandardMaterial color="#8f5d3c" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.21, 0]}>
          <boxGeometry args={[0.38, 0.42, 0.04]} />
          <meshStandardMaterial color="#32363d" />
        </mesh>
      </group>
    ))}
  </group>
);

const Rug: FurnitureComponent = ({ color }) => (
  <mesh position={[0, 0.012, 0]} receiveShadow>
    <boxGeometry args={[1.65, 0.015, 2.15]} />
    <meshStandardMaterial color={color ?? "#e2d7c5"} roughness={0.95} />
  </mesh>
);

const FloorLamp: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.17, 0.18, 0.04, 18]} />
      <meshStandardMaterial color="#2c2f36" metalness={0.45} roughness={0.4} />
    </mesh>
    <mesh position={[0, 0.78, 0]} castShadow>
      <cylinderGeometry args={[0.015, 0.018, 1.52, 10]} />
      <meshStandardMaterial color="#383c44" metalness={0.5} roughness={0.35} />
    </mesh>
    <mesh position={[0, 1.56, 0]} castShadow>
      <cylinderGeometry args={[0.16, 0.22, 0.28, 18]} />
      <meshStandardMaterial
        color={color ?? "#f2e7d3"}
        emissive="#ffe2b0"
        emissiveIntensity={0.45}
        roughness={0.85}
      />
    </mesh>
  </group>
);

export const LIVING_FURNITURE = {
  sofa: Sofa,
  sofa_futon: SofaFuton,
  armchair: Armchair,
  coffee_table: CoffeeTable,
  tv_console: TvConsole,
  bookshelf: Bookshelf,
  woven_table: WovenTable,
  bistro_set_black: BistroSetBlack,
  patio_set: PatioSet,
  rug: Rug,
  floor_lamp: FloorLamp,
};

"use client";

import React from "react";
import {
  CornerPosts,
  DiningChair,
  LpgCylinder,
  TableclothSkirt,
  type FurnitureComponent,
} from "./primitives";

const DiningSet: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.38, 0.06, 0.84]} />
      <meshStandardMaterial color={color ?? "#a67249"} roughness={0.55} />
    </mesh>
    <CornerPosts hx={0.6} hz={0.34} y={0.37} height={0.74} size={0.06} color="#7d5232" />
    {(
      [
        [-0.36, -0.56, 0],
        [0.36, -0.56, 0],
        [-0.36, 0.56, Math.PI],
        [0.36, 0.56, Math.PI],
      ] as const
    ).map(([cx, cz, cr], idx) => (
      <DiningChair
        key={idx}
        position={[cx, 0, cz]}
        rotationY={cr}
        seatColor="#e0d6c6"
        backColor="#8d5e3c"
        legColor="#7a4e2e"
        seatSize={0.4}
        backY={0.68}
        backHeight={0.46}
        legSize={0.035}
        legOffset={0.16}
      />
    ))}
  </group>
);

const DiningNonAcFloral: FurnitureComponent = () => (
  <group>
    <CornerPosts hx={0.4} hz={0.68} y={0.37} height={0.74} size={0.065} color="#2a1b14" />
    <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.92, 0.045, 1.52]} />
      <meshStandardMaterial color="#cbbe9f" roughness={0.88} />
    </mesh>
    <TableclothSkirt width={0.91} depth={1.51} y={0.64} drop={0.22} color="#c2b494" thickness={0.018} />
    {[-0.36, 0.26].map((fz, i) => (
      <mesh key={i} position={[0, 0.775, fz]}>
        <boxGeometry args={[0.38, 0.006, 0.28]} />
        <meshStandardMaterial color="#b9675d" roughness={0.85} />
      </mesh>
    ))}
    <mesh position={[0, 0.782, 0]}>
      <boxGeometry args={[0.9, 0.012, 1.5]} />
      <meshStandardMaterial color="#d7ece6" transparent opacity={0.32} roughness={0.08} metalness={0.22} />
    </mesh>
    {(
      [
        [-0.56, -0.34, Math.PI / 2],
        [-0.56, 0.34, Math.PI / 2],
        [0.56, -0.34, -Math.PI / 2],
        [0.56, 0.34, -Math.PI / 2],
      ] as const
    ).map(([cx, cz, cr], idx) => (
      <DiningChair
        key={idx}
        position={[cx, 0, cz]}
        rotationY={cr}
        seatColor="#4a3126"
        backColor="#4f3529"
        legColor="#2a1b14"
        backY={0.73}
      />
    ))}
  </group>
);

const DiningSetFloral: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.44, 0.06, 0.88]} />
      <meshStandardMaterial color="#3b261c" roughness={0.55} />
    </mesh>
    <CornerPosts hx={0.64} hz={0.36} y={0.37} height={0.74} size={0.07} color="#2e1d15" />
    <mesh position={[0, 0.774, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.48, 0.014, 0.92]} />
      <meshStandardMaterial color="#c9ba9e" roughness={0.9} />
    </mesh>
    <TableclothSkirt width={1.48} depth={0.92} y={0.65} drop={0.24} color="#c2b294" thickness={0.014} />
    {(
      [
        [-0.36, 0.783, -0.1],
        [0.04, 0.783, 0.08],
        [0.38, 0.783, -0.06],
      ] as const
    ).map(([fx, fy, fz], i) => (
      <mesh key={i} position={[fx, fy, fz]}>
        <boxGeometry args={[0.2, 0.005, 0.16]} />
        <meshStandardMaterial color="#a8433c" roughness={0.85} />
      </mesh>
    ))}
    <mesh position={[0, 0.79, 0]}>
      <boxGeometry args={[1.42, 0.012, 0.86]} />
      <meshStandardMaterial color="#d8ebe6" transparent opacity={0.34} roughness={0.08} metalness={0.25} />
    </mesh>
    {(
      [
        [-0.36, -0.58, 0],
        [0.36, -0.58, 0],
        [-0.36, 0.58, Math.PI],
        [0.36, 0.58, Math.PI],
      ] as const
    ).map(([cx, cz, cr], idx) => (
      <DiningChair
        key={idx}
        position={[cx, 0, cz]}
        rotationY={cr}
        seatColor="#4a3126"
        backColor="#4a3126"
        legColor="#2a1b14"
        backZ={-0.19}
        backHeight={0.46}
      />
    ))}
  </group>
);

const KitchenCounter: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.3, 0.86, 0.62]} />
      <meshStandardMaterial color={color ?? "#ebe5da"} roughness={0.5} />
    </mesh>
    <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.34, 0.05, 0.66]} />
      <meshStandardMaterial color="#d4cec4" roughness={0.35} />
    </mesh>
    <mesh position={[-0.55, 0.908, 0.02]}>
      <boxGeometry args={[0.56, 0.02, 0.4]} />
      <meshStandardMaterial color="#9ea6b0" metalness={0.65} roughness={0.25} />
    </mesh>
    <mesh position={[0.55, 0.91, 0.02]}>
      <boxGeometry args={[0.62, 0.02, 0.44]} />
      <meshStandardMaterial color="#1f2329" metalness={0.3} roughness={0.2} />
    </mesh>
    <mesh position={[0, 1.82, -0.12]} castShadow>
      <boxGeometry args={[2.28, 0.62, 0.36]} />
      <meshStandardMaterial color="#a4744d" roughness={0.55} />
    </mesh>
  </group>
);

const KitchenPlaidSink: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.56, 0.8, 0.5]} />
      <meshStandardMaterial color="#eaeae6" roughness={0.55} />
    </mesh>
    <mesh position={[0, 0.38, 0.254]}>
      <boxGeometry args={[1.48, 0.7, 0.012]} />
      <meshStandardMaterial color="#1d2026" roughness={0.9} />
    </mesh>
    {[-0.62, -0.44, -0.26, -0.08, 0.1, 0.28, 0.46, 0.64].map((gx, i) => (
      <mesh key={`gv-${i}`} position={[gx, 0.38, 0.262]}>
        <boxGeometry args={[0.012, 0.69, 0.004]} />
        <meshStandardMaterial color="#f1f1ef" roughness={0.85} />
      </mesh>
    ))}
    {[0.14, 0.3, 0.46, 0.62].map((gy, i) => (
      <mesh key={`gh-${i}`} position={[0, gy, 0.262]}>
        <boxGeometry args={[1.47, 0.012, 0.004]} />
        <meshStandardMaterial color="#f1f1ef" roughness={0.85} />
      </mesh>
    ))}
    <mesh position={[0, 0.815, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.58, 0.03, 0.52]} />
      <meshStandardMaterial color="#bcc4cc" metalness={0.55} roughness={0.3} />
    </mesh>
    <mesh position={[0.36, 0.832, 0.02]}>
      <boxGeometry args={[0.52, 0.015, 0.36]} />
      <meshStandardMaterial color="#87929e" metalness={0.65} roughness={0.25} />
    </mesh>
    <mesh position={[0.36, 0.96, -0.18]}>
      <cylinderGeometry args={[0.012, 0.014, 0.26, 10]} />
      <meshStandardMaterial color="#cfd6de" metalness={0.8} roughness={0.18} />
    </mesh>
    <mesh position={[0.36, 1.08, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.011, 0.011, 0.16, 10]} />
      <meshStandardMaterial color="#cfd6de" metalness={0.8} roughness={0.18} />
    </mesh>
    <mesh position={[-0.25, 1.56, -0.14]} castShadow>
      <boxGeometry args={[1.05, 0.035, 0.24]} />
      <meshStandardMaterial color="#f1f0ec" roughness={0.6} />
    </mesh>
    {[-0.65, 0.15].map((bx, i) => (
      <mesh key={i} position={[bx, 1.47, -0.16]}>
        <boxGeometry args={[0.02, 0.16, 0.18]} />
        <meshStandardMaterial color="#cbd0d6" metalness={0.3} />
      </mesh>
    ))}
  </group>
);

const KitchenNonAcTiled: FurnitureComponent = () => (
  <group>
    <group position={[0.42, 0, -0.18]}>
      <mesh position={[0, 0.41, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.82, 0.56]} />
        <meshStandardMaterial color="#eceee9" roughness={0.38} />
      </mesh>
      {[0.2, 0.4, 0.6].map((ty, i) => (
        <mesh key={i} position={[0.592, ty, 0]}>
          <boxGeometry args={[0.004, 0.008, 0.55]} />
          <meshStandardMaterial color="#b4bab6" />
        </mesh>
      ))}
      <mesh position={[0.02, 0.36, 0.286]}>
        <boxGeometry args={[0.78, 0.64, 0.016]} />
        <meshStandardMaterial color="#7d2234" roughness={0.92} />
      </mesh>
      <mesh position={[0.08, 0.826, 0]}>
        <boxGeometry args={[0.56, 0.015, 0.38]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.55} roughness={0.28} />
      </mesh>
      <mesh position={[0.08, 0.96, -0.22]}>
        <cylinderGeometry args={[0.012, 0.014, 0.24, 10]} />
        <meshStandardMaterial color="#d0d7de" metalness={0.78} roughness={0.2} />
      </mesh>
      <group position={[-0.08, 1.56, -0.14]}>
        <mesh castShadow>
          <boxGeometry args={[0.96, 0.44, 0.26]} />
          <meshStandardMaterial color="#e6e7e2" roughness={0.65} />
        </mesh>
        <mesh position={[0, -0.02, 0.135]}>
          <boxGeometry args={[0.84, 0.36, 0.014]} />
          <meshStandardMaterial color="#7b966b" roughness={0.9} />
        </mesh>
        {[-0.32, -0.1, 0.14, 0.34].map((jx, i) => (
          <mesh key={i} position={[jx, 0.28, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.12, 10]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#d97757" : "#d4d8dd"} roughness={0.35} />
          </mesh>
        ))}
      </group>
    </group>
    <group position={[-0.68, 0, 0.28]}>
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.72, 0.54]} />
        <meshStandardMaterial color="#e8eae5" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.77, 0]} castShadow>
        <boxGeometry args={[0.72, 0.1, 0.4]} />
        <meshStandardMaterial color="#c9cfd6" metalness={0.5} roughness={0.35} />
      </mesh>
      {[-0.18, 0.18].map((bx, i) => (
        <mesh key={i} position={[bx, 0.828, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.018, 14]} />
          <meshStandardMaterial color="#1f2329" roughness={0.5} />
        </mesh>
      ))}
      <LpgCylinder position={[-0.62, 0.22, 0.05]} bodyColor="#6ea565" neckColor="#6ea565" />
    </group>
  </group>
);

const UnderstairKitchenette: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.92, -0.27]} receiveShadow>
      <boxGeometry args={[1.64, 1.68, 0.03]} />
      <meshStandardMaterial color="#eceee9" roughness={0.35} />
    </mesh>
    <mesh position={[-0.44, 0.39, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.76, 0.78, 0.52]} />
      <meshStandardMaterial color="#e6e7e3" roughness={0.45} />
    </mesh>
    <mesh position={[-0.44, 0.82, 0.02]} castShadow>
      <boxGeometry args={[0.56, 0.08, 0.36]} />
      <meshStandardMaterial color="#c9cdd3" metalness={0.45} roughness={0.35} />
    </mesh>
    <LpgCylinder position={[-0.68, 0.2, 0.32]} bodyColor="#6e9144" neckColor="#60803a" />
    <mesh position={[0.42, 0.76, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.78, 0.08, 0.52]} />
      <meshStandardMaterial color="#ecece8" roughness={0.38} />
    </mesh>
    {[0.06, 0.77].map((sx, i) => (
      <mesh key={i} position={[sx, 0.38, 0]} castShadow>
        <boxGeometry args={[0.08, 0.74, 0.5]} />
        <meshStandardMaterial color="#e5e5e1" roughness={0.5} />
      </mesh>
    ))}
    <mesh position={[0.42, 0.38, 0.23]} castShadow>
      <boxGeometry args={[0.64, 0.66, 0.025]} />
      <meshStandardMaterial color="#c74b68" roughness={0.9} />
    </mesh>
    <mesh position={[0.42, 0.805, 0.02]}>
      <boxGeometry args={[0.48, 0.015, 0.34]} />
      <meshStandardMaterial color="#9aa3ad" metalness={0.65} roughness={0.25} />
    </mesh>
    <mesh position={[0.25, 1.48, -0.1]} castShadow>
      <boxGeometry args={[0.88, 0.44, 0.28]} />
      <meshStandardMaterial color="#e4e2db" roughness={0.6} />
    </mesh>
    <mesh position={[0.25, 1.47, 0.045]}>
      <boxGeometry args={[0.82, 0.38, 0.018]} />
      <meshStandardMaterial color="#8fa87b" roughness={0.9} />
    </mesh>
  </group>
);

const KostKitchenLpg: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 1.15, -0.28]} receiveShadow>
      <boxGeometry args={[2.0, 1.65, 0.03]} />
      <meshStandardMaterial color="#edece8" roughness={0.32} />
    </mesh>
    <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.98, 0.09, 0.58]} />
      <meshStandardMaterial color="#efeee9" roughness={0.35} />
    </mesh>
    {[-0.91, -0.02, 0.91].map((lx, i) => (
      <mesh key={i} position={[lx, 0.37, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.14, 0.74, 0.54]} />
        <meshStandardMaterial color="#e4e3de" roughness={0.72} />
      </mesh>
    ))}
    {[-0.64, -0.32, 0.44].map((gx, i) => (
      <LpgCylinder
        key={i}
        position={[gx, 0.2, 0.06]}
        bodyColor="#769648"
        neckColor="#67853d"
        capColor={i === 2 ? "#2b7ca8" : "#b83b32"}
      />
    ))}
    {[-0.68, -0.28].map((sx, i) => (
      <group key={i} position={[sx, 0.85, 0.02]}>
        <mesh castShadow>
          <boxGeometry args={[0.32, 0.1, 0.36]} />
          <meshStandardMaterial color="#1f2329" roughness={0.42} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.058, -0.02]}>
          <cylinderGeometry args={[0.1, 0.11, 0.02, 14]} />
          <meshStandardMaterial color="#2e333b" metalness={0.55} roughness={0.35} />
        </mesh>
      </group>
    ))}
    <group position={[0.18, 0.92, 0.02]}>
      <mesh position={[0, -0.08, 0]} castShadow>
        <boxGeometry args={[0.38, 0.03, 0.3]} />
        <meshStandardMaterial color="#d6548a" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.06, -0.04]} rotation={[-0.45, 0, 0]} castShadow>
        <boxGeometry args={[0.36, 0.26, 0.03]} />
        <meshStandardMaterial color="#de6497" roughness={0.5} />
      </mesh>
    </group>
    <group position={[0.68, 0.81, 0.02]}>
      <CornerPosts hx={0.19} hz={0.14} y={0.28} height={0.56} size={0.028} color="#7ac482" roughness={0.48} />
      {[0.06, 0.28, 0.52].map((sy, i) => (
        <mesh key={i} position={[0, sy, 0]} castShadow>
          <boxGeometry args={[0.42, 0.045, 0.32]} />
          <meshStandardMaterial color="#87cf8f" roughness={0.48} />
        </mesh>
      ))}
    </group>
    {[-0.08, 0.26].map((px, i) => (
      <mesh key={i} position={[px, 1.56, -0.23]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.11, 0.05, 16]} />
        <meshStandardMaterial color="#252930" metalness={0.45} roughness={0.4} />
      </mesh>
    ))}
    <mesh position={[-0.36, 1.56, -0.24]}>
      <boxGeometry args={[0.2, 0.14, 0.02]} />
      <meshStandardMaterial color="#9c734b" roughness={0.75} />
    </mesh>
  </group>
);

const Fridge: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.68, 1.84, 0.68]} />
      <meshStandardMaterial color={color ?? "#d7dce2"} metalness={0.35} roughness={0.3} />
    </mesh>
    <mesh position={[0, 1.18, 0.345]}>
      <boxGeometry args={[0.66, 0.018, 0.01]} />
      <meshStandardMaterial color="#8a929c" />
    </mesh>
    <mesh position={[-0.26, 1.45, 0.36]}>
      <boxGeometry args={[0.025, 0.28, 0.03]} />
      <meshStandardMaterial color="#58606a" metalness={0.5} />
    </mesh>
    <mesh position={[-0.26, 0.95, 0.36]}>
      <boxGeometry args={[0.025, 0.36, 0.03]} />
      <meshStandardMaterial color="#58606a" metalness={0.5} />
    </mesh>
  </group>
);

export const KITCHEN_FURNITURE = {
  dining_set: DiningSet,
  dining_non_ac_floral: DiningNonAcFloral,
  dining_set_floral: DiningSetFloral,
  kitchen_counter: KitchenCounter,
  kitchen_plaid_sink: KitchenPlaidSink,
  kitchen_non_ac_tiled: KitchenNonAcTiled,
  understair_kitchenette: UnderstairKitchenette,
  kost_kitchen_lpg: KostKitchenLpg,
  fridge: Fridge,
};

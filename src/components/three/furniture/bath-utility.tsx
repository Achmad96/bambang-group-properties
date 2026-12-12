"use client";

import React from "react";
import { CornerPosts, type FurnitureComponent } from "./primitives";

const Toilet: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.56, -0.18]} castShadow>
      <boxGeometry args={[0.38, 0.44, 0.18]} />
      <meshStandardMaterial color="#f8f9fa" roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.24, 0.08]} castShadow>
      <cylinderGeometry args={[0.19, 0.15, 0.42, 14]} />
      <meshStandardMaterial color="#f8f9fa" roughness={0.2} />
    </mesh>
  </group>
);

const VanitySink: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.72, 0.78, 0.44]} />
      <meshStandardMaterial color="#b38862" roughness={0.6} />
    </mesh>
    <mesh position={[0, 0.83, 0]}>
      <boxGeometry args={[0.74, 0.05, 0.46]} />
      <meshStandardMaterial color="#f5f5f5" roughness={0.25} />
    </mesh>
    <mesh position={[0, 1.45, -0.2]}>
      <boxGeometry args={[0.64, 0.78, 0.03]} />
      <meshStandardMaterial color="#cfdbe6" metalness={0.75} roughness={0.1} />
    </mesh>
  </group>
);

const WastafelWall: FurnitureComponent = () => (
  <group position={[0, 0.82, 0]}>
    <mesh position={[0, 0, 0.16]} castShadow receiveShadow>
      <boxGeometry args={[0.46, 0.12, 0.32]} />
      <meshStandardMaterial color="#f6f7f8" roughness={0.22} />
    </mesh>
    <mesh position={[0, 0.062, 0.17]}>
      <boxGeometry args={[0.36, 0.015, 0.22]} />
      <meshStandardMaterial color="#dce2e8" roughness={0.2} />
    </mesh>
    <mesh position={[0, 0.12, 0.05]}>
      <cylinderGeometry args={[0.014, 0.016, 0.12, 10]} />
      <meshStandardMaterial color="#d2d8e0" metalness={0.75} roughness={0.2} />
    </mesh>
    <mesh position={[0, -0.14, 0.14]}>
      <cylinderGeometry args={[0.022, 0.022, 0.22, 10]} />
      <meshStandardMaterial color="#eceee8" roughness={0.45} />
    </mesh>
    <mesh position={[0, -0.24, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.022, 0.022, 0.14, 10]} />
      <meshStandardMaterial color="#eceee8" roughness={0.45} />
    </mesh>
  </group>
);

const Shower: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.035, 0]} receiveShadow>
      <boxGeometry args={[0.96, 0.07, 0.96]} />
      <meshStandardMaterial color="#dad6ce" roughness={0.5} />
    </mesh>
    <mesh position={[0.47, 1.05, 0]}>
      <boxGeometry args={[0.025, 2.02, 0.94]} />
      <meshStandardMaterial color="#c8e1eb" transparent opacity={0.32} roughness={0.1} metalness={0.2} />
    </mesh>
    <mesh position={[-0.36, 1.4, -0.4]}>
      <cylinderGeometry args={[0.015, 0.015, 1.4, 8]} />
      <meshStandardMaterial color="#9aa3ad" metalness={0.7} roughness={0.2} />
    </mesh>
    <mesh position={[-0.36, 2.08, -0.24]}>
      <cylinderGeometry args={[0.09, 0.09, 0.02, 12]} />
      <meshStandardMaterial color="#9aa3ad" metalness={0.7} roughness={0.2} />
    </mesh>
  </group>
);

const WashingMachine: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.62, 0.86, 0.62]} />
      <meshStandardMaterial color="#f1f3f5" roughness={0.35} />
    </mesh>
    <mesh position={[0, 0.42, 0.315]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.2, 0.2, 0.03, 18]} />
      <meshStandardMaterial color="#2b313a" metalness={0.4} roughness={0.25} />
    </mesh>
  </group>
);

const DryingRack: FurnitureComponent = () => (
  <group>
    {[-0.65, 0.65].map((rx, i) => (
      <group key={i} position={[rx, 0, 0]}>
        <mesh position={[0, 0.65, -0.25]} rotation={[0.25, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 1.35, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.65, 0.25]} rotation={[-0.25, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 1.35, 8]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    ))}
    {[1.18, 0.92].map((ry, idx) => (
      <mesh key={idx} position={[0, ry, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.014, 1.38, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.25} />
      </mesh>
    ))}
  </group>
);

const OutdoorToiletShed: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 1.02, -0.64]} castShadow receiveShadow>
      <boxGeometry args={[1.25, 2.04, 0.1]} />
      <meshStandardMaterial color="#deddd7" roughness={0.88} />
    </mesh>
    <mesh position={[-0.58, 1.02, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.1, 2.04, 1.32]} />
      <meshStandardMaterial color="#c4c3bd" roughness={0.9} />
    </mesh>
    <mesh position={[0.58, 1.02, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.1, 2.04, 1.32]} />
      <meshStandardMaterial color="#e2e1db" roughness={0.88} />
    </mesh>
    <mesh position={[0, 2.12, 0.02]} rotation={[0.14, 0, 0]} castShadow>
      <boxGeometry args={[1.48, 0.05, 1.52]} />
      <meshStandardMaterial color="#3c4249" metalness={0.45} roughness={0.55} />
    </mesh>
    <group position={[-0.48, 0, 0.64]} rotation={[0, -0.45, 0]}>
      <mesh position={[0.42, 0.96, 0]} castShadow>
        <boxGeometry args={[0.84, 1.9, 0.04]} />
        <meshStandardMaterial color="#2a241f" roughness={0.55} />
      </mesh>
    </group>
    <mesh position={[0, 0.12, -0.22]} receiveShadow>
      <boxGeometry args={[0.96, 0.24, 0.72]} />
      <meshStandardMaterial color="#d8d6cf" roughness={0.55} />
    </mesh>
    <mesh position={[0, 0.25, -0.22]}>
      <boxGeometry args={[0.42, 0.04, 0.52]} />
      <meshStandardMaterial color="#4b89b8" roughness={0.25} />
    </mesh>
    <mesh position={[0.48, 0.68, 0.24]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
      <meshStandardMaterial color="#e5e7eb" roughness={0.4} />
    </mesh>
    <mesh position={[0.46, 0.73, 0.24]}>
      <boxGeometry args={[0.03, 0.06, 0.02]} />
      <meshStandardMaterial color="#dc2626" roughness={0.4} />
    </mesh>
  </group>
);

const ShoeRack: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.38, 0]} castShadow>
      <boxGeometry args={[1.05, 0.76, 0.34]} />
      <meshStandardMaterial color={color ?? "#966541"} roughness={0.6} />
    </mesh>
  </group>
);

const ShoeRackWhite: FurnitureComponent = () => (
  <group>
    <CornerPosts hx={0.38} hz={0.12} y={0.23} height={0.46} size={0.022} color="#f0f0ec" roughness={0.45} />
    {[0.14, 0.38].map((sy, i) => (
      <mesh key={i} position={[0, sy, 0]} castShadow>
        <boxGeometry args={[0.78, 0.022, 0.26]} />
        <meshStandardMaterial color="#f3f3ef" roughness={0.5} />
      </mesh>
    ))}
  </group>
);

function KwhMeterBank({
  spread,
  y,
  boxSize,
  conduitWidth,
  conduitY,
  conduitColor,
  switches,
}: {
  spread: number;
  y: number;
  boxSize: [number, number, number];
  conduitWidth: number;
  conduitY: number;
  conduitColor: string;
  switches: { x: number; y: number; w: number; h: number }[];
}) {
  return (
    <group>
      {[-spread, spread].map((mx, i) => (
        <group key={i} position={[mx, y, 0.055]}>
          <mesh castShadow>
            <boxGeometry args={boxSize} />
            <meshStandardMaterial color="#d6d9de" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.025, boxSize[2] / 2 + 0.004]}>
            <boxGeometry args={[boxSize[0] * 0.65, boxSize[1] * 0.38, 0.015]} />
            <meshStandardMaterial color="#23272e" roughness={0.25} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, conduitY, 0.03]}>
        <boxGeometry args={[conduitWidth, 0.02, 0.02]} />
        <meshStandardMaterial color={conduitColor} roughness={0.7} />
      </mesh>
      {switches.map((sw, i) => (
        <mesh key={i} position={[sw.x, sw.y, 0.022]}>
          <boxGeometry args={[sw.w, sw.h, 0.022]} />
          <meshStandardMaterial color="#ebe9e2" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

const KwhMeters: FurnitureComponent = () => (
  <KwhMeterBank
    spread={0.22}
    y={2.02}
    boxSize={[0.16, 0.22, 0.09]}
    conduitWidth={0.42}
    conduitY={2.1}
    conduitColor="#555b63"
    switches={[{ x: 0, y: 1.42, w: 0.16, h: 0.085 }]}
  />
);

const KwhMetersNonAc: FurnitureComponent = () => (
  <KwhMeterBank
    spread={0.36}
    y={2.08}
    boxSize={[0.16, 0.24, 0.11]}
    conduitWidth={0.74}
    conduitY={2.22}
    conduitColor="#2a2e35"
    switches={[
      { x: -0.1, y: 1.46, w: 0.09, h: 0.09 },
      { x: 0.08, y: 1.46, w: 0.09, h: 0.09 },
    ]}
  />
);

const Motorbike: FurnitureComponent = ({ color }) => {
  const body = color ?? "#2b3038";
  return (
    <group>
      {[0.56, -0.56].map((wz, i) => (
        <mesh key={i} position={[0, 0.26, wz]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.11, 16]} />
          <meshStandardMaterial color="#1f2328" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 0.56, -0.08]} castShadow>
        <boxGeometry args={[0.42, 0.34, 1.12]} />
        <meshStandardMaterial color={body} roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.77, -0.22]} castShadow>
        <boxGeometry args={[0.34, 0.12, 0.72]} />
        <meshStandardMaterial color="#27272a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.82, 0.44]} rotation={[-0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.38, 0.54, 0.24]} />
        <meshStandardMaterial color={body} roughness={0.35} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.06, 0.36]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 0.62, 8]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.6} />
      </mesh>
    </group>
  );
};

export const BATH_UTILITY_FURNITURE = {
  toilet: Toilet,
  vanity_sink: VanitySink,
  wastafel_wall: WastafelWall,
  shower: Shower,
  washing_machine: WashingMachine,
  drying_rack: DryingRack,
  outdoor_toilet_shed: OutdoorToiletShed,
  shoe_rack: ShoeRack,
  shoe_rack_white: ShoeRackWhite,
  kwh_meters: KwhMeters,
  kwh_meters_non_ac: KwhMetersNonAc,
  motorbike: Motorbike,
};

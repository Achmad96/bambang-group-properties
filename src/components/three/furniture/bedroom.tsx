"use client";

import React from "react";
import { CornerPosts, type FurnitureComponent } from "./primitives";

function StandardBed({ isQueen, color }: { isQueen: boolean; color?: string }) {
  const w = isQueen ? 1.55 : 1.08;
  const d = 2.0;

  return (
    <group>
      <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.08, 0.24, d + 0.08]} />
        <meshStandardMaterial color="#8d5e3c" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.56, -d / 2 - 0.02]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.12, 0.92, 0.09]} />
        <meshStandardMaterial color="#7a4f31" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.36, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.22, d - 0.02]} />
        <meshStandardMaterial color="#f6f3ee" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.39, 0.28]} castShadow receiveShadow>
        <boxGeometry args={[w + 0.04, 0.21, d * 0.65]} />
        <meshStandardMaterial color={color ?? "#c49a76"} roughness={0.9} />
      </mesh>
      {isQueen ? (
        <>
          <mesh position={[-0.36, 0.52, -0.68]} castShadow>
            <boxGeometry args={[0.56, 0.12, 0.34]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} />
          </mesh>
          <mesh position={[0.36, 0.52, -0.68]} castShadow>
            <boxGeometry args={[0.56, 0.12, 0.34]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 0.52, -0.68]} castShadow>
          <boxGeometry args={[0.62, 0.12, 0.34]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>
      )}
    </group>
  );
}

const BedQueen: FurnitureComponent = ({ color }) => <StandardBed isQueen color={color} />;
const BedSingle: FurnitureComponent = ({ color }) => <StandardBed isQueen={false} color={color} />;

const BedSingleWhite: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.02, 0.16, 1.98]} />
      <meshStandardMaterial color="#ecece8" roughness={0.65} />
    </mesh>
    <CornerPosts hx={0.47} hz={0.95} y={0.14} height={0.28} size={0.06} color="#e6e6e2" roughness={0.65} />
    <mesh position={[0, 0.56, -0.96]} castShadow>
      <boxGeometry args={[1.04, 0.68, 0.05]} />
      <meshStandardMaterial color="#ededeb" roughness={0.62} />
    </mesh>
    <mesh position={[0, 0.36, 0.01]} castShadow receiveShadow>
      <boxGeometry args={[0.96, 0.19, 1.9]} />
      <meshStandardMaterial color={color ?? "#e14f6c"} roughness={0.88} />
    </mesh>
    <mesh position={[0, 0.46, 0.15]}>
      <boxGeometry args={[0.62, 0.02, 1.45]} />
      <meshStandardMaterial color="#f3ebd8" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.51, -0.68]} castShadow>
      <boxGeometry args={[0.58, 0.11, 0.34]} />
      <meshStandardMaterial color="#e7d9b5" roughness={0.9} />
    </mesh>
  </group>
);

const BedSingleFloral: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.02, 0.14, 1.98]} />
      <meshStandardMaterial color="#7a4528" roughness={0.62} />
    </mesh>
    <CornerPosts hx={0.47} hz={0.95} y={0.14} height={0.28} size={0.06} color="#683920" roughness={0.65} />
    <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.98, 0.18, 1.92]} />
      <meshStandardMaterial color={color ?? "#769db8"} roughness={0.88} />
    </mesh>
    {(
      [
        [-0.22, 0.483, -0.25, "#dfc84a"],
        [0.2, 0.483, 0.15, "#d4c14a"],
        [-0.18, 0.483, 0.52, "#c95b49"],
        [0.18, 0.483, -0.45, "#c95b49"],
        [0.02, 0.483, 0.32, "#e0cf56"],
      ] as const
    ).map(([fx, fy, fz, col], idx) => (
      <mesh key={idx} position={[fx, fy, fz]}>
        <boxGeometry args={[0.18, 0.008, 0.22]} />
        <meshStandardMaterial color={col} roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[0.04, 0.54, -0.68]} rotation={[0.08, 0.05, 0]} castShadow>
      <boxGeometry args={[0.56, 0.13, 0.34]} />
      <meshStandardMaterial color="#6d95b0" roughness={0.9} />
    </mesh>
    <mesh position={[-0.08, 0.55, -0.34]} rotation={[0, 0.12, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.095, 0.095, 0.72, 12]} />
      <meshStandardMaterial color="#7da5bf" roughness={0.9} />
    </mesh>
  </group>
);

const BedNonAcFloral: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.04, 0.28, 1.98]} />
      <meshStandardMaterial color="#e8e5de" roughness={0.82} />
    </mesh>
    <group position={[0, 0.68, -0.99]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.08, 0.88, 0.08]} />
        <meshStandardMaterial color="#3c444e" roughness={0.55} />
      </mesh>
      {[-0.27, 0, 0.27].map((tx, i) => (
        <mesh key={`tv-${i}`} position={[tx, 0.05, 0.042]}>
          <boxGeometry args={[0.012, 0.72, 0.008]} />
          <meshStandardMaterial color="#2a3038" />
        </mesh>
      ))}
      {[-0.14, 0.14].map((ty, i) => (
        <mesh key={`th-${i}`} position={[0, ty, 0.042]}>
          <boxGeometry args={[1.0, 0.012, 0.008]} />
          <meshStandardMaterial color="#2a3038" />
        </mesh>
      ))}
    </group>
    <mesh position={[0, 0.38, 0.01]} castShadow receiveShadow>
      <boxGeometry args={[1.02, 0.22, 1.92]} />
      <meshStandardMaterial color={color ?? "#dfd06a"} roughness={0.88} />
    </mesh>
    {(
      [
        [-0.24, 0.492, -0.18, "#d95b7a"],
        [0.22, 0.492, 0.22, "#d95b7a"],
        [-0.18, 0.492, 0.56, "#4d9150"],
        [0.24, 0.492, 0.68, "#d95b7a"],
      ] as const
    ).map(([fx, fy, fz, col], i) => (
      <mesh key={i} position={[fx, fy, fz]}>
        <boxGeometry args={[0.14, 0.006, 0.14]} />
        <meshStandardMaterial color={col} roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[-0.515, 0.31, 0.05]}>
      <boxGeometry args={[0.015, 0.16, 1.82]} />
      <meshStandardMaterial color="#d4625a" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.54, -0.7]} castShadow>
      <boxGeometry args={[0.64, 0.12, 0.34]} />
      <meshStandardMaterial color="#e4d672" roughness={0.9} />
    </mesh>
    <mesh position={[0.08, 0.505, 0.58]} rotation={[0, 0.55, Math.PI / 2]}>
      <cylinderGeometry args={[0.022, 0.042, 0.66, 8]} />
      <meshStandardMaterial color="#876645" roughness={0.92} />
    </mesh>
  </group>
);

const FloorMattress: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0.22, 0.012, 0]} receiveShadow>
      <boxGeometry args={[1.62, 0.015, 2.02]} />
      <meshStandardMaterial color="#255b75" roughness={0.92} />
    </mesh>
    <mesh position={[-0.14, 0.11, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.96, 0.18, 1.9]} />
      <meshStandardMaterial color={color ?? "#6e9db5"} roughness={0.9} />
    </mesh>
    <mesh position={[-0.14, 0.24, -0.68]} castShadow>
      <boxGeometry args={[0.56, 0.1, 0.34]} />
      <meshStandardMaterial color="#d8c8a2" roughness={0.9} />
    </mesh>
    <mesh position={[0.12, 0.25, -0.1]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.09, 0.72, 12]} />
      <meshStandardMaterial color="#d64b6d" roughness={0.9} />
    </mesh>
  </group>
);

const MezzanineLoft: FurnitureComponent = ({ color }) => (
  <group>
    <CornerPosts
      hx={1.12}
      hz={0.95}
      y={1.02}
      height={2.04}
      size={0.08}
      color="#2a2f36"
      metalness={0.45}
      roughness={0.45}
    />
    <mesh position={[0, 2.06, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.36, 0.12, 2.02]} />
      <meshStandardMaterial color="#a47148" roughness={0.62} />
    </mesh>
    <mesh position={[-0.3, 2.52, 0.98]} castShadow>
      <boxGeometry args={[1.68, 0.05, 0.05]} />
      <meshStandardMaterial color="#2a2f36" metalness={0.45} roughness={0.45} />
    </mesh>
    <mesh position={[-0.3, 2.32, 0.98]}>
      <boxGeometry args={[1.68, 0.03, 0.03]} />
      <meshStandardMaterial color="#2a2f36" metalness={0.45} roughness={0.45} />
    </mesh>
    {[-1.12, -0.58, -0.02, 0.52].map((px, idx) => (
      <mesh key={idx} position={[px, 2.31, 0.98]}>
        <boxGeometry args={[0.04, 0.44, 0.04]} />
        <meshStandardMaterial color="#2a2f36" metalness={0.45} />
      </mesh>
    ))}
    <group position={[0.84, 0, 1.06]}>
      {[-0.22, 0.22].map((lx, idx) => (
        <mesh key={idx} position={[lx, 1.05, 0.14]} rotation={[-0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.05, 2.15, 0.07]} />
          <meshStandardMaterial color="#2a2f36" metalness={0.45} />
        </mesh>
      ))}
      {[0.3, 0.62, 0.94, 1.26, 1.58, 1.9].map((ry, idx) => (
        <mesh key={idx} position={[0, ry, 0.34 - idx * 0.068]} castShadow>
          <boxGeometry args={[0.44, 0.04, 0.16]} />
          <meshStandardMaterial color="#b27d52" roughness={0.6} />
        </mesh>
      ))}
    </group>
    <mesh position={[-0.22, 2.22, -0.04]} castShadow receiveShadow>
      <boxGeometry args={[1.55, 0.2, 1.85]} />
      <meshStandardMaterial color="#f7f4ef" roughness={0.85} />
    </mesh>
    <mesh position={[-0.22, 2.25, 0.22]} castShadow>
      <boxGeometry args={[1.58, 0.19, 1.22]} />
      <meshStandardMaterial color={color ?? "#b8643b"} roughness={0.9} />
    </mesh>
    <mesh position={[-0.55, 2.36, -0.68]} castShadow>
      <boxGeometry args={[0.52, 0.11, 0.32]} />
      <meshStandardMaterial color="#ffffff" roughness={0.9} />
    </mesh>
    <mesh position={[0.12, 2.36, -0.68]} castShadow>
      <boxGeometry args={[0.52, 0.11, 0.32]} />
      <meshStandardMaterial color="#ffffff" roughness={0.9} />
    </mesh>
  </group>
);

const Nightstand: FurnitureComponent = ({ color }) => {
  const body = color ?? "#9c6d48";
  return (
    <group>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.44, 0.42]} />
        <meshStandardMaterial color={body} roughness={0.6} />
      </mesh>
      <CornerPosts hx={0.21} hz={0.17} y={0.05} height={0.1} size={0.04} color="#3c2c20" roughness={0.65} />
      {[0.4, 0.21].map((dy, i) => (
        <React.Fragment key={i}>
          <mesh position={[0, dy, 0.215]}>
            <boxGeometry args={[0.42, 0.16, 0.015]} />
            <meshStandardMaterial color={body} roughness={0.55} />
          </mesh>
          <mesh position={[0, dy, 0.23]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshStandardMaterial color="#c4a265" metalness={0.5} roughness={0.35} />
          </mesh>
        </React.Fragment>
      ))}
      <mesh position={[0.02, 0.58, -0.02]} castShadow>
        <cylinderGeometry args={[0.05, 0.065, 0.12, 12]} />
        <meshStandardMaterial color="#dcd5c7" roughness={0.5} />
      </mesh>
      <mesh position={[0.02, 0.72, -0.02]} castShadow>
        <cylinderGeometry args={[0.09, 0.13, 0.18, 14]} />
        <meshStandardMaterial color="#f5ecd8" emissive="#ffe0a8" emissiveIntensity={0.35} roughness={0.85} />
      </mesh>
    </group>
  );
};

const Wardrobe: FurnitureComponent = ({ color }) => (
  <group>
    <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.15, 2.04, 0.56]} />
      <meshStandardMaterial color={color ?? "#e8e1d5"} roughness={0.55} />
    </mesh>
    <mesh position={[0, 1.02, 0.285]}>
      <boxGeometry args={[0.018, 1.96, 0.01]} />
      <meshStandardMaterial color="#c4b9a8" />
    </mesh>
    {[-0.08, 0.08].map((hx, i) => (
      <mesh key={i} position={[hx, 1.05, 0.3]}>
        <boxGeometry args={[0.025, 0.26, 0.03]} />
        <meshStandardMaterial color="#49423c" metalness={0.4} roughness={0.4} />
      </mesh>
    ))}
  </group>
);

const WardrobeNonAcMirror: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.98, 1.92, 0.5]} />
      <meshStandardMaterial color="#9c622e" roughness={0.42} />
    </mesh>
    <mesh position={[0, 1.94, 0.02]} castShadow>
      <boxGeometry args={[1.04, 0.06, 0.55]} />
      <meshStandardMaterial color="#875223" roughness={0.45} />
    </mesh>
    <mesh position={[0, 0.96, 0.254]}>
      <boxGeometry args={[0.015, 1.84, 0.008]} />
      <meshStandardMaterial color="#5c3616" />
    </mesh>
    <mesh position={[-0.24, 1.18, 0.256]}>
      <boxGeometry args={[0.32, 1.14, 0.01]} />
      <meshStandardMaterial color="#cfdbe6" metalness={0.82} roughness={0.08} />
    </mesh>
    <mesh position={[0.24, 1.0, 0.255]}>
      <boxGeometry args={[0.32, 1.48, 0.012]} />
      <meshStandardMaterial color="#ad6e35" roughness={0.45} />
    </mesh>
    {[-0.065, 0.065].map((hx, i) => (
      <group key={i} position={[hx, 0.98, 0.27]}>
        <mesh>
          <boxGeometry args={[0.02, 0.16, 0.028]} />
          <meshStandardMaterial color="#d4a644" metalness={0.75} roughness={0.28} />
        </mesh>
        <mesh position={[0, -0.14, -0.008]}>
          <boxGeometry args={[0.022, 0.04, 0.012]} />
          <meshStandardMaterial color="#1f2328" metalness={0.5} />
        </mesh>
      </group>
    ))}
  </group>
);

const WoodWardrobeMirror: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.94, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.04, 1.88, 0.52]} />
      <meshStandardMaterial color="#a66934" roughness={0.55} />
    </mesh>
    <mesh position={[-0.24, 1.02, 0.266]}>
      <boxGeometry args={[0.34, 1.18, 0.012]} />
      <meshStandardMaterial color="#cad8e3" metalness={0.78} roughness={0.12} />
    </mesh>
    <mesh position={[0, 0.94, 0.266]}>
      <boxGeometry args={[0.016, 1.78, 0.01]} />
      <meshStandardMaterial color="#754720" />
    </mesh>
    <mesh position={[0.08, 0.96, 0.278]}>
      <boxGeometry args={[0.024, 0.16, 0.028]} />
      <meshStandardMaterial color="#4a2e16" />
    </mesh>
    <mesh position={[0, 2.02, -0.02]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.14, 0.14, 0.98, 14]} />
      <meshStandardMaterial color="#2b71a8" roughness={0.88} />
    </mesh>
    <mesh position={[0.84, 0.48, 0.04]} castShadow receiveShadow>
      <boxGeometry args={[0.52, 0.96, 0.44]} />
      <meshStandardMaterial color="#5ea0a5" roughness={0.62} />
    </mesh>
  </group>
);

const BuiltinWoodCloset: FurnitureComponent = () => (
  <group>
    <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.18, 0.05, 0.46]} />
      <meshStandardMaterial color="#8c542b" roughness={0.6} />
    </mesh>
    {[-0.55, 0.55].map((lx, i) => (
      <mesh key={i} position={[lx, 1.12, 0]} castShadow>
        <boxGeometry args={[0.05, 2.24, 0.46]} />
        <meshStandardMaterial color="#804b25" roughness={0.62} />
      </mesh>
    ))}
    <mesh position={[0, 1.46, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.12, 1.38, 0.42]} />
      <meshStandardMaterial color="#9e6234" roughness={0.58} />
    </mesh>
    <mesh position={[0, 1.46, 0.218]}>
      <boxGeometry args={[1.12, 0.04, 0.02]} />
      <meshStandardMaterial color="#754320" roughness={0.6} />
    </mesh>
    {[1.12, 1.8].map((py, idx) => (
      <group key={idx} position={[0, py, 0.22]}>
        <mesh>
          <boxGeometry args={[0.98, 0.52, 0.015]} />
          <meshStandardMaterial color="#a86a3a" roughness={0.55} />
        </mesh>
        <mesh position={[0.14, 0.2, 0.018]}>
          <boxGeometry args={[0.06, 0.025, 0.02]} />
          <meshStandardMaterial color="#1f2328" metalness={0.5} />
        </mesh>
      </group>
    ))}
    <mesh position={[0.68, 2.18, 0.16]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.01, 0.01, 0.36, 8]} />
      <meshStandardMaterial color="#c4cbd4" metalness={0.6} />
    </mesh>
    <mesh position={[0.72, 1.18, 0.16]} castShadow>
      <boxGeometry args={[0.14, 1.98, 0.24]} />
      <meshStandardMaterial color="#eceee9" roughness={0.92} />
    </mesh>
  </group>
);

const GarmentRackWhite: FurnitureComponent = () => (
  <group>
    <CornerPosts
      hx={0.31}
      hz={0.19}
      y={0.82}
      height={1.64}
      shape="cylinder"
      radiusTop={0.012}
      color="#f2f2ef"
      roughness={0.4}
    />
    {[0.14, 0.42, 0.7].map((sy, i) => (
      <mesh key={i} position={[0, sy, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.64, 0.022, 0.4]} />
        <meshStandardMaterial color="#f5f5f2" roughness={0.5} />
      </mesh>
    ))}
    <mesh position={[0, 1.62, 0]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.012, 0.012, 0.64, 8]} />
      <meshStandardMaterial color="#e6e6e2" roughness={0.35} />
    </mesh>
    {[-0.18, -0.06, 0.06, 0.18].map((hx, i) => (
      <mesh key={i} position={[hx, 1.54, 0]}>
        <boxGeometry args={[0.015, 0.1, 0.24]} />
        <meshStandardMaterial color="#9aa3ad" metalness={0.5} />
      </mesh>
    ))}
  </group>
);

export const BEDROOM_FURNITURE = {
  bed_queen: BedQueen,
  bed_single: BedSingle,
  bed_single_white: BedSingleWhite,
  bed_single_floral: BedSingleFloral,
  bed_non_ac_floral: BedNonAcFloral,
  floor_mattress: FloorMattress,
  mezzanine_loft: MezzanineLoft,
  nightstand: Nightstand,
  wardrobe: Wardrobe,
  wardrobe_non_ac_mirror: WardrobeNonAcMirror,
  wood_wardrobe_mirror: WoodWardrobeMirror,
  builtin_wood_closet: BuiltinWoodCloset,
  garment_rack_white: GarmentRackWhite,
};

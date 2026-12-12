"use client";

import React from "react";
import type { FurnitureItem } from "@/types/property";

interface FurnitureMeshProps {
  item: FurnitureItem;
}

export function FurnitureMesh({ item }: FurnitureMeshProps) {
  const rotY = item.rotationY ?? 0;
  const scale = item.scale ?? 1;

  return (
    <group
      position={[item.x, 0, item.z]}
      rotation={[0, rotY, 0]}
      scale={[scale, scale, scale]}
    >
      {renderFurniture(item.kind, item.color)}
    </group>
  );
}

function renderFurniture(kind: FurnitureItem["kind"], customColor?: string) {
  switch (kind) {
    case "bed_queen":
    case "bed_single": {
      const w = kind === "bed_queen" ? 1.55 : 1.08;
      const d = 2.0;
      return (
        <group>
          {/* Wooden bed frame */}
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <boxGeometry args={[w + 0.08, 0.24, d + 0.08]} />
            <meshStandardMaterial color="#8d5e3c" roughness={0.65} />
          </mesh>
          {/* Headboard */}
          <mesh position={[0, 0.56, -d / 2 - 0.02]} castShadow receiveShadow>
            <boxGeometry args={[w + 0.12, 0.92, 0.09]} />
            <meshStandardMaterial color="#7a4f31" roughness={0.6} />
          </mesh>
          {/* Mattress */}
          <mesh position={[0, 0.36, 0.02]} castShadow receiveShadow>
            <boxGeometry args={[w, 0.22, d - 0.02]} />
            <meshStandardMaterial color="#f6f3ee" roughness={0.85} />
          </mesh>
          {/* Blanket / Duvet */}
          <mesh position={[0, 0.39, 0.28]} castShadow receiveShadow>
            <boxGeometry args={[w + 0.04, 0.21, d * 0.65]} />
            <meshStandardMaterial
              color={customColor ?? "#c49a76"}
              roughness={0.9}
            />
          </mesh>
          {/* Pillows */}
          {kind === "bed_queen" ? (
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

    case "wardrobe":
      return (
        <group>
          <mesh position={[0, 1.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.15, 2.04, 0.56]} />
            <meshStandardMaterial color={customColor ?? "#e8e1d5"} roughness={0.55} />
          </mesh>
          {/* Center door seam */}
          <mesh position={[0, 1.02, 0.285]}>
            <boxGeometry args={[0.018, 1.96, 0.01]} />
            <meshStandardMaterial color="#c4b9a8" />
          </mesh>
          {/* Door handles */}
          <mesh position={[-0.08, 1.05, 0.3]}>
            <boxGeometry args={[0.025, 0.26, 0.03]} />
            <meshStandardMaterial color="#49423c" metalness={0.4} roughness={0.4} />
          </mesh>
          <mesh position={[0.08, 1.05, 0.3]}>
            <boxGeometry args={[0.025, 0.26, 0.03]} />
            <meshStandardMaterial color="#49423c" metalness={0.4} roughness={0.4} />
          </mesh>
        </group>
      );

    case "desk_set":
      return (
        <group>
          {/* Tabletop */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.18, 0.05, 0.58]} />
            <meshStandardMaterial color={customColor ?? "#b07c52"} roughness={0.55} />
          </mesh>
          {/* Legs */}
          {[
            [-0.53, 0.36, -0.23],
            [0.53, 0.36, -0.23],
            [-0.53, 0.36, 0.23],
            [0.53, 0.36, 0.23],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.05, 0.72, 0.05]} />
              <meshStandardMaterial color="#2f333a" metalness={0.3} roughness={0.6} />
            </mesh>
          ))}
          {/* Laptop */}
          <mesh position={[-0.1, 0.78, -0.04]} castShadow>
            <boxGeometry args={[0.34, 0.02, 0.23]} />
            <meshStandardMaterial color="#373c44" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh
            position={[-0.1, 0.89, -0.15]}
            rotation={[-0.2, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.34, 0.22, 0.015]} />
            <meshStandardMaterial color="#272b31" metalness={0.5} roughness={0.3} />
          </mesh>
          {/* Desk Lamp */}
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
          {/* Chair */}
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

    case "ac_unit":
      return (
        <group position={[0, 2.38, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.26, 0.22]} />
            <meshStandardMaterial color="#f5f5f5" roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.07, 0.112]}>
            <boxGeometry args={[0.82, 0.04, 0.01]} />
            <meshStandardMaterial color="#cbd2d9" />
          </mesh>
          <mesh position={[0.35, 0.04, 0.113]}>
            <boxGeometry args={[0.05, 0.025, 0.008]} />
            <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={0.8} />
          </mesh>
        </group>
      );

    case "sofa":
      return (
        <group>
          {/* Base & Seat */}
          <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.34, 0.88]} />
            <meshStandardMaterial color={customColor ?? "#d7cbb8"} roughness={0.9} />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, 0.56, -0.34]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.5, 0.22]} />
            <meshStandardMaterial color={customColor ?? "#cfc1ac"} roughness={0.9} />
          </mesh>
          {/* Armrests */}
          <mesh position={[-0.96, 0.44, 0]} castShadow>
            <boxGeometry args={[0.18, 0.36, 0.88]} />
            <meshStandardMaterial color="#c9baa4" roughness={0.9} />
          </mesh>
          <mesh position={[0.96, 0.44, 0]} castShadow>
            <boxGeometry args={[0.18, 0.36, 0.88]} />
            <meshStandardMaterial color="#c9baa4" roughness={0.9} />
          </mesh>
          {/* Accent pillows */}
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

    case "coffee_table":
      return (
        <group>
          <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.95, 0.06, 0.56]} />
            <meshStandardMaterial color={customColor ?? "#9e6d47"} roughness={0.55} />
          </mesh>
          {[
            [-0.4, 0.18, -0.22],
            [0.4, 0.18, -0.22],
            [-0.4, 0.18, 0.22],
            [0.4, 0.18, 0.22],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.05, 0.36, 0.05]} />
              <meshStandardMaterial color="#33373e" />
            </mesh>
          ))}
        </group>
      );

    case "tv_console":
      return (
        <group>
          <mesh position={[0, 0.26, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.6, 0.44, 0.42]} />
            <meshStandardMaterial color={customColor ?? "#8d5e3c"} roughness={0.6} />
          </mesh>
          {/* TV Screen */}
          <mesh position={[0, 0.96, -0.06]} castShadow>
            <boxGeometry args={[1.28, 0.74, 0.04]} />
            <meshStandardMaterial color="#181b20" metalness={0.35} roughness={0.2} />
          </mesh>
          {/* Stand */}
          <mesh position={[0, 0.54, -0.06]}>
            <boxGeometry args={[0.22, 0.14, 0.08]} />
            <meshStandardMaterial color="#2c3037" />
          </mesh>
        </group>
      );

    case "dining_set":
      return (
        <group>
          {/* Table */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.38, 0.06, 0.84]} />
            <meshStandardMaterial color={customColor ?? "#a67249"} roughness={0.55} />
          </mesh>
          {[
            [-0.6, 0.37, -0.34],
            [0.6, 0.37, -0.34],
            [-0.6, 0.37, 0.34],
            [0.6, 0.37, 0.34],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.06, 0.74, 0.06]} />
              <meshStandardMaterial color="#7d5232" />
            </mesh>
          ))}
          {/* 4 Chairs */}
          {[
            [-0.36, -0.56, 0],
            [0.36, -0.56, 0],
            [-0.36, 0.56, Math.PI],
            [0.36, 0.56, Math.PI],
          ].map(([cx, cz, cr], idx) => (
            <group key={idx} position={[cx, 0, cz]} rotation={[0, cr, 0]}>
              <mesh position={[0, 0.43, 0]} castShadow>
                <boxGeometry args={[0.4, 0.05, 0.4]} />
                <meshStandardMaterial color="#e0d6c6" roughness={0.75} />
              </mesh>
              <mesh position={[0, 0.68, -0.18]} castShadow>
                <boxGeometry args={[0.38, 0.46, 0.04]} />
                <meshStandardMaterial color="#8d5e3c" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0.21, 0]}>
                <boxGeometry args={[0.34, 0.42, 0.34]} />
                <meshStandardMaterial color="#8d5e3c" wireframe={false} opacity={0} transparent />
              </mesh>
              {[
                [-0.16, 0.21, -0.16],
                [0.16, 0.21, -0.16],
                [-0.16, 0.21, 0.16],
                [0.16, 0.21, 0.16],
              ].map(([lx, ly, lz], j) => (
                <mesh key={j} position={[lx, ly, lz]}>
                  <boxGeometry args={[0.035, 0.42, 0.035]} />
                  <meshStandardMaterial color="#7a4e2e" />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case "kitchen_counter":
      return (
        <group>
          {/* Base cabinets */}
          <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.3, 0.86, 0.62]} />
            <meshStandardMaterial color={customColor ?? "#ebe5da"} roughness={0.5} />
          </mesh>
          {/* Stone Countertop */}
          <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.34, 0.05, 0.66]} />
            <meshStandardMaterial color="#d4cec4" roughness={0.35} />
          </mesh>
          {/* Sink Basin */}
          <mesh position={[-0.55, 0.908, 0.02]}>
            <boxGeometry args={[0.56, 0.02, 0.4]} />
            <meshStandardMaterial color="#9ea6b0" metalness={0.65} roughness={0.25} />
          </mesh>
          {/* Induction Hob */}
          <mesh position={[0.55, 0.91, 0.02]}>
            <boxGeometry args={[0.62, 0.02, 0.44]} />
            <meshStandardMaterial color="#1f2329" metalness={0.3} roughness={0.2} />
          </mesh>
          {/* Upper Cabinets */}
          <mesh position={[0, 1.82, -0.12]} castShadow>
            <boxGeometry args={[2.28, 0.62, 0.36]} />
            <meshStandardMaterial color="#a4744d" roughness={0.55} />
          </mesh>
        </group>
      );

    case "fridge":
      return (
        <group>
          <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 1.84, 0.68]} />
            <meshStandardMaterial color={customColor ?? "#d7dce2"} metalness={0.35} roughness={0.3} />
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

    case "toilet":
      return (
        <group>
          {/* Tank */}
          <mesh position={[0, 0.56, -0.18]} castShadow>
            <boxGeometry args={[0.38, 0.44, 0.18]} />
            <meshStandardMaterial color="#f8f9fa" roughness={0.2} />
          </mesh>
          {/* Bowl */}
          <mesh position={[0, 0.24, 0.08]} castShadow>
            <cylinderGeometry args={[0.19, 0.15, 0.42, 14]} />
            <meshStandardMaterial color="#f8f9fa" roughness={0.2} />
          </mesh>
        </group>
      );

    case "vanity_sink":
      return (
        <group>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.72, 0.78, 0.44]} />
            <meshStandardMaterial color="#b38862" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.83, 0]}>
            <boxGeometry args={[0.74, 0.05, 0.46]} />
            <meshStandardMaterial color="#f5f5f5" roughness={0.25} />
          </mesh>
          {/* Mirror */}
          <mesh position={[0, 1.45, -0.2]}>
            <boxGeometry args={[0.64, 0.78, 0.03]} />
            <meshStandardMaterial color="#cfdbe6" metalness={0.75} roughness={0.1} />
          </mesh>
        </group>
      );

    case "shower":
      return (
        <group>
          {/* Raised tray */}
          <mesh position={[0, 0.035, 0]} receiveShadow>
            <boxGeometry args={[0.96, 0.07, 0.96]} />
            <meshStandardMaterial color="#dad6ce" roughness={0.5} />
          </mesh>
          {/* Glass screen */}
          <mesh position={[0.47, 1.05, 0]}>
            <boxGeometry args={[0.025, 2.02, 0.94]} />
            <meshStandardMaterial
              color="#c8e1eb"
              transparent
              opacity={0.32}
              roughness={0.1}
              metalness={0.2}
            />
          </mesh>
          {/* Shower rod & head */}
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

    case "plant":
      return (
        <group>
          {/* Ceramic pot */}
          <mesh position={[0, 0.19, 0]} castShadow>
            <cylinderGeometry args={[0.17, 0.13, 0.36, 12]} />
            <meshStandardMaterial color="#c47a56" roughness={0.7} />
          </mesh>
          {/* Foliage clusters */}
          <mesh position={[0, 0.56, 0]} castShadow>
            <dodecahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#3c7350" roughness={0.85} />
          </mesh>
          <mesh position={[0.1, 0.72, 0.05]} castShadow>
            <dodecahedronGeometry args={[0.17, 0]} />
            <meshStandardMaterial color="#4e8c63" roughness={0.85} />
          </mesh>
          <mesh position={[-0.1, 0.68, -0.06]} castShadow>
            <dodecahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#2e5c40" roughness={0.85} />
          </mesh>
        </group>
      );

    case "rug":
      return (
        <mesh position={[0, 0.012, 0]} receiveShadow>
          <boxGeometry args={[1.65, 0.015, 2.15]} />
          <meshStandardMaterial color={customColor ?? "#e2d7c5"} roughness={0.95} />
        </mesh>
      );

    case "patio_set":
      return (
        <group>
          {/* Round bistro table */}
          <mesh position={[0, 0.64, 0]} castShadow>
            <cylinderGeometry args={[0.36, 0.36, 0.04, 16]} />
            <meshStandardMaterial color="#9b6a44" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.64, 10]} />
            <meshStandardMaterial color="#30343b" />
          </mesh>
          {/* Two outdoor chairs */}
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

    case "shoe_rack":
      return (
        <group>
          <mesh position={[0, 0.38, 0]} castShadow>
            <boxGeometry args={[1.05, 0.76, 0.34]} />
            <meshStandardMaterial color={customColor ?? "#966541"} roughness={0.6} />
          </mesh>
        </group>
      );

    case "washing_machine":
      return (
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

    case "mezzanine_loft":
      return (
        <group>
          {/* Steel vertical corner columns */}
          {[
            [-1.12, 1.02, -0.95],
            [1.12, 1.02, -0.95],
            [-1.12, 1.02, 0.95],
            [1.12, 1.02, 0.95],
          ].map(([cx, cy, cz], i) => (
            <mesh key={i} position={[cx, cy, cz]} castShadow>
              <boxGeometry args={[0.08, 2.04, 0.08]} />
              <meshStandardMaterial color="#2a2f36" metalness={0.45} roughness={0.45} />
            </mesh>
          ))}
          {/* Elevated timber mezzanine deck (at Y = 2.04m) */}
          <mesh position={[0, 2.06, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.36, 0.12, 2.02]} />
            <meshStandardMaterial color="#a47148" roughness={0.62} />
          </mesh>
          {/* Safety guardrail along front edge (+Z) */}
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
          {/* Compact loft staircase/ladder on right front (+X, +Z) */}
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
          {/* Loft Mattress & Bedding on top of mezzanine */}
          <mesh position={[-0.22, 2.22, -0.04]} castShadow receiveShadow>
            <boxGeometry args={[1.55, 0.2, 1.85]} />
            <meshStandardMaterial color="#f7f4ef" roughness={0.85} />
          </mesh>
          <mesh position={[-0.22, 2.25, 0.22]} castShadow>
            <boxGeometry args={[1.58, 0.19, 1.22]} />
            <meshStandardMaterial color={customColor ?? "#b8643b"} roughness={0.9} />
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

    case "wall_fan":
      return (
        <group position={[0, 2.15, 0]}>
          <mesh position={[0, 0, -0.06]}>
            <boxGeometry args={[0.16, 0.22, 0.08]} />
            <meshStandardMaterial color="#e5e7eb" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.04, 0.08]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.06, 18]} />
            <meshStandardMaterial color="#cbd5e1" wireframe={false} roughness={0.35} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.04, 0.115]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.02, 12]} />
            <meshStandardMaterial color="#3b82f6" />
          </mesh>
        </group>
      );

    case "drying_rack":
      return (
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

    case "motorbike":
      return (
        <group>
          {/* Wheels */}
          <mesh position={[0, 0.26, 0.56]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.11, 16]} />
            <meshStandardMaterial color="#1f2328" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.26, -0.56]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.25, 0.25, 0.11, 16]} />
            <meshStandardMaterial color="#1f2328" roughness={0.85} />
          </mesh>
          {/* Scooter body */}
          <mesh position={[0, 0.56, -0.08]} castShadow>
            <boxGeometry args={[0.42, 0.34, 1.12]} />
            <meshStandardMaterial color={customColor ?? "#2b3038"} roughness={0.35} metalness={0.3} />
          </mesh>
          {/* Seat */}
          <mesh position={[0, 0.77, -0.22]} castShadow>
            <boxGeometry args={[0.34, 0.12, 0.72]} />
            <meshStandardMaterial color="#27272a" roughness={0.85} />
          </mesh>
          {/* Front fairing & handlebar */}
          <mesh position={[0, 0.82, 0.44]} rotation={[-0.25, 0, 0]} castShadow>
            <boxGeometry args={[0.38, 0.54, 0.24]} />
            <meshStandardMaterial color={customColor ?? "#2b3038"} roughness={0.35} metalness={0.3} />
          </mesh>
          <mesh position={[0, 1.06, 0.36]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.02, 0.02, 0.62, 8]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.6} />
          </mesh>
        </group>
      );

    case "bed_single_white":
      return (
        <group>
          {/* White painted wooden bed frame */}
          <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.02, 0.16, 1.98]} />
            <meshStandardMaterial color="#ecece8" roughness={0.65} />
          </mesh>
          {/* 4 corner legs */}
          {[
            [-0.47, 0.14, -0.95],
            [0.47, 0.14, -0.95],
            [-0.47, 0.14, 0.95],
            [0.47, 0.14, 0.95],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.06, 0.28, 0.06]} />
              <meshStandardMaterial color="#e6e6e2" roughness={0.65} />
            </mesh>
          ))}
          {/* White slatted headboard */}
          <mesh position={[0, 0.56, -0.96]} castShadow>
            <boxGeometry args={[1.04, 0.68, 0.05]} />
            <meshStandardMaterial color="#ededeb" roughness={0.62} />
          </mesh>
          {/* Mattress & pink-floral batik sheet */}
          <mesh position={[0, 0.36, 0.01]} castShadow receiveShadow>
            <boxGeometry args={[0.96, 0.19, 1.9]} />
            <meshStandardMaterial color={customColor ?? "#e14f6c"} roughness={0.88} />
          </mesh>
          {/* Center cream floral batik runner panel */}
          <mesh position={[0, 0.46, 0.15]}>
            <boxGeometry args={[0.62, 0.02, 1.45]} />
            <meshStandardMaterial color="#f3ebd8" roughness={0.9} />
          </mesh>
          {/* Patterned pillow */}
          <mesh position={[0, 0.51, -0.68]} castShadow>
            <boxGeometry args={[0.58, 0.11, 0.34]} />
            <meshStandardMaterial color="#e7d9b5" roughness={0.9} />
          </mesh>
        </group>
      );

    case "floor_mattress":
      return (
        <group>
          {/* Blue floor mat underneath */}
          <mesh position={[0.22, 0.012, 0]} receiveShadow>
            <boxGeometry args={[1.62, 0.015, 2.02]} />
            <meshStandardMaterial color="#255b75" roughness={0.92} />
          </mesh>
          {/* Foam floor mattress */}
          <mesh position={[-0.14, 0.11, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.96, 0.18, 1.9]} />
            <meshStandardMaterial color={customColor ?? "#6e9db5"} roughness={0.9} />
          </mesh>
          {/* Pillow & pink bolster */}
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

    case "sofa_futon":
      return (
        <group>
          {/* Short dark legs */}
          {[
            [-0.68, 0.09, -0.3],
            [0.68, 0.09, -0.3],
            [-0.68, 0.09, 0.3],
            [0.68, 0.09, 0.3],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <cylinderGeometry args={[0.028, 0.022, 0.18, 8]} />
              <meshStandardMaterial color="#25282e" roughness={0.5} />
            </mesh>
          ))}
          {/* Futon seat cushion */}
          <mesh position={[0, 0.26, 0.04]} castShadow receiveShadow>
            <boxGeometry args={[1.55, 0.2, 0.74]} />
            <meshStandardMaterial color={customColor ?? "#6f4e3c"} roughness={0.88} />
          </mesh>
          {/* Slanted tufted backrest */}
          <mesh position={[0, 0.54, -0.26]} rotation={[-0.22, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.55, 0.48, 0.16]} />
            <meshStandardMaterial color={customColor ?? "#684837"} roughness={0.88} />
          </mesh>
          {/* Accent throw pillow */}
          <mesh position={[-0.22, 0.46, -0.08]} rotation={[0.15, 0.12, 0.05]} castShadow>
            <boxGeometry args={[0.36, 0.32, 0.11]} />
            <meshStandardMaterial color="#e6dfd2" roughness={0.9} />
          </mesh>
        </group>
      );

    case "bistro_set_black":
      return (
        <group>
          {/* Small dark woven coffee/side table */}
          <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.62, 0.06, 0.44]} />
            <meshStandardMaterial color="#2d3035" roughness={0.78} />
          </mesh>
          {[
            [-0.27, 0.23, -0.18],
            [0.27, 0.23, -0.18],
            [-0.27, 0.23, 0.18],
            [0.27, 0.23, 0.18],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.045, 0.46, 0.045]} />
              <meshStandardMaterial color="#26292e" roughness={0.75} />
            </mesh>
          ))}
          {/* Tissue box on table */}
          <mesh position={[0.04, 0.53, 0]}>
            <boxGeometry args={[0.16, 0.08, 0.1]} />
            <meshStandardMaterial color="#93c5fd" roughness={0.6} />
          </mesh>
          {/* Two slim black metal bistro chairs */}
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
                <mesh key={j} position={[px, 0.42, -0.14]} castShadow>
                  <cylinderGeometry args={[0.012, 0.012, 0.82, 8]} />
                  <meshStandardMaterial color="#22252b" metalness={0.4} />
                </mesh>
              ))}
              {[-0.12, 0.12].map((px, j) => (
                <mesh key={`f-${j}`} position={[px, 0.22, 0.12]} castShadow>
                  <cylinderGeometry args={[0.012, 0.012, 0.44, 8]} />
                  <meshStandardMaterial color="#22252b" metalness={0.4} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case "woven_table":
      return (
        <group>
          {/* Dark brown woven plastic/rattan table */}
          <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.08, 0.52]} />
            <meshStandardMaterial color="#3c2f2a" roughness={0.8} />
          </mesh>
          {/* Draped off-white table cloth */}
          <mesh position={[0, 0.585, 0]} castShadow>
            <boxGeometry args={[0.82, 0.02, 0.5]} />
            <meshStandardMaterial color="#ece8df" roughness={0.92} />
          </mesh>
          {[
            [-0.37, 0.26, -0.22],
            [0.37, 0.26, -0.22],
            [-0.37, 0.26, 0.22],
            [0.37, 0.26, 0.22],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.05, 0.52, 0.05]} />
              <meshStandardMaterial color="#352924" roughness={0.8} />
            </mesh>
          ))}
          {/* Glass snack jar */}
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

    case "folding_table_batik":
      return (
        <group>
          {/* Slim steel folding legs */}
          {[
            [-0.34, 0.34, -0.22],
            [0.34, 0.34, -0.22],
            [-0.34, 0.34, 0.22],
            [0.34, 0.34, 0.22],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <cylinderGeometry args={[0.012, 0.012, 0.68, 8]} />
              <meshStandardMaterial color="#8a9199" metalness={0.5} roughness={0.35} />
            </mesh>
          ))}
          {/* Draped dark batik cloth tabletop */}
          <mesh position={[0, 0.69, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.8, 0.05, 0.54]} />
            <meshStandardMaterial color={customColor ?? "#263d36"} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.58, 0.26]}>
            <boxGeometry args={[0.8, 0.2, 0.02]} />
            <meshStandardMaterial color={customColor ?? "#263d36"} roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.58, -0.26]}>
            <boxGeometry args={[0.8, 0.2, 0.02]} />
            <meshStandardMaterial color={customColor ?? "#263d36"} roughness={0.88} />
          </mesh>
        </group>
      );

    case "kitchen_plaid_sink":
      return (
        <group>
          {/* Twin slim white metal kitchen frame (sink + prep table) */}
          <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.56, 0.8, 0.5]} />
            <meshStandardMaterial color="#eaeae6" roughness={0.55} />
          </mesh>
          {/* Black-and-white grid/plaid under-sink curtain on front (+Z) */}
          <mesh position={[0, 0.38, 0.254]}>
            <boxGeometry args={[1.48, 0.7, 0.012]} />
            <meshStandardMaterial color="#1d2026" roughness={0.9} />
          </mesh>
          {/* White grid stripes on the curtain */}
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
          {/* Stainless steel sink deck & prep countertop */}
          <mesh position={[0, 0.815, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.58, 0.03, 0.52]} />
            <meshStandardMaterial color="#bcc4cc" metalness={0.55} roughness={0.3} />
          </mesh>
          {/* Recessed sink bowl on right half */}
          <mesh position={[0.36, 0.832, 0.02]}>
            <boxGeometry args={[0.52, 0.015, 0.36]} />
            <meshStandardMaterial color="#87929e" metalness={0.65} roughness={0.25} />
          </mesh>
          {/* Gooseneck chrome faucet */}
          <mesh position={[0.36, 0.96, -0.18]}>
            <cylinderGeometry args={[0.012, 0.014, 0.26, 10]} />
            <meshStandardMaterial color="#cfd6de" metalness={0.8} roughness={0.18} />
          </mesh>
          <mesh position={[0.36, 1.08, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.011, 0.011, 0.16, 10]} />
            <meshStandardMaterial color="#cfd6de" metalness={0.8} roughness={0.18} />
          </mesh>
          {/* Upper wall-mounted white shelf above sink */}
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

    case "wastafel_wall":
      return (
        <group position={[0, 0.82, 0]}>
          {/* Compact white ceramic wall-mounted basin */}
          <mesh position={[0, 0, 0.16]} castShadow receiveShadow>
            <boxGeometry args={[0.46, 0.12, 0.32]} />
            <meshStandardMaterial color="#f6f7f8" roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.062, 0.17]}>
            <boxGeometry args={[0.36, 0.015, 0.22]} />
            <meshStandardMaterial color="#dce2e8" roughness={0.2} />
          </mesh>
          {/* Small chrome tap */}
          <mesh position={[0, 0.12, 0.05]}>
            <cylinderGeometry args={[0.014, 0.016, 0.12, 10]} />
            <meshStandardMaterial color="#d2d8e0" metalness={0.75} roughness={0.2} />
          </mesh>
          {/* White curved U-trap drain pipe underneath */}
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

    case "garment_rack_white":
      return (
        <group>
          {/* 4 tall white tubular uprights */}
          {[
            [-0.31, 0.82, -0.19],
            [0.31, 0.82, -0.19],
            [-0.31, 0.82, 0.19],
            [0.31, 0.82, 0.19],
          ].map(([px, py, pz], i) => (
            <mesh key={i} position={[px, py, pz]} castShadow>
              <cylinderGeometry args={[0.012, 0.012, 1.64, 8]} />
              <meshStandardMaterial color="#f2f2ef" roughness={0.4} />
            </mesh>
          ))}
          {/* 3 lower storage shelves */}
          {[0.14, 0.42, 0.7].map((sy, i) => (
            <mesh key={i} position={[0, sy, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.64, 0.022, 0.4]} />
              <meshStandardMaterial color="#f5f5f2" roughness={0.5} />
            </mesh>
          ))}
          {/* Top hanging bar + wire hangers */}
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

    case "study_desk_compact":
      return (
        <group>
          {/* White rounded tabletop */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.76, 0.035, 0.48]} />
            <meshStandardMaterial color="#f3f3f0" roughness={0.45} />
          </mesh>
          {/* Grey metal under-desk shelf box */}
          <mesh position={[0, 0.64, -0.02]} castShadow>
            <boxGeometry args={[0.66, 0.14, 0.36]} />
            <meshStandardMaterial color="#6e747c" roughness={0.55} />
          </mesh>
          {/* Grey steel legs */}
          {[
            [-0.33, 0.36, -0.2],
            [0.33, 0.36, -0.2],
            [-0.33, 0.36, 0.2],
            [0.33, 0.36, 0.2],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <cylinderGeometry args={[0.014, 0.014, 0.72, 8]} />
              <meshStandardMaterial color="#8d949c" metalness={0.4} roughness={0.4} />
            </mesh>
          ))}
        </group>
      );

    case "shoe_rack_white":
      return (
        <group>
          {[
            [-0.38, 0.23, -0.12],
            [0.38, 0.23, -0.12],
            [-0.38, 0.23, 0.12],
            [0.38, 0.23, 0.12],
          ].map(([px, py, pz], i) => (
            <mesh key={i} position={[px, py, pz]} castShadow>
              <boxGeometry args={[0.022, 0.46, 0.022]} />
              <meshStandardMaterial color="#f0f0ec" roughness={0.45} />
            </mesh>
          ))}
          {[0.14, 0.38].map((sy, i) => (
            <mesh key={i} position={[0, sy, 0]} castShadow>
              <boxGeometry args={[0.78, 0.022, 0.26]} />
              <meshStandardMaterial color="#f3f3ef" roughness={0.5} />
            </mesh>
          ))}
        </group>
      );

    case "metal_shelf_rack":
      return (
        <group>
          {/* Galvanized slotted-angle steel uprights */}
          {[
            [-0.46, 0.84, -0.2],
            [0.46, 0.84, -0.2],
            [-0.46, 0.84, 0.2],
            [0.46, 0.84, 0.2],
          ].map(([px, py, pz], i) => (
            <mesh key={i} position={[px, py, pz]} castShadow>
              <boxGeometry args={[0.032, 1.68, 0.032]} />
              <meshStandardMaterial color="#969ea8" metalness={0.55} roughness={0.4} />
            </mesh>
          ))}
          {/* 4 timber/MDF shelf boards */}
          {[0.12, 0.62, 1.12, 1.62].map((sy, i) => (
            <mesh key={i} position={[0, sy, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.94, 0.028, 0.42]} />
              <meshStandardMaterial color="#b09c82" roughness={0.75} />
            </mesh>
          ))}
          {/* Storage basket on middle shelf */}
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

    case "wall_shelf":
      return (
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

    case "wall_art_trio":
      return (
        <group position={[0, 1.55, 0]}>
          {[
            [-0.42, 0.18, "#d49a6a"],
            [0.0, 0.06, "#c98b5b"],
            [0.42, -0.1, "#9aa9c4"],
          ].map(([ax, ay, accent], i) => (
            <group key={i} position={[ax as number, ay as number, 0.02]}>
              <mesh castShadow>
                <boxGeometry args={[0.2, 0.32, 0.02]} />
                <meshStandardMaterial color="#1e2228" roughness={0.5} />
              </mesh>
              <mesh position={[0, 0, 0.012]}>
                <boxGeometry args={[0.14, 0.22, 0.005]} />
                <meshStandardMaterial color={accent as string} roughness={0.7} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case "outdoor_toilet_shed":
      return (
        <group>
          {/* Compact concrete wet-bathroom shed in back yard (1.25m x 1.35m) */}
          {/* Back wall (-Z) */}
          <mesh position={[0, 1.02, -0.64]} castShadow receiveShadow>
            <boxGeometry args={[1.25, 2.04, 0.1]} />
            <meshStandardMaterial color="#deddd7" roughness={0.88} />
          </mesh>
          {/* Left wall (-X) */}
          <mesh position={[-0.58, 1.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.1, 2.04, 1.32]} />
            <meshStandardMaterial color="#c4c3bd" roughness={0.9} />
          </mesh>
          {/* Right wall (+X) */}
          <mesh position={[0.58, 1.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.1, 2.04, 1.32]} />
            <meshStandardMaterial color="#e2e1db" roughness={0.88} />
          </mesh>
          {/* Sloped dark corrugated metal roof */}
          <mesh position={[0, 2.12, 0.02]} rotation={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[1.48, 0.05, 1.52]} />
            <meshStandardMaterial color="#3c4249" metalness={0.45} roughness={0.55} />
          </mesh>
          {/* Dark polycarbonate/wood-framed door slightly ajar on front (+Z) */}
          <group position={[-0.48, 0, 0.64]} rotation={[0, -0.45, 0]}>
            <mesh position={[0.42, 0.96, 0]} castShadow>
              <boxGeometry args={[0.84, 1.9, 0.04]} />
              <meshStandardMaterial color="#2a241f" roughness={0.55} />
            </mesh>
          </group>
          {/* Raised tiled plinth + Blue ceramic squat toilet (kloset jongkok) */}
          <mesh position={[0, 0.12, -0.22]} receiveShadow>
            <boxGeometry args={[0.96, 0.24, 0.72]} />
            <meshStandardMaterial color="#d8d6cf" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.25, -0.22]}>
            <boxGeometry args={[0.42, 0.04, 0.52]} />
            <meshStandardMaterial color="#4b89b8" roughness={0.25} />
          </mesh>
          {/* Wall tap with red valve handle */}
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

    case "bed_non_ac_floral":
      return (
        <group>
          {/* White upholstered divan base (03-foto.jpg) */}
          <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.04, 0.28, 1.98]} />
            <meshStandardMaterial color="#e8e5de" roughness={0.82} />
          </mesh>
          {/* Dark charcoal-grey tufted faux-leather headboard (03-foto.jpg) */}
          <group position={[0, 0.68, -0.99]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.08, 0.88, 0.08]} />
              <meshStandardMaterial color="#3c444e" roughness={0.55} />
            </mesh>
            {/* Tufted grid seam lines */}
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
          {/* Spring mattress with cheerful yellow floral bedsheet (01-foto & 03-foto) */}
          <mesh position={[0, 0.38, 0.01]} castShadow receiveShadow>
            <boxGeometry args={[1.02, 0.22, 1.92]} />
            <meshStandardMaterial color={customColor ?? "#dfd06a"} roughness={0.88} />
          </mesh>
          {/* Subtle pink/green floral motif accents & colorful striped side drape */}
          {[
            [-0.24, 0.492, -0.18, "#d95b7a"],
            [0.22, 0.492, 0.22, "#d95b7a"],
            [-0.18, 0.492, 0.56, "#4d9150"],
            [0.24, 0.492, 0.68, "#d95b7a"],
          ].map(([fx, fy, fz, col], i) => (
            <mesh key={`fl-${i}`} position={[fx as number, fy as number, fz as number]}>
              <boxGeometry args={[0.14, 0.006, 0.14]} />
              <meshStandardMaterial color={col as string} roughness={0.9} />
            </mesh>
          ))}
          <mesh position={[-0.515, 0.31, 0.05]}>
            <boxGeometry args={[0.015, 0.16, 1.82]} />
            <meshStandardMaterial color="#d4625a" roughness={0.9} />
          </mesh>
          {/* Matching yellow floral pillow */}
          <mesh position={[0, 0.54, -0.7]} castShadow>
            <boxGeometry args={[0.64, 0.12, 0.34]} />
            <meshStandardMaterial color="#e4d672" roughness={0.9} />
          </mesh>
          {/* Woven palm-rib broom (sapu lidi) resting on foot of bed (01 & 03) */}
          <mesh position={[0.08, 0.505, 0.58]} rotation={[0, 0.55, Math.PI / 2]}>
            <cylinderGeometry args={[0.022, 0.042, 0.66, 8]} />
            <meshStandardMaterial color="#876645" roughness={0.92} />
          </mesh>
        </group>
      );

    case "wardrobe_non_ac_mirror":
      return (
        <group>
          {/* Tall 2-door glossy honey-brown wooden wardrobe (01-foto & 03-foto) */}
          <mesh position={[0, 0.96, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.98, 1.92, 0.5]} />
            <meshStandardMaterial color="#9c622e" roughness={0.42} />
          </mesh>
          {/* Decorative molded cornice crown top */}
          <mesh position={[0, 1.94, 0.02]} castShadow>
            <boxGeometry args={[1.04, 0.06, 0.55]} />
            <meshStandardMaterial color="#875223" roughness={0.45} />
          </mesh>
          {/* Center vertical door seam */}
          <mesh position={[0, 0.96, 0.254]}>
            <boxGeometry args={[0.015, 1.84, 0.008]} />
            <meshStandardMaterial color="#5c3616" />
          </mesh>
          {/* Tall arched mirror panel on left door (03-foto.jpg) */}
          <mesh position={[-0.24, 1.18, 0.256]}>
            <boxGeometry args={[0.32, 1.14, 0.01]} />
            <meshStandardMaterial color="#cfdbe6" metalness={0.82} roughness={0.08} />
          </mesh>
          {/* Raised wood panel trim on right door */}
          <mesh position={[0.24, 1.0, 0.255]}>
            <boxGeometry args={[0.32, 1.48, 0.012]} />
            <meshStandardMaterial color="#ad6e35" roughness={0.45} />
          </mesh>
          {/* Twin gold/brass vertical handles & locks */}
          {[-0.065, 0.065].map((hx, i) => (
            <group key={`wh-${i}`} position={[hx, 0.98, 0.27]}>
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

    case "desk_batik_swivel":
      return (
        <group>
          {/* Study desk with white-painted legs (03-foto.jpg) */}
          {[
            [-0.44, 0.36, -0.22],
            [0.44, 0.36, -0.22],
            [-0.44, 0.36, 0.22],
            [0.44, 0.36, 0.22],
          ].map(([lx, ly, lz], i) => (
            <mesh key={`dl-${i}`} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.05, 0.72, 0.05]} />
              <meshStandardMaterial color="#e8e8e4" roughness={0.6} />
            </mesh>
          ))}
          {/* Red-maroon & cream geometric batik tablecloth draped over tabletop */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.96, 0.045, 0.52]} />
            <meshStandardMaterial color="#9a444d" roughness={0.88} />
          </mesh>
          <mesh position={[0, 0.766, 0]}>
            <boxGeometry args={[0.76, 0.008, 0.34]} />
            <meshStandardMaterial color="#d9c69e" roughness={0.9} />
          </mesh>
          {/* Draped cloth overhang skirts */}
          <mesh position={[0, 0.63, 0.255]}>
            <boxGeometry args={[0.96, 0.2, 0.018]} />
            <meshStandardMaterial color="#8c3b44" roughness={0.9} />
          </mesh>
          <mesh position={[-0.475, 0.63, 0]}>
            <boxGeometry args={[0.018, 0.2, 0.52]} />
            <meshStandardMaterial color="#8c3b44" roughness={0.9} />
          </mesh>
          <mesh position={[0.475, 0.63, 0]}>
            <boxGeometry args={[0.018, 0.2, 0.52]} />
            <meshStandardMaterial color="#8c3b44" roughness={0.9} />
          </mesh>

          {/* Black 5-wheel swivel office chair (03-foto.jpg) */}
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
                key={`leg-${i}`}
                position={[Math.sin(ang) * 0.14, 0.05, Math.cos(ang) * 0.14]}
                rotation={[0, ang, 0]}
              >
                <boxGeometry args={[0.032, 0.032, 0.28]} />
                <meshStandardMaterial color="#1a1d22" roughness={0.5} />
              </mesh>
            ))}
          </group>

          {/* White 5-peg coat-hook rail & wire hanger on wall above desk (03-foto.jpg) */}
          <group position={[-0.08, 1.56, -0.25]}>
            <mesh>
              <boxGeometry args={[0.48, 0.045, 0.022]} />
              <meshStandardMaterial color="#ecece8" roughness={0.5} />
            </mesh>
            {[-0.18, -0.09, 0, 0.09, 0.18].map((px, i) => (
              <mesh key={`peg-${i}`} position={[px, -0.025, 0.028]}>
                <boxGeometry args={[0.018, 0.04, 0.035]} />
                <meshStandardMaterial color="#cfd5dc" metalness={0.5} />
              </mesh>
            ))}
            {/* Triangular wire clothes hanger on left peg */}
            <mesh position={[-0.18, -0.14, 0.032]}>
              <boxGeometry args={[0.34, 0.012, 0.012]} />
              <meshStandardMaterial color="#9aa3ad" metalness={0.6} />
            </mesh>
          </group>
        </group>
      );

    case "dining_non_ac_floral":
      return (
        <group>
          {/* Dark brown wooden 4-seat dining table with draped beige floral tablecloth & glass top (02-foto.jpg) */}
          {[
            [-0.4, 0.37, -0.68],
            [0.4, 0.37, -0.68],
            [-0.4, 0.37, 0.68],
            [0.4, 0.37, 0.68],
          ].map(([lx, ly, lz], i) => (
            <mesh key={`dtl-${i}`} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.065, 0.74, 0.065]} />
              <meshStandardMaterial color="#2a1b14" roughness={0.6} />
            </mesh>
          ))}
          {/* Beige/cream tablecloth top */}
          <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.92, 0.045, 1.52]} />
            <meshStandardMaterial color="#cbbe9f" roughness={0.88} />
          </mesh>
          {/* Draped tablecloth skirts */}
          <mesh position={[0, 0.64, 0.755]}>
            <boxGeometry args={[0.92, 0.22, 0.018]} />
            <meshStandardMaterial color="#c2b494" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.64, -0.755]}>
            <boxGeometry args={[0.92, 0.22, 0.018]} />
            <meshStandardMaterial color="#c2b494" roughness={0.9} />
          </mesh>
          <mesh position={[-0.455, 0.64, 0]}>
            <boxGeometry args={[0.018, 0.22, 1.52]} />
            <meshStandardMaterial color="#c2b494" roughness={0.9} />
          </mesh>
          <mesh position={[0.455, 0.64, 0]}>
            <boxGeometry args={[0.018, 0.22, 1.52]} />
            <meshStandardMaterial color="#c2b494" roughness={0.9} />
          </mesh>
          {/* Rose-floral center tablecloth accents */}
          {[-0.36, 0.26].map((fz, i) => (
            <mesh key={`df-${i}`} position={[0, 0.775, fz]}>
              <boxGeometry args={[0.38, 0.006, 0.28]} />
              <meshStandardMaterial color="#b9675d" roughness={0.85} />
            </mesh>
          ))}
          {/* Clear protective glass sheet over tablecloth */}
          <mesh position={[0, 0.782, 0]}>
            <boxGeometry args={[0.9, 0.012, 1.5]} />
            <meshStandardMaterial
              color="#d7ece6"
              transparent
              opacity={0.32}
              roughness={0.08}
              metalness={0.22}
            />
          </mesh>

          {/* 4 dark wooden dining chairs (2 on West -X side, 2 on East +X side) */}
          {[
            [-0.56, -0.34, Math.PI / 2],
            [-0.56, 0.34, Math.PI / 2],
            [0.56, -0.34, -Math.PI / 2],
            [0.56, 0.34, -Math.PI / 2],
          ].map(([cx, cz, cr], idx) => (
            <group key={`dc-${idx}`} position={[cx, 0, cz]} rotation={[0, cr, 0]}>
              <mesh position={[0, 0.44, 0]} castShadow>
                <boxGeometry args={[0.42, 0.055, 0.42]} />
                <meshStandardMaterial color="#4a3126" roughness={0.75} />
              </mesh>
              <mesh position={[0, 0.73, -0.18]} castShadow>
                <boxGeometry args={[0.4, 0.48, 0.05]} />
                <meshStandardMaterial color="#4f3529" roughness={0.75} />
              </mesh>
              {[
                [-0.17, 0.22, -0.17],
                [0.17, 0.22, -0.17],
                [-0.17, 0.22, 0.17],
                [0.17, 0.22, 0.17],
              ].map(([lx, ly, lz], j) => (
                <mesh key={j} position={[lx, ly, lz]} castShadow>
                  <boxGeometry args={[0.04, 0.44, 0.04]} />
                  <meshStandardMaterial color="#2a1b14" roughness={0.6} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case "kitchen_non_ac_tiled":
      return (
        <group>
          {/* Back White-Tiled Sink Masonry Counter under Stairs (01-foto & 02-foto) */}
          <group position={[0.42, 0, -0.18]}>
            <mesh position={[0, 0.41, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.18, 0.82, 0.56]} />
              <meshStandardMaterial color="#eceee9" roughness={0.38} />
            </mesh>
            {/* Subtle white ceramic tile grid lines on East & Front faces */}
            {[0.2, 0.4, 0.6].map((ty, i) => (
              <mesh key={`tg-${i}`} position={[0.592, ty, 0]}>
                <boxGeometry args={[0.004, 0.008, 0.55]} />
                <meshStandardMaterial color="#b4bab6" />
              </mesh>
            ))}
            {/* Maroon / burgundy under-sink fabric curtain on front (+Z) */}
            <mesh position={[0.02, 0.36, 0.286]}>
              <boxGeometry args={[0.78, 0.64, 0.016]} />
              <meshStandardMaterial color="#7d2234" roughness={0.92} />
            </mesh>
            {/* Recessed sink basin & wall faucet */}
            <mesh position={[0.08, 0.826, 0]}>
              <boxGeometry args={[0.56, 0.015, 0.38]} />
              <meshStandardMaterial color="#adb5bd" metalness={0.55} roughness={0.28} />
            </mesh>
            <mesh position={[0.08, 0.96, -0.22]}>
              <cylinderGeometry args={[0.012, 0.014, 0.24, 10]} />
              <meshStandardMaterial color="#d0d7de" metalness={0.78} roughness={0.2} />
            </mesh>
            {/* Wall-mounted hanging dish cabinet with sage-green curtains & jars on top (02-foto.jpg) */}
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
                <mesh key={`jar-${i}`} position={[jx, 0.28, 0]}>
                  <cylinderGeometry args={[0.045, 0.045, 0.12, 10]} />
                  <meshStandardMaterial color={i % 2 === 0 ? "#d97757" : "#d4d8dd"} roughness={0.35} />
                </mesh>
              ))}
            </group>
          </group>

          {/* Left White-Tiled Stove Counter + 2-Burner Gas Stove (02-foto.jpg) */}
          <group position={[-0.68, 0, 0.28]}>
            <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.92, 0.72, 0.54]} />
              <meshStandardMaterial color="#e8eae5" roughness={0.42} />
            </mesh>
            {/* 2-burner stainless/black gas stove */}
            <mesh position={[0, 0.77, 0]} castShadow>
              <boxGeometry args={[0.72, 0.1, 0.4]} />
              <meshStandardMaterial color="#c9cfd6" metalness={0.5} roughness={0.35} />
            </mesh>
            {[-0.18, 0.18].map((bx, i) => (
              <mesh key={`brn-${i}`} position={[bx, 0.828, 0]}>
                <cylinderGeometry args={[0.1, 0.1, 0.018, 14]} />
                <meshStandardMaterial color="#1f2329" roughness={0.5} />
              </mesh>
            ))}
            {/* Green 3kg LPG Gas Cylinder (tabung gas melon) tucked beside stove base (02-foto.jpg) */}
            <group position={[-0.62, 0, 0.05]}>
              <mesh position={[0, 0.22, 0]} castShadow>
                <cylinderGeometry args={[0.135, 0.135, 0.34, 14]} />
                <meshStandardMaterial color="#6ea565" roughness={0.48} metalness={0.22} />
              </mesh>
              <mesh position={[0, 0.42, 0]}>
                <cylinderGeometry args={[0.07, 0.085, 0.08, 12]} />
                <meshStandardMaterial color="#6ea565" roughness={0.48} metalness={0.22} />
              </mesh>
            </group>
          </group>
        </group>
      );

    case "kwh_meters_non_ac":
      return (
        <group>
          {/* Twin sub-kWh electricity meters mounted high on hall wall between rooms (02-foto.jpg) */}
          {[-0.36, 0.36].map((mx, i) => (
            <group key={`kwh-${i}`} position={[mx, 2.08, 0.06]}>
              <mesh castShadow>
                <boxGeometry args={[0.16, 0.24, 0.11]} />
                <meshStandardMaterial color="#d4d7dc" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.03, 0.058]}>
                <boxGeometry args={[0.1, 0.08, 0.01]} />
                <meshStandardMaterial color="#252930" roughness={0.25} />
              </mesh>
            </group>
          ))}
          {/* Curved dark conduit wire linking the two kWh meters */}
          <mesh position={[0, 2.22, 0.03]}>
            <boxGeometry args={[0.74, 0.02, 0.02]} />
            <meshStandardMaterial color="#2a2e35" roughness={0.7} />
          </mesh>
          {/* Twin ivory wall light switch plates below */}
          {[-0.1, 0.08].map((sx, i) => (
            <mesh key={`sw-${i}`} position={[sx, 1.46, 0.02]}>
              <boxGeometry args={[0.09, 0.09, 0.02]} />
              <meshStandardMaterial color="#ecebe4" roughness={0.5} />
            </mesh>
          ))}
        </group>
      );

    // =========================================================================
    // KOST ACHMAD RAIHAN — TIPE AC (PHOTO-ACCURATE FURNITURE FROM public/kost-ac)
    // =========================================================================
    case "bed_single_floral":
      return (
        <group>
          {/* Brown wooden single bed frame & 4 corner legs (01 & 03) */}
          <mesh position={[0, 0.24, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.02, 0.14, 1.98]} />
            <meshStandardMaterial color="#7a4528" roughness={0.62} />
          </mesh>
          {[
            [-0.47, 0.14, -0.95],
            [0.47, 0.14, -0.95],
            [-0.47, 0.14, 0.95],
            [0.47, 0.14, 0.95],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.06, 0.28, 0.06]} />
              <meshStandardMaterial color="#683920" roughness={0.65} />
            </mesh>
          ))}
          {/* Mattress draped with light-blue floral/leaf bedsheet (03-foto-kamar.jpg) */}
          <mesh position={[0, 0.39, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.98, 0.18, 1.92]} />
            <meshStandardMaterial color={customColor ?? "#769db8"} roughness={0.88} />
          </mesh>
          {/* Yellow & coral-red floral leaf pattern accents across sheet */}
          {[
            [-0.22, 0.483, -0.25, "#dfc84a"],
            [0.2, 0.483, 0.15, "#d4c14a"],
            [-0.18, 0.483, 0.52, "#c95b49"],
            [0.18, 0.483, -0.45, "#c95b49"],
            [0.02, 0.483, 0.32, "#e0cf56"],
          ].map(([fx, fy, fz, col], idx) => (
            <mesh key={idx} position={[fx as number, fy as number, fz as number]}>
              <boxGeometry args={[0.18, 0.008, 0.22]} />
              <meshStandardMaterial color={col as string} roughness={0.9} />
            </mesh>
          ))}
          {/* Matching blue floral pillow */}
          <mesh position={[0.04, 0.54, -0.68]} rotation={[0.08, 0.05, 0]} castShadow>
            <boxGeometry args={[0.56, 0.13, 0.34]} />
            <meshStandardMaterial color="#6d95b0" roughness={0.9} />
          </mesh>
          {/* Matching blue floral bolster (guling) */}
          <mesh
            position={[-0.08, 0.55, -0.34]}
            rotation={[0, 0.12, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.095, 0.095, 0.72, 12]} />
            <meshStandardMaterial color="#7da5bf" roughness={0.9} />
          </mesh>
        </group>
      );

    case "table_teal_orange":
      return (
        <group>
          {/* Rustic teal-green painted wooden side desk/cabinet (01 & 03) */}
          <mesh position={[0, 0.32, -0.21]} castShadow receiveShadow>
            <boxGeometry args={[0.84, 0.64, 0.04]} />
            <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
          </mesh>
          <mesh position={[-0.4, 0.32, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.05, 0.64, 0.46]} />
            <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
          </mesh>
          <mesh position={[0.4, 0.32, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.05, 0.64, 0.46]} />
            <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
          </mesh>
          <mesh position={[0, 0.32, 0]} castShadow>
            <boxGeometry args={[0.04, 0.62, 0.42]} />
            <meshStandardMaterial color="#367270" roughness={0.78} />
          </mesh>
          <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.88, 0.045, 0.48]} />
            <meshStandardMaterial color="#3c7d7b" roughness={0.75} />
          </mesh>
          {/* Bright orange-red cloth cover draped over tabletop (01 & 03) */}
          <mesh position={[0, 0.65, 0]} castShadow>
            <boxGeometry args={[0.9, 0.018, 0.5]} />
            <meshStandardMaterial color="#dc5430" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.57, 0.252]}>
            <boxGeometry args={[0.9, 0.16, 0.014]} />
            <meshStandardMaterial color="#d44d2a" roughness={0.9} />
          </mesh>
          {/* Folded yellow/green cloth resting on top */}
          <mesh position={[0.16, 0.69, -0.02]} castShadow>
            <boxGeometry args={[0.28, 0.065, 0.22]} />
            <meshStandardMaterial color="#bfa12c" roughness={0.9} />
          </mesh>
        </group>
      );

    case "builtin_wood_closet":
      return (
        <group>
          {/* Tall varnished built-in wooden wall cabinet (01-foto-bangunan.jpg) */}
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
          {/* Hanging white vertical curtain & rod next to closet (01-foto-bangunan.jpg) */}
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

    case "ceiling_fan_white":
      return (
        <group position={[0, 2.78, 0]}>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.04, 12]} />
            <meshStandardMaterial color="#f1f1ed" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.24, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.52, 8]} />
            <meshStandardMaterial color="#e8e6e0" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.52, 0]} castShadow>
            <cylinderGeometry args={[0.085, 0.11, 0.09, 14]} />
            <meshStandardMaterial color="#f3f2ec" roughness={0.42} />
          </mesh>
          {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((ang, i) => (
            <group key={i} position={[0, -0.52, 0]} rotation={[0, ang, 0]}>
              <mesh position={[0.24, 0, 0]} rotation={[0.14, 0, 0]} castShadow>
                <boxGeometry args={[0.38, 0.014, 0.095]} />
                <meshStandardMaterial color="#ebe6d8" roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      );

    case "dining_set_floral":
      return (
        <group>
          {/* Dark brown wooden 4-seat dining table (02-foto-bangunan.jpg) */}
          <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.44, 0.06, 0.88]} />
            <meshStandardMaterial color="#3b261c" roughness={0.55} />
          </mesh>
          {[
            [-0.64, 0.37, -0.36],
            [0.64, 0.37, -0.36],
            [-0.64, 0.37, 0.36],
            [0.64, 0.37, 0.36],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.07, 0.74, 0.07]} />
              <meshStandardMaterial color="#2e1d15" roughness={0.6} />
            </mesh>
          ))}
          <mesh position={[0, 0.774, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.48, 0.014, 0.92]} />
            <meshStandardMaterial color="#c9ba9e" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.65, 0.46]}>
            <boxGeometry args={[1.48, 0.24, 0.014]} />
            <meshStandardMaterial color="#c2b294" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.65, -0.46]}>
            <boxGeometry args={[1.48, 0.24, 0.014]} />
            <meshStandardMaterial color="#c2b294" roughness={0.9} />
          </mesh>
          <mesh position={[-0.74, 0.65, 0]}>
            <boxGeometry args={[0.014, 0.24, 0.92]} />
            <meshStandardMaterial color="#c2b294" roughness={0.9} />
          </mesh>
          <mesh position={[0.74, 0.65, 0]}>
            <boxGeometry args={[0.014, 0.24, 0.92]} />
            <meshStandardMaterial color="#c2b294" roughness={0.9} />
          </mesh>
          {[
            [-0.36, 0.783, -0.1],
            [0.04, 0.783, 0.08],
            [0.38, 0.783, -0.06],
          ].map(([fx, fy, fz], i) => (
            <mesh key={i} position={[fx, fy, fz]}>
              <boxGeometry args={[0.2, 0.005, 0.16]} />
              <meshStandardMaterial color="#a8433c" roughness={0.85} />
            </mesh>
          ))}
          <mesh position={[0, 0.79, 0]}>
            <boxGeometry args={[1.42, 0.012, 0.86]} />
            <meshStandardMaterial
              color="#d8ebe6"
              transparent
              opacity={0.34}
              roughness={0.08}
              metalness={0.25}
            />
          </mesh>
          {[
            [-0.36, -0.58, 0],
            [0.36, -0.58, 0],
            [-0.36, 0.58, Math.PI],
            [0.36, 0.58, Math.PI],
          ].map(([cx, cz, cr], idx) => (
            <group key={idx} position={[cx, 0, cz]} rotation={[0, cr, 0]}>
              <mesh position={[0, 0.44, 0]} castShadow>
                <boxGeometry args={[0.42, 0.055, 0.42]} />
                <meshStandardMaterial color="#4a3126" roughness={0.78} />
              </mesh>
              <mesh position={[0, 0.72, -0.19]} castShadow>
                <boxGeometry args={[0.4, 0.46, 0.05]} />
                <meshStandardMaterial color="#4a3126" roughness={0.75} />
              </mesh>
              {[
                [-0.17, 0.22, -0.17],
                [0.17, 0.22, -0.17],
                [-0.17, 0.22, 0.17],
                [0.17, 0.22, 0.17],
              ].map(([lx, ly, lz], j) => (
                <mesh key={j} position={[lx, ly, lz]} castShadow>
                  <boxGeometry args={[0.04, 0.44, 0.04]} />
                  <meshStandardMaterial color="#2a1b14" roughness={0.6} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      );

    case "understair_kitchenette":
      return (
        <group>
          {/* Under-stair kitchenette nook from 02-foto-bangunan.jpg */}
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
          <group position={[-0.68, 0.2, 0.32]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.13, 0.13, 0.34, 14]} />
              <meshStandardMaterial color="#6e9144" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.075, 0.09, 0.07, 12]} />
              <meshStandardMaterial color="#60803a" roughness={0.55} />
            </mesh>
          </group>
          <mesh position={[0.42, 0.76, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.08, 0.52]} />
            <meshStandardMaterial color="#ecece8" roughness={0.38} />
          </mesh>
          <mesh position={[0.06, 0.38, 0]} castShadow>
            <boxGeometry args={[0.08, 0.74, 0.5]} />
            <meshStandardMaterial color="#e5e5e1" roughness={0.5} />
          </mesh>
          <mesh position={[0.77, 0.38, 0]} castShadow>
            <boxGeometry args={[0.08, 0.74, 0.5]} />
            <meshStandardMaterial color="#e5e5e1" roughness={0.5} />
          </mesh>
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

    case "kost_kitchen_lpg":
      return (
        <group>
          {/* Iconic Back Kitchen White-Tiled Open-Leg Masonry Counter (01 & 06-foto-lainnya.jpg) */}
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
            <group key={`lpg-${i}`} position={[gx, 0.2, 0.06]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.13, 0.13, 0.34, 14]} />
                <meshStandardMaterial color="#769648" roughness={0.52} />
              </mesh>
              <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.075, 0.095, 0.07, 12]} />
                <meshStandardMaterial color="#67853d" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.25, 0]}>
                <cylinderGeometry args={[0.032, 0.032, 0.04, 10]} />
                <meshStandardMaterial color={i === 2 ? "#2b7ca8" : "#b83b32"} roughness={0.4} />
              </mesh>
            </group>
          ))}
          {[-0.68, -0.28].map((sx, i) => (
            <group key={`st-${i}`} position={[sx, 0.85, 0.02]}>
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
            {[
              [-0.19, 0.28, -0.14],
              [0.19, 0.28, -0.14],
              [-0.19, 0.28, 0.14],
              [0.19, 0.28, 0.14],
            ].map(([px, py, pz], i) => (
              <mesh key={i} position={[px, py, pz]} castShadow>
                <boxGeometry args={[0.028, 0.56, 0.028]} />
                <meshStandardMaterial color="#7ac482" roughness={0.48} />
              </mesh>
            ))}
            {[0.06, 0.28, 0.52].map((sy, i) => (
              <mesh key={i} position={[0, sy, 0]} castShadow>
                <boxGeometry args={[0.42, 0.045, 0.32]} />
                <meshStandardMaterial color="#87cf8f" roughness={0.48} />
              </mesh>
            ))}
          </group>
          {[-0.08, 0.26].map((px, i) => (
            <mesh key={`pan-${i}`} position={[px, 1.56, -0.23]} rotation={[Math.PI / 2, 0, 0]} castShadow>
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

    case "wood_wardrobe_mirror":
      return (
        <group>
          {/* Tall varnished brown 2-door wooden wardrobe with mirror & rolled blue mat on top (01 & 06) */}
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

    case "kwh_meters":
      return (
        <group>
          {[-0.22, 0.22].map((mx, i) => (
            <group key={i} position={[mx, 2.02, 0.05]}>
              <mesh castShadow>
                <boxGeometry args={[0.16, 0.22, 0.09]} />
                <meshStandardMaterial color="#d8dce0" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.02, 0.048]}>
                <boxGeometry args={[0.11, 0.09, 0.02]} />
                <meshStandardMaterial color="#22262c" roughness={0.25} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, 2.1, 0.03]}>
            <boxGeometry args={[0.42, 0.02, 0.02]} />
            <meshStandardMaterial color="#555b63" roughness={0.7} />
          </mesh>
          <mesh position={[0, 1.42, 0.025]}>
            <boxGeometry args={[0.16, 0.085, 0.025]} />
            <meshStandardMaterial color="#eae8e0" roughness={0.5} />
          </mesh>
        </group>
      );

    case "doormat_striped":
      return (
        <group>
          <mesh position={[0, 0.008, 0]} receiveShadow>
            <boxGeometry args={[0.56, 0.012, 0.36]} />
            <meshStandardMaterial color={customColor ?? "#2b8274"} roughness={0.95} />
          </mesh>
          <mesh position={[-0.14, 0.015, 0]}>
            <boxGeometry args={[0.14, 0.005, 0.35]} />
            <meshStandardMaterial color="#c94f78" roughness={0.95} />
          </mesh>
          <mesh position={[0.16, 0.015, 0]}>
            <boxGeometry args={[0.14, 0.005, 0.35]} />
            <meshStandardMaterial color="#c94f78" roughness={0.95} />
          </mesh>
        </group>
      );

    case "bookshelf": {
      const wood = customColor ?? "#8c5f3d";
      return (
        <group>
          {/* Side frames */}
          <mesh position={[-0.43, 0.92, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.04, 1.84, 0.34]} />
            <meshStandardMaterial color={wood} roughness={0.62} />
          </mesh>
          <mesh position={[0.43, 0.92, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.04, 1.84, 0.34]} />
            <meshStandardMaterial color={wood} roughness={0.62} />
          </mesh>
          {/* Back panel */}
          <mesh position={[0, 0.92, -0.155]} receiveShadow>
            <boxGeometry args={[0.88, 1.82, 0.02]} />
            <meshStandardMaterial color="#724c30" roughness={0.7} />
          </mesh>
          {/* 5 Horizontal shelves */}
          {[0.08, 0.48, 0.9, 1.32, 1.82].map((sy, idx) => (
            <mesh key={idx} position={[0, sy, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.84, 0.035, 0.32]} />
              <meshStandardMaterial color={wood} roughness={0.58} />
            </mesh>
          ))}
          {/* Stylized book rows */}
          <mesh position={[-0.2, 0.62, 0.01]} castShadow>
            <boxGeometry args={[0.26, 0.24, 0.2]} />
            <meshStandardMaterial color="#3b5e4c" roughness={0.85} />
          </mesh>
          <mesh position={[0.16, 0.6, 0.02]} castShadow>
            <boxGeometry args={[0.24, 0.2, 0.19]} />
            <meshStandardMaterial color="#b45a3a" roughness={0.85} />
          </mesh>
          <mesh position={[-0.1, 1.04, 0.01]} castShadow>
            <boxGeometry args={[0.34, 0.24, 0.2]} />
            <meshStandardMaterial color="#d4c6af" roughness={0.85} />
          </mesh>
          <mesh position={[0.22, 1.02, 0.02]} castShadow>
            <boxGeometry args={[0.18, 0.2, 0.18]} />
            <meshStandardMaterial color="#2f4259" roughness={0.85} />
          </mesh>
          <mesh position={[-0.14, 1.46, 0.01]} castShadow>
            <boxGeometry args={[0.28, 0.24, 0.2]} />
            <meshStandardMaterial color="#8f3d33" roughness={0.85} />
          </mesh>
        </group>
      );
    }

    case "nightstand": {
      const body = customColor ?? "#9c6d48";
      return (
        <group>
          {/* Cabinet body */}
          <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.5, 0.44, 0.42]} />
            <meshStandardMaterial color={body} roughness={0.6} />
          </mesh>
          {/* Legs */}
          {[
            [-0.21, 0.05, -0.17],
            [0.21, 0.05, -0.17],
            [-0.21, 0.05, 0.17],
            [0.21, 0.05, 0.17],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <boxGeometry args={[0.04, 0.1, 0.04]} />
              <meshStandardMaterial color="#3c2c20" roughness={0.65} />
            </mesh>
          ))}
          {/* Drawer fronts & brass pulls */}
          <mesh position={[0, 0.4, 0.215]}>
            <boxGeometry args={[0.42, 0.16, 0.015]} />
            <meshStandardMaterial color={body} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.21, 0.215]}>
            <boxGeometry args={[0.42, 0.16, 0.015]} />
            <meshStandardMaterial color={body} roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.4, 0.23]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshStandardMaterial color="#c4a265" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.21, 0.23]}>
            <boxGeometry args={[0.09, 0.02, 0.02]} />
            <meshStandardMaterial color="#c4a265" metalness={0.5} roughness={0.35} />
          </mesh>
          {/* Bedside table lamp */}
          <mesh position={[0.02, 0.58, -0.02]} castShadow>
            <cylinderGeometry args={[0.05, 0.065, 0.12, 12]} />
            <meshStandardMaterial color="#dcd5c7" roughness={0.5} />
          </mesh>
          <mesh position={[0.02, 0.72, -0.02]} castShadow>
            <cylinderGeometry args={[0.09, 0.13, 0.18, 14]} />
            <meshStandardMaterial
              color="#f5ecd8"
              emissive="#ffe0a8"
              emissiveIntensity={0.35}
              roughness={0.85}
            />
          </mesh>
        </group>
      );
    }

    case "armchair": {
      const fabric = customColor ?? "#8a6d56";
      return (
        <group>
          {/* Tapered timber legs */}
          {[
            [-0.34, 0.12, -0.32],
            [0.34, 0.12, -0.32],
            [-0.34, 0.12, 0.32],
            [0.34, 0.12, 0.32],
          ].map(([lx, ly, lz], i) => (
            <mesh key={i} position={[lx, ly, lz]} castShadow>
              <cylinderGeometry args={[0.026, 0.018, 0.24, 8]} />
              <meshStandardMaterial color="#593c26" roughness={0.65} />
            </mesh>
          ))}
          {/* Seat cushion */}
          <mesh position={[0, 0.32, 0.03]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.22, 0.74]} />
            <meshStandardMaterial color={fabric} roughness={0.9} />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, 0.64, -0.28]} rotation={[-0.12, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.78, 0.5, 0.18]} />
            <meshStandardMaterial color={fabric} roughness={0.9} />
          </mesh>
          {/* Armrests */}
          <mesh position={[-0.35, 0.49, 0.02]} castShadow>
            <boxGeometry args={[0.12, 0.24, 0.72]} />
            <meshStandardMaterial color={fabric} roughness={0.9} />
          </mesh>
          <mesh position={[0.35, 0.49, 0.02]} castShadow>
            <boxGeometry args={[0.12, 0.24, 0.72]} />
            <meshStandardMaterial color={fabric} roughness={0.9} />
          </mesh>
          {/* Accent pillow */}
          <mesh position={[0, 0.52, -0.14]} rotation={[0.14, 0.08, 0]} castShadow>
            <boxGeometry args={[0.36, 0.28, 0.1]} />
            <meshStandardMaterial color="#eae2d2" roughness={0.92} />
          </mesh>
        </group>
      );
    }

    case "floor_lamp": {
      const shade = customColor ?? "#f2e7d3";
      return (
        <group>
          {/* Heavy weighted base */}
          <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.18, 0.04, 18]} />
            <meshStandardMaterial color="#2c2f36" metalness={0.45} roughness={0.4} />
          </mesh>
          {/* Slim tall pole */}
          <mesh position={[0, 0.78, 0]} castShadow>
            <cylinderGeometry args={[0.015, 0.018, 1.52, 10]} />
            <meshStandardMaterial color="#383c44" metalness={0.5} roughness={0.35} />
          </mesh>
          {/* Warm drum lampshade */}
          <mesh position={[0, 1.56, 0]} castShadow>
            <cylinderGeometry args={[0.16, 0.22, 0.28, 18]} />
            <meshStandardMaterial
              color={shade}
              emissive="#ffe2b0"
              emissiveIntensity={0.45}
              roughness={0.85}
            />
          </mesh>
        </group>
      );
    }
  }
}

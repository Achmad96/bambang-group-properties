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
            <meshStandardMaterial color="#e8e1d5" roughness={0.55} />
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
            <meshStandardMaterial color="#b07c52" roughness={0.55} />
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
            <meshStandardMaterial color="#9e6d47" roughness={0.55} />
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
            <meshStandardMaterial color="#8d5e3c" roughness={0.6} />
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
            <meshStandardMaterial color="#a67249" roughness={0.55} />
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
            <meshStandardMaterial color="#ebe5da" roughness={0.5} />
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
            <meshStandardMaterial color="#d7dce2" metalness={0.35} roughness={0.3} />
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
            <meshStandardMaterial color="#966541" roughness={0.6} />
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
  }
}

"use client";

import React from "react";
import type { WallOpening } from "@/types/property";

interface PerimeterFrameProps {
  width: number;
  height: number;
  thickness: number;
  depth: number;
  color: string;
  roughness?: number;
  metalness?: number;
}

function PerimeterFrame({
  width,
  height,
  thickness,
  depth,
  color,
  roughness = 0.55,
  metalness = 0,
}: PerimeterFrameProps) {
  const half = thickness / 2;
  return (
    <>
      <mesh position={[0, height / 2 - half, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[0, -height / 2 + half, 0]}>
        <boxGeometry args={[width, thickness, depth]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[-width / 2 + half, 0, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
      <mesh position={[width / 2 - half, 0, 0]}>
        <boxGeometry args={[thickness, height, depth]} />
        <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
      </mesh>
    </>
  );
}

const WINDOW_LIKE_TYPES = new Set<WallOpening["type"]>([
  "window",
  "nako_louver",
  "nako_grille",
  "green_screen_window",
  "roster",
]);

interface WallOpeningMeshProps {
  opening: WallOpening;
  wallHeight: number;
  wallThickness: number;
  wallColor: string;
  accentWoodColor: string;
  isWalkthrough: boolean;
}

export function WallOpeningMesh({
  opening: op,
  wallHeight,
  wallThickness,
  wallColor,
  accentWoodColor,
  isWalkthrough,
}: WallOpeningMeshProps) {
  const isWindowLike = WINDOW_LIKE_TYPES.has(op.type);
  const sill = isWindowLike
    ? (op.sillHeight ?? (op.type === "green_screen_window" ? 1.32 : 0.85))
    : 0;
  const defaultHeight = isWindowLike
    ? (op.height ?? (op.type === "green_screen_window" ? 1.15 : 1.35))
    : op.type === "archway"
      ? (op.height ?? 2.35)
      : op.type === "door_transom"
        ? (op.height ?? 2.12) + 0.42
        : (op.height ?? 2.15);

  const transomH = op.hasMeshTransom ? 0.34 : 0;
  const topY = Math.min(wallHeight, sill + defaultHeight);
  const totalTopY = Math.min(wallHeight, topY + transomH);
  const openH = Math.max(0.1, topY - sill);
  const headerH = Math.max(0, wallHeight - totalTopY);
  const frameCol = op.frameColor ?? accentWoodColor;
  const doorLeafTopY =
    op.type === "door_transom" ? Math.min(topY - 0.34, op.height ?? 2.12) : topY;

  return (
    <group position={[op.offset, 0, 0]}>
      {headerH > 0.02 && (
        <mesh position={[0, totalTopY + headerH / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[op.width, headerH, wallThickness]} />
          <meshStandardMaterial color={wallColor} roughness={0.88} />
        </mesh>
      )}

      {transomH > 0 && (
        <group position={[0, topY + transomH / 2, 0]}>
          <mesh position={[0, transomH / 2 - 0.02, 0]}>
            <boxGeometry args={[op.width, 0.04, wallThickness + 0.025]} />
            <meshStandardMaterial color={frameCol} roughness={0.55} />
          </mesh>
          {[-op.width / 2 + 0.025, op.width / 2 - 0.025].map((jx, i) => (
            <mesh key={i} position={[jx, 0, 0]}>
              <boxGeometry args={[0.05, transomH, wallThickness + 0.025]} />
              <meshStandardMaterial color={frameCol} roughness={0.55} />
            </mesh>
          ))}
          <mesh>
            <boxGeometry args={[op.width - 0.08, transomH - 0.06, 0.02]} />
            <meshStandardMaterial color="#d8dce0" transparent opacity={0.52} roughness={0.8} />
          </mesh>
        </group>
      )}

      {sill > 0.02 && (
        <mesh position={[0, sill / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[op.width, sill, wallThickness]} />
          <meshStandardMaterial color={wallColor} roughness={0.88} />
        </mesh>
      )}

      {(op.type === "door" || op.type === "door_transom" || op.type === "archway") && (
        <DoorOrArchFrame
          op={op}
          topY={topY}
          doorLeafTopY={doorLeafTopY}
          wallThickness={wallThickness}
          frameCol={frameCol}
          isWalkthrough={isWalkthrough}
        />
      )}

      {op.type === "nako_grille" && (
        <NakoGrilleWindow
          width={op.width}
          openH={openH}
          sill={sill}
          wallThickness={wallThickness}
          frameCol={frameCol}
        />
      )}

      {op.type === "green_screen_window" && (
        <group position={[0, sill + openH / 2, 0]}>
          <PerimeterFrame
            width={op.width}
            height={openH}
            thickness={0.06}
            depth={wallThickness + 0.025}
            color="#4b2f1d"
            roughness={0.6}
          />
          <mesh position={[0, openH / 2 + 0.04, 0]} castShadow>
            <boxGeometry args={[op.width + 0.14, 0.15, wallThickness + 0.16]} />
            <meshStandardMaterial color="#4a2e1d" roughness={0.58} />
          </mesh>
          <mesh position={[-op.width * 0.23, 0, 0.015]}>
            <boxGeometry args={[op.width * 0.48, openH - 0.08, 0.018]} />
            <meshStandardMaterial color="#1d5d3f" roughness={0.88} />
          </mesh>
          <mesh position={[op.width * 0.23, 0, -0.005]}>
            <boxGeometry args={[op.width * 0.48, openH - 0.08, 0.016]} />
            <meshStandardMaterial color="#1a242c" transparent opacity={0.52} roughness={0.15} />
          </mesh>
        </group>
      )}

      {op.type === "roster" && (
        <RosterWindow
          op={op}
          openH={openH}
          sill={sill}
          wallThickness={wallThickness}
        />
      )}

      {op.type === "nako_louver" && (
        <NakoLouverWindow
          op={op}
          openH={openH}
          sill={sill}
          wallThickness={wallThickness}
          frameCol={frameCol}
        />
      )}

      {(op.type === "window" || op.type === "sliding_glass") && (
        <group position={[0, sill + openH / 2, 0]}>
          <PerimeterFrame
            width={op.width}
            height={openH}
            thickness={0.05}
            depth={wallThickness + 0.02}
            color="#2b3038"
            metalness={0.35}
            roughness={0.45}
          />
          <mesh>
            <boxGeometry args={[0.04, openH - 0.06, 0.05]} />
            <meshStandardMaterial color="#2b3038" metalness={0.35} roughness={0.45} />
          </mesh>
          <mesh>
            <boxGeometry args={[op.width - 0.08, openH - 0.08, 0.02]} />
            <meshStandardMaterial
              color="#c5e3f6"
              transparent
              opacity={op.type === "sliding_glass" ? 0.24 : 0.34}
              roughness={0.08}
              metalness={0.25}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

function DoorOrArchFrame({
  op,
  topY,
  doorLeafTopY,
  wallThickness,
  frameCol,
  isWalkthrough,
}: {
  op: WallOpening;
  topY: number;
  doorLeafTopY: number;
  wallThickness: number;
  frameCol: string;
  isWalkthrough: boolean;
}) {
  return (
    <group>
      {[-op.width / 2 + 0.03, op.width / 2 - 0.03].map((jx, i) => (
        <mesh key={i} position={[jx, topY / 2, 0]}>
          <boxGeometry args={[0.06, topY, wallThickness + 0.025]} />
          <meshStandardMaterial color={frameCol} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, topY - 0.03, 0]}>
        <boxGeometry args={[op.width, 0.06, wallThickness + 0.025]} />
        <meshStandardMaterial color={frameCol} roughness={0.5} />
      </mesh>

      {op.type === "door_transom" && topY > doorLeafTopY + 0.12 && (
        <group>
          <mesh position={[0, doorLeafTopY, 0]}>
            <boxGeometry args={[op.width, 0.055, wallThickness + 0.025]} />
            <meshStandardMaterial color={frameCol} roughness={0.5} />
          </mesh>
          <mesh position={[0, (doorLeafTopY + topY) / 2, 0]}>
            <boxGeometry args={[0.04, topY - doorLeafTopY - 0.06, 0.07]} />
            <meshStandardMaterial color={frameCol} roughness={0.5} />
          </mesh>
          <mesh position={[0, (doorLeafTopY + topY) / 2, 0]}>
            <boxGeometry args={[op.width - 0.1, topY - doorLeafTopY - 0.08, 0.02]} />
            <meshStandardMaterial
              color="#d7e6ee"
              transparent
              opacity={0.44}
              roughness={0.18}
              metalness={0.15}
            />
          </mesh>
        </group>
      )}

      {(op.type === "door" || op.type === "door_transom") && op.doorColor && (
        <group position={[-op.width / 2 + 0.06, 0, 0]} rotation={[0, isWalkthrough ? 1.32 : 0, 0]}>
          <mesh position={[(op.width - 0.12) / 2, (doorLeafTopY - 0.06) / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[op.width - 0.12, doorLeafTopY - 0.06, 0.045]} />
            <meshStandardMaterial color={op.doorColor} roughness={0.58} />
          </mesh>
          {[0.42, 0.84, 1.26, 1.68].map((py, pIdx) =>
            py < doorLeafTopY - 0.25 ? (
              <mesh key={pIdx} position={[(op.width - 0.12) / 2, py, 0]}>
                <boxGeometry args={[op.width - 0.28, 0.28, 0.058]} />
                <meshStandardMaterial color={op.doorColor} roughness={0.68} />
              </mesh>
            ) : null
          )}
          <mesh position={[op.width - 0.22, 1.0, 0.038]}>
            <boxGeometry args={[0.03, 0.18, 0.04]} />
            <meshStandardMaterial
              color={op.type === "door_transom" ? "#b09252" : "#1f2328"}
              metalness={0.55}
              roughness={0.35}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

function NakoGrilleWindow({
  width,
  openH,
  sill,
  wallThickness,
  frameCol,
}: {
  width: number;
  openH: number;
  sill: number;
  wallThickness: number;
  frameCol: string;
}) {
  const slatCount = Math.max(4, Math.floor((openH - 0.1) / 0.17));

  return (
    <group position={[0, sill + openH / 2, 0]}>
      <PerimeterFrame
        width={width}
        height={openH}
        thickness={0.06}
        depth={wallThickness + 0.025}
        color={frameCol}
      />
      {Array.from({ length: slatCount }).map((_, sIdx) => {
        const sy = -openH / 2 + 0.1 + ((sIdx + 0.5) / slatCount) * (openH - 0.2);
        return (
          <mesh key={sIdx} position={[0, sy, 0]} rotation={[0.22, 0, 0]}>
            <boxGeometry args={[width - 0.12, 0.12, 0.012]} />
            <meshStandardMaterial color="#a7c4cf" transparent opacity={0.42} roughness={0.15} metalness={0.2} />
          </mesh>
        );
      })}
      {Array.from({ length: 5 }).map((_, gIdx) => {
        const gy = -openH / 2 + 0.16 + (gIdx / 4) * (openH - 0.32);
        return (
          <mesh key={gIdx} position={[0, gy, 0.035]}>
            <boxGeometry args={[width - 0.1, 0.016, 0.016]} />
            <meshStandardMaterial color="#1f2328" metalness={0.5} roughness={0.4} />
          </mesh>
        );
      })}
      {[-width * 0.24, 0, width * 0.24].map((gx, gIdx) => (
        <mesh key={gIdx} position={[gx, 0, 0.035]}>
          <boxGeometry args={[0.016, openH - 0.1, 0.016]} />
          <meshStandardMaterial color="#1f2328" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function RosterWindow({
  op,
  openH,
  sill,
  wallThickness,
}: {
  op: WallOpening;
  openH: number;
  sill: number;
  wallThickness: number;
}) {
  const rColor = op.rosterColor ?? "#8e4431";
  const rFrame = op.frameColor ?? "#1e2228";
  const innerW = Math.max(0.2, op.width - 0.08);
  const innerH = Math.max(0.2, openH - 0.08);
  const cols = Math.max(2, Math.round(innerW / 0.24));
  const rows = Math.max(2, Math.round(innerH / 0.24));
  const cellW = innerW / cols;
  const cellH = innerH / rows;
  const diag = Math.min(cellW, cellH) * 0.92;

  return (
    <group position={[0, sill + openH / 2, 0]}>
      <PerimeterFrame
        width={op.width}
        height={openH}
        thickness={0.05}
        depth={wallThickness + 0.025}
        color={rFrame}
        roughness={0.5}
        metalness={0.25}
      />
      {Array.from({ length: rows + 1 }).map((_, rIdx) => (
        <mesh key={`rh-${rIdx}`} position={[0, -innerH / 2 + rIdx * cellH, 0]} castShadow>
          <boxGeometry args={[innerW, 0.032, 0.11]} />
          <meshStandardMaterial color={rColor} roughness={0.82} />
        </mesh>
      ))}
      {Array.from({ length: cols + 1 }).map((_, cIdx) => (
        <mesh key={`rv-${cIdx}`} position={[-innerW / 2 + cIdx * cellW, 0, 0]} castShadow>
          <boxGeometry args={[0.032, innerH, 0.11]} />
          <meshStandardMaterial color={rColor} roughness={0.82} />
        </mesh>
      ))}
      {Array.from({ length: rows }).map((_, rIdx) =>
        Array.from({ length: cols }).map((__, cIdx) => (
          <group
            key={`rc-${rIdx}-${cIdx}`}
            position={[-innerW / 2 + (cIdx + 0.5) * cellW, -innerH / 2 + (rIdx + 0.5) * cellH, 0]}
          >
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[diag, 0.022, 0.085]} />
              <meshStandardMaterial color={rColor} roughness={0.84} />
            </mesh>
            <mesh rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[diag, 0.022, 0.085]} />
              <meshStandardMaterial color={rColor} roughness={0.84} />
            </mesh>
          </group>
        ))
      )}
    </group>
  );
}

function NakoLouverWindow({
  op,
  openH,
  sill,
  wallThickness,
  frameCol,
}: {
  op: WallOpening;
  openH: number;
  sill: number;
  wallThickness: number;
  frameCol: string;
}) {
  const innerW = Math.max(0.24, op.width - 0.1);
  const innerH = Math.max(0.3, openH - 0.1);
  const slatCount = Math.max(6, Math.round(innerH / 0.15));
  const slatStep = innerH / slatCount;
  const barCount = Math.max(4, Math.round(innerH / 0.24));

  return (
    <group position={[0, sill + openH / 2, 0]}>
      <PerimeterFrame
        width={op.width}
        height={openH}
        thickness={0.06}
        depth={wallThickness + 0.028}
        color={frameCol}
      />
      {[-innerW / 2 + 0.015, innerW / 2 - 0.015].map((jx, i) => (
        <mesh key={i} position={[jx, 0, 0]}>
          <boxGeometry args={[0.022, innerH, 0.045]} />
          <meshStandardMaterial color="#3c4047" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      {Array.from({ length: slatCount }).map((_, sIdx) => (
        <mesh
          key={`slat-${sIdx}`}
          position={[0, -innerH / 2 + (sIdx + 0.5) * slatStep, 0]}
          rotation={[0.42, 0, 0]}
        >
          <boxGeometry args={[innerW - 0.03, slatStep * 0.92, 0.012]} />
          <meshStandardMaterial color="#cde6df" transparent opacity={0.42} roughness={0.08} metalness={0.25} />
        </mesh>
      ))}
      {Array.from({ length: barCount }).map((_, bIdx) => (
        <mesh
          key={`bar-${bIdx}`}
          position={[0, -innerH / 2 + ((bIdx + 0.5) / barCount) * innerH, -0.055]}
        >
          <boxGeometry args={[innerW, 0.014, 0.014]} />
          <meshStandardMaterial color="#1f2328" metalness={0.45} roughness={0.45} />
        </mesh>
      ))}
      {op.curtainColor && (
        <group position={[0, 0.02, 0.085]}>
          <mesh position={[0, openH / 2 - 0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.008, 0.008, op.width - 0.04, 8]} />
            <meshStandardMaterial color="#cfd5dc" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, openH * 0.19, 0]}>
            <boxGeometry args={[innerW * 0.78, openH * 0.44, 0.025]} />
            <meshStandardMaterial color={op.curtainColor} roughness={0.92} />
          </mesh>
          <mesh position={[0, -openH * 0.05, 0.006]}>
            <boxGeometry args={[innerW * 0.24, 0.06, 0.035]} />
            <meshStandardMaterial color="#c8c2b0" roughness={0.9} />
          </mesh>
          <mesh position={[0, -openH * 0.28, 0]}>
            <boxGeometry args={[innerW * 0.34, openH * 0.42, 0.024]} />
            <meshStandardMaterial color={op.curtainColor} roughness={0.92} />
          </mesh>
        </group>
      )}
    </group>
  );
}

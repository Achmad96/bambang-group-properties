"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { FurnitureKind } from "@/types/property";
import {
  getFurnitureMeta,
  HOUSEHOLD_FURNITURE_CATALOG,
} from "@/lib/furniture-catalog";
import {
  hasFurniturePreview,
  setFurniturePreviewUrl,
} from "@/lib/furniture-preview-cache";
import { FurnitureMesh } from "./FurnitureMesh";

interface CaptureStageProps {
  kind: FurnitureKind;
  defaultColor?: string;
  onCaptured: (kind: FurnitureKind, dataUrl: string) => void;
}

function CaptureStage({ kind, defaultColor, onCaptured }: CaptureStageProps) {
  const { gl, scene, camera, size: viewportSize } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const onCapturedRef = useRef(onCaptured);
  onCapturedRef.current = onCaptured;

  useEffect(() => {
    if (viewportSize.width < 10 || viewportSize.height < 10) return;
    let cancelled = false;

    const rafId = requestAnimationFrame(() => {
      if (cancelled || !groupRef.current) return;

      groupRef.current.updateWorldMatrix(true, true);
      const box = new THREE.Box3().setFromObject(groupRef.current);

      const center = new THREE.Vector3(0, 0.5, 0);
      const size = new THREE.Vector3(1, 1, 1);
      if (!box.isEmpty()) {
        box.getCenter(center);
        box.getSize(size);
      }

      const persp = camera as THREE.PerspectiveCamera;
      const fovRad = THREE.MathUtils.degToRad(persp.fov || 34);
      const aspect = viewportSize.width / viewportSize.height;
      persp.aspect = aspect;

      // Choose a slightly higher angle for flat floor items (rugs, doormats, floor mattresses)
      const isFlat = size.y < 0.28 && Math.max(size.x, size.z) > 0.45;
      const dir = isFlat
        ? new THREE.Vector3(0.42, 0.92, 0.62).normalize()
        : new THREE.Vector3(0.58, 0.44, 0.82).normalize();

      // Project bounding-box sphere into camera space for tight, consistent framing
      const maxRadius = Math.max(size.length() * 0.5, 0.28);
      const halfHeightFit = maxRadius / Math.sin(fovRad / 2);
      const halfWidthFit =
        maxRadius / Math.sin(Math.atan(Math.tan(fovRad / 2) * aspect));
      const dist = Math.max(halfHeightFit, halfWidthFit) * 0.88;

      persp.position.copy(center).addScaledVector(dir, dist);
      persp.near = Math.max(0.05, dist * 0.05);
      persp.far = Math.max(40, dist * 8);
      persp.lookAt(center);
      persp.updateProjectionMatrix();

      gl.render(scene, persp);
      const dataUrl = gl.domElement.toDataURL("image/png");
      if (!cancelled) {
        onCapturedRef.current(kind, dataUrl);
      }
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [kind, defaultColor, gl, scene, camera, viewportSize.width, viewportSize.height]);

  // Subtle floor shadow receiver disc positioned at the item's lowest point
  const meta = getFurnitureMeta(kind);
  const floorDiscRadius = Math.max(meta.footprint.width, meta.footprint.depth) * 0.68;

  return (
    <>
      <color attach="background" args={["#F3EFE7"]} />
      <hemisphereLight intensity={1.05} color="#fffdf7" groundColor="#b3a693" />
      <directionalLight
        position={[4.5, 7.5, 5.5]}
        intensity={1.75}
        color="#fff6e8"
      />
      <directionalLight
        position={[-4, 3.5, -3]}
        intensity={0.55}
        color="#d7e4f2"
      />

      <group key={kind} ref={groupRef}>
        <FurnitureMesh
          item={{
            kind,
            x: 0,
            z: 0,
            rotationY: 0,
            ...(defaultColor ? { color: defaultColor } : {}),
          }}
        />
      </group>

      {/* Soft subtle studio pedestal disc for grounded floor items */}
      {kind !== "ac_unit" &&
        kind !== "wall_fan" &&
        kind !== "wall_shelf" &&
        kind !== "wall_art_trio" &&
        kind !== "ceiling_fan_white" &&
        kind !== "wastafel_wall" && (
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.005, 0]}
          >
            <circleGeometry args={[Math.min(1.6, floorDiscRadius), 28]} />
            <meshStandardMaterial color="#E5DEC8" roughness={0.95} />
          </mesh>
        )}
    </>
  );
}

function ContextReleaser() {
  const { gl } = useThree();
  useEffect(() => {
    return () => {
      try {
        gl.forceContextLoss();
      } catch {
        // Ignore if context already lost
      }
    };
  }, [gl]);
  return null;
}

interface FurniturePreviewBakerProps {
  priorityKinds?: FurnitureKind[];
}

/**
 * Single offscreen WebGL snapshot baker that renders crisp 3D thumbnails for every
 * household furniture item in the catalog, caches them in memory, and unmounts
 * automatically once baking completes (releasing its WebGL context).
 */
export function FurniturePreviewBaker({
  priorityKinds = [],
}: FurniturePreviewBakerProps) {
  const [tick, setTick] = useState(0);

  const nextItem = useMemo(() => {
    void tick;
    // Prioritize currently visible catalog items first
    for (const kind of priorityKinds) {
      if (!hasFurniturePreview(kind)) {
        const meta = HOUSEHOLD_FURNITURE_CATALOG.find((c) => c.kind === kind);
        if (meta) return meta;
      }
    }
    // Then finish remaining catalog items in the background
    return (
      HOUSEHOLD_FURNITURE_CATALOG.find((c) => !hasFurniturePreview(c.kind)) ??
      null
    );
  }, [priorityKinds, tick]);

  if (!nextItem) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: -9999,
        top: -9999,
        width: 192,
        height: 144,
        pointerEvents: "none",
        opacity: 0,
        overflow: "hidden",
      }}
    >
      <Canvas
        frameloop="demand"
        dpr={1.5}
        camera={{ fov: 34, near: 0.05, far: 60, position: [2, 2, 2] }}
        gl={{
          antialias: true,
          preserveDrawingBuffer: true,
          powerPreference: "low-power",
        }}
      >
        <ContextReleaser />
        <CaptureStage
          kind={nextItem.kind}
          defaultColor={nextItem.defaultColor}
          onCaptured={(capturedKind, dataUrl) => {
            setFurniturePreviewUrl(capturedKind, dataUrl);
            setTick((n) => n + 1);
          }}
        />
      </Canvas>
    </div>
  );
}

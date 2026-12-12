"use client";

import React from "react";
import { ContactShadows } from "@react-three/drei";

interface SceneLightingProps {
  mode: "day" | "evening";
  showContactShadows?: boolean;
  fogRange?: [number, number];
  shadowBounds?: number;
  shadowFar?: number;
  contactShadowScale?: number;
  contactShadowOpacity?: [number, number];
}

export function SceneLighting({
  mode,
  showContactShadows = true,
  fogRange = [36, 86],
  shadowBounds = 18,
  shadowFar = 65,
  contactShadowScale = 32,
  contactShadowOpacity = [0.35, 0.55],
}: SceneLightingProps) {
  const isDay = mode === "day";
  const bg = isDay ? "#e9e5dc" : "#151a24";

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, fogRange[0], fogRange[1]]} />

      <hemisphereLight
        intensity={isDay ? 0.95 : 0.35}
        color={isDay ? "#fffcf5" : "#8aa8d6"}
        groundColor={isDay ? "#a89d8c" : "#1f2430"}
      />
      <directionalLight
        position={isDay ? [15, 22, 14] : [-12, 16, 10]}
        intensity={isDay ? 1.85 : 0.55}
        color={isDay ? "#fff5e4" : "#88a4d4"}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={shadowFar}
        shadow-camera-left={-shadowBounds}
        shadow-camera-right={shadowBounds}
        shadow-camera-top={shadowBounds}
        shadow-camera-bottom={-shadowBounds}
        shadow-bias={-0.0004}
      />
      <directionalLight
        position={[-14, 10, -12]}
        intensity={isDay ? 0.5 : 0.25}
        color="#d8e6f5"
      />

      {showContactShadows && (
        <ContactShadows
          position={[0, 0.01, 0]}
          opacity={isDay ? contactShadowOpacity[0] : contactShadowOpacity[1]}
          scale={contactShadowScale}
          blur={2.2}
          far={10}
        />
      )}
    </>
  );
}

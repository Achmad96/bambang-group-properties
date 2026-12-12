"use client";

import React from "react";
import type { FurnitureItem } from "@/types/property";
import { FURNITURE_REGISTRY } from "./furniture";

interface FurnitureMeshProps {
  item: FurnitureItem;
}

export const FurnitureMesh = React.memo(function FurnitureMesh({ item }: FurnitureMeshProps) {
  const Renderer = FURNITURE_REGISTRY[item.kind];
  if (!Renderer) return null;

  const rotY = item.rotationY ?? 0;
  const scale = item.scale ?? 1;

  return (
    <group position={[item.x, 0, item.z]} rotation={[0, rotY, 0]} scale={[scale, scale, scale]}>
      <Renderer color={item.color} />
    </group>
  );
});

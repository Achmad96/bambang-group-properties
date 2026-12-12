"use client";

import { useSyncExternalStore } from "react";
import type { FurnitureKind } from "@/types/property";
import {
  getFurniturePreviewUrl,
  getFurniturePreviewVersion,
  subscribeFurniturePreviews,
} from "@/lib/furniture-preview-cache";

export function useFurniturePreviewSync(): number {
  return useSyncExternalStore(
    subscribeFurniturePreviews,
    getFurniturePreviewVersion,
    () => 0
  );
}

export function useFurniturePreviewUrl(kind?: FurnitureKind | null): string | undefined {
  useFurniturePreviewSync();
  return kind ? getFurniturePreviewUrl(kind) : undefined;
}

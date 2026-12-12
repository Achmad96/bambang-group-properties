import type { FurnitureKind } from "@/types/property";

type Listener = () => void;

const previewCache = new Map<FurnitureKind, string>();
const listeners = new Set<Listener>();
let snapshotVersion = 0;

export function getFurniturePreviewUrl(kind: FurnitureKind): string | undefined {
  return previewCache.get(kind);
}

export function hasFurniturePreview(kind: FurnitureKind): boolean {
  return previewCache.has(kind);
}

export function setFurniturePreviewUrl(kind: FurnitureKind, dataUrl: string): void {
  previewCache.set(kind, dataUrl);
  snapshotVersion += 1;
  listeners.forEach((fn) => fn());
}

export function subscribeFurniturePreviews(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getFurniturePreviewVersion(): number {
  return snapshotVersion;
}

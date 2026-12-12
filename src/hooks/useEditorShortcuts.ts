"use client";

import { useEffect } from "react";
import { clampToRoom, rotateAngle } from "@/lib/math";
import type { BuildingSpec, FurnitureItem } from "@/types/property";

interface UseEditorShortcutsOptions {
  buildingRef: React.RefObject<BuildingSpec>;
  hasPlacingItem: boolean;
  selectedFurniture: { roomId: string; index: number } | null;
  snapGrid: number;
  onUndo: () => void;
  onRedo: () => void;
  onRotatePlacing: () => void;
  onCancelPlacing: () => void;
  onClearFurnitureSelection: () => void;
  onUpdateFurniture: (roomId: string, index: number, patch: Partial<FurnitureItem>) => void;
  onDuplicateFurniture: (roomId: string, index: number) => void;
  onDeleteFurniture: (roomId: string, index: number) => void;
}

const NUDGE_KEYS = new Set(["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"]);

export function useEditorShortcuts({
  buildingRef,
  hasPlacingItem,
  selectedFurniture,
  snapGrid,
  onUndo,
  onRedo,
  onRotatePlacing,
  onCancelPlacing,
  onClearFurnitureSelection,
  onUpdateFurniture,
  onDuplicateFurniture,
  onDeleteFurniture,
}: UseEditorShortcutsOptions) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const mod = e.ctrlKey || e.metaKey;
      const key = e.key.toLowerCase();

      if (mod && key === "z") {
        e.preventDefault();
        if (e.shiftKey) onRedo();
        else onUndo();
        return;
      }

      if (mod && key === "y") {
        e.preventDefault();
        onRedo();
        return;
      }

      if (mod && key === "d" && selectedFurniture) {
        e.preventDefault();
        onDuplicateFurniture(selectedFurniture.roomId, selectedFurniture.index);
        return;
      }

      if (e.key === "Escape") {
        if (hasPlacingItem) onCancelPlacing();
        else if (selectedFurniture) onClearFurnitureSelection();
        return;
      }

      if (key === "r") {
        if (hasPlacingItem) {
          e.preventDefault();
          onRotatePlacing();
          return;
        }
        if (selectedFurniture) {
          e.preventDefault();
          const room = buildingRef.current.rooms.find((r) => r.id === selectedFurniture.roomId);
          const item = room?.furniture[selectedFurniture.index];
          if (item) {
            const delta = e.shiftKey ? Math.PI / 4 : Math.PI / 2;
            onUpdateFurniture(selectedFurniture.roomId, selectedFurniture.index, {
              rotationY: rotateAngle(item.rotationY ?? 0, delta),
            });
          }
          return;
        }
      }

      if ((e.key === "Delete" || e.key === "Backspace") && selectedFurniture) {
        e.preventDefault();
        onDeleteFurniture(selectedFurniture.roomId, selectedFurniture.index);
        return;
      }

      if (selectedFurniture && NUDGE_KEYS.has(e.key)) {
        e.preventDefault();
        const step = snapGrid > 0 ? snapGrid : 0.1;
        const room = buildingRef.current.rooms.find((r) => r.id === selectedFurniture.roomId);
        const item = room?.furniture[selectedFurniture.index];
        if (!room || !item) return;

        const dx = e.key === "ArrowRight" ? step : e.key === "ArrowLeft" ? -step : 0;
        const dz = e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0;
        const pos = clampToRoom(item.x + dx, item.z + dz, room.bounds.width, room.bounds.depth);
        onUpdateFurniture(selectedFurniture.roomId, selectedFurniture.index, pos);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    buildingRef,
    hasPlacingItem,
    selectedFurniture,
    snapGrid,
    onUndo,
    onRedo,
    onRotatePlacing,
    onCancelPlacing,
    onClearFurnitureSelection,
    onUpdateFurniture,
    onDuplicateFurniture,
    onDeleteFurniture,
  ]);
}

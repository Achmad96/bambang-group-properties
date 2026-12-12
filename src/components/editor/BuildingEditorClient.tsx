"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Armchair,
  ArrowUpRight,
  Box,
  Building2,
  LayoutGrid,
  Redo2,
  RotateCcw,
  Save,
  Undo2,
} from "lucide-react";
import type {
  BuildingSpec,
  FurnitureItem,
  FurnitureKind,
  Property,
  RoomSpec,
} from "@/types/property";
import type { FloorFilter } from "@/components/three/BuildingScene";
import type { PlacingItemState } from "@/components/three/BuildingEditorViewport";
import { useLocale } from "@/components/LocaleProvider";
import type { RoomTemplatePreset } from "@/lib/furniture-catalog";
import { BuildingSettingsPanel } from "./BuildingSettingsPanel";
import { FurnitureCatalogPanel } from "./FurnitureCatalogPanel";
import { InspectorPanel } from "./InspectorPanel";
import { RoomListPanel } from "./RoomListPanel";

function EditorViewportLoading() {
  const { t } = useLocale();
  return (
    <div className="flex h-full w-full flex-col items-center justify-center border border-[#CFC7B9] bg-[#E8E2D7] text-[#575148]">
      <Box className="h-7 w-7 animate-pulse text-[#9E472A]" />
      <p className="mt-3 text-sm font-medium text-[#191714]">
        {t.explorer.loading3DTitle}
      </p>
      <p className="mt-1 text-xs text-[#625C53]">{t.editor.loadingStudio}</p>
    </div>
  );
}

const BuildingEditorViewport = dynamic(
  () =>
    import("@/components/three/BuildingEditorViewport").then(
      (mod) => mod.BuildingEditorViewport
    ),
  { ssr: false, loading: () => <EditorViewportLoading /> }
);

const FurniturePreviewBaker = dynamic(
  () =>
    import("@/components/three/FurniturePreviewBaker").then(
      (mod) => mod.FurniturePreviewBaker
    ),
  { ssr: false }
);

interface BuildingEditorClientProps {
  property: Property;
  initialRoomId?: string | null;
  onPropertySaved: (updated: Property) => void;
  onNotify: (message: string) => void;
}

const MAX_HISTORY = 40;

function cloneBuilding(b: BuildingSpec): BuildingSpec {
  return JSON.parse(JSON.stringify(b)) as BuildingSpec;
}

export function BuildingEditorClient({
  property,
  initialRoomId = null,
  onPropertySaved,
  onNotify,
}: BuildingEditorClientProps) {
  const { t } = useLocale();

  const [building, setBuilding] = useState<BuildingSpec>(() =>
    cloneBuilding(property.building)
  );
  const [history, setHistory] = useState<BuildingSpec[]>(() => [
    cloneBuilding(property.building),
  ]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);

  const initialRoom = useMemo(() => {
    const rooms = property.building.rooms.filter((r) => !r.isVoid);
    if (initialRoomId) {
      const match = rooms.find((r) => r.id === initialRoomId);
      if (match) return match;
    }
    return rooms[0] ?? null;
  }, [property.building.rooms, initialRoomId]);

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(
    initialRoom?.id ?? null
  );
  const [selectedFurniture, setSelectedFurniture] = useState<{
    roomId: string;
    index: number;
  } | null>(null);
  const [placingItem, setPlacingItem] = useState<PlacingItemState | null>(null);
  const [visibleFloor, setVisibleFloor] = useState<FloorFilter>(
    initialRoom?.floor ?? 0
  );
  const [snapGrid, setSnapGrid] = useState<number>(0.1);
  const [focusSignal, setFocusSignal] = useState(0);
  const [leftTab, setLeftTab] = useState<"furniture" | "rooms" | "building">(
    "furniture"
  );

  // Track latest building in ref for drag-commit snapshots
  const buildingRef = useRef(building);
  buildingRef.current = building;
  const historyIdxRef = useRef(historyIdx);
  historyIdxRef.current = historyIdx;

  // Reset editor state when switching to a different property
  const prevPropertyIdRef = useRef(property.id);
  useEffect(() => {
    if (prevPropertyIdRef.current !== property.id) {
      prevPropertyIdRef.current = property.id;
      const fresh = cloneBuilding(property.building);
      setBuilding(fresh);
      setHistory([cloneBuilding(fresh)]);
      setHistoryIdx(0);
      setDirty(false);
      const firstRoom =
        fresh.rooms.find((r) => r.id === initialRoomId && !r.isVoid) ??
        fresh.rooms.find((r) => !r.isVoid) ??
        null;
      setSelectedRoomId(firstRoom?.id ?? null);
      setSelectedFurniture(null);
      setPlacingItem(null);
      setVisibleFloor(firstRoom?.floor ?? 0);
    }
  }, [property.id, property.building, initialRoomId]);

  // If initialRoomId changes while staying on same property (e.g. clicking "3D" on a room)
  useEffect(() => {
    if (!initialRoomId) return;
    const target = buildingRef.current.rooms.find(
      (r) => r.id === initialRoomId && !r.isVoid
    );
    if (target) {
      setSelectedRoomId(target.id);
      setSelectedFurniture(null);
      setVisibleFloor(target.floor);
      setFocusSignal((n) => n + 1);
    }
  }, [initialRoomId]);

  const pushHistory = useCallback((next: BuildingSpec) => {
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIdxRef.current + 1);
      const appended = [...sliced, cloneBuilding(next)];
      if (appended.length > MAX_HISTORY) {
        const trimmed = appended.slice(appended.length - MAX_HISTORY);
        setHistoryIdx(trimmed.length - 1);
        return trimmed;
      }
      setHistoryIdx(appended.length - 1);
      return appended;
    });
    setDirty(true);
  }, []);

  const commitBuildingUpdate = useCallback(
    (updater: (prev: BuildingSpec) => BuildingSpec) => {
      setBuilding((prev) => {
        const next = updater(prev);
        pushHistory(next);
        return next;
      });
    },
    [pushHistory]
  );

  const handleUndo = useCallback(() => {
    if (historyIdx <= 0) return;
    const nextIdx = historyIdx - 1;
    setHistoryIdx(nextIdx);
    setBuilding(cloneBuilding(history[nextIdx]));
    setSelectedFurniture(null);
    setDirty(true);
  }, [history, historyIdx]);

  const handleRedo = useCallback(() => {
    if (historyIdx >= history.length - 1) return;
    const nextIdx = historyIdx + 1;
    setHistoryIdx(nextIdx);
    setBuilding(cloneBuilding(history[nextIdx]));
    setSelectedFurniture(null);
    setDirty(true);
  }, [history, historyIdx]);

  const previewProperty: Property = useMemo(
    () => ({
      ...property,
      building,
    }),
    [property, building]
  );

  const selectedRoom = useMemo(
    () => building.rooms.find((r) => r.id === selectedRoomId) ?? null,
    [building.rooms, selectedRoomId]
  );

  const activeFloorForNewRoom =
    visibleFloor === "all"
      ? selectedRoom?.floor ?? 0
      : Math.min(visibleFloor, building.floorCount - 1);

  const totalFurnitureCount = useMemo(
    () => building.rooms.reduce((sum, r) => sum + r.furniture.length, 0),
    [building.rooms]
  );

  // =========================================================================
  // FURNITURE HANDLERS
  // =========================================================================
  const handleStartPlacing = useCallback(
    (kind: FurnitureKind, defaultColor?: string) => {
      setPlacingItem((prev) =>
        prev?.kind === kind
          ? null
          : {
              kind,
              rotationY: 0,
              color: defaultColor,
              scale: 1,
            }
      );
      if (visibleFloor === "all") {
        setVisibleFloor(selectedRoom?.floor ?? 0);
      }
    },
    [visibleFloor, selectedRoom?.floor]
  );

  const handleRotatePlacing = useCallback(() => {
    setPlacingItem((prev) =>
      prev
        ? {
            ...prev,
            rotationY: Number(
              ((prev.rotationY + Math.PI / 2) % (Math.PI * 2)).toFixed(4)
            ),
          }
        : null
    );
  }, []);

  const handlePlaceFurniture = useCallback(
    (roomId: string, x: number, z: number, shiftKey: boolean) => {
      if (!placingItem) return;
      const newItem: FurnitureItem = {
        kind: placingItem.kind,
        x,
        z,
        rotationY: placingItem.rotationY,
        ...(placingItem.color ? { color: placingItem.color } : {}),
        ...(placingItem.scale !== 1 ? { scale: placingItem.scale } : {}),
      };
      let insertedIdx = 0;
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms.map((room) => {
          if (room.id !== roomId) return room;
          insertedIdx = room.furniture.length;
          return {
            ...room,
            furniture: [...room.furniture, newItem],
          };
        }),
      }));
      setSelectedRoomId(roomId);
      if (!shiftKey) {
        setSelectedFurniture({ roomId, index: insertedIdx });
        setPlacingItem(null);
      }
    },
    [placingItem, commitBuildingUpdate]
  );

  const handleQuickAddToRoom = useCallback(
    (kind: FurnitureKind, defaultColor?: string) => {
      const targetRoom =
        selectedRoom ?? building.rooms.find((r) => !r.isVoid) ?? null;
      if (!targetRoom) return;
      const newItem: FurnitureItem = {
        kind,
        x: 0,
        z: 0,
        rotationY: 0,
        ...(defaultColor ? { color: defaultColor } : {}),
      };
      const nextIndex = targetRoom.furniture.length;
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) =>
          r.id === targetRoom.id
            ? { ...r, furniture: [...r.furniture, newItem] }
            : r
        ),
      }));
      setSelectedRoomId(targetRoom.id);
      setSelectedFurniture({ roomId: targetRoom.id, index: nextIndex });
      setPlacingItem(null);
      if (visibleFloor === "all") {
        setVisibleFloor(targetRoom.floor);
      }
    },
    [selectedRoom, building.rooms, commitBuildingUpdate, visibleFloor]
  );

  // Smooth transient update during 3D drag (committed to Undo stack on pointerup)
  const handleMoveFurnitureTransient = useCallback(
    (roomId: string, index: number, x: number, z: number) => {
      setBuilding((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => {
          if (r.id !== roomId) return r;
          if (!r.furniture[index]) return r;
          const nextFurniture = r.furniture.map((item, i) =>
            i === index ? { ...item, x, z } : item
          );
          return { ...r, furniture: nextFurniture };
        }),
      }));
    },
    []
  );

  const handleMoveFurnitureEnd = useCallback(() => {
    pushHistory(buildingRef.current);
  }, [pushHistory]);

  const handleUpdateFurniture = useCallback(
    (roomId: string, index: number, patch: Partial<FurnitureItem>) => {
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => {
          if (r.id !== roomId) return r;
          return {
            ...r,
            furniture: r.furniture.map((item, i) =>
              i === index ? { ...item, ...patch } : item
            ),
          };
        }),
      }));
    },
    [commitBuildingUpdate]
  );

  const handleMoveFurnitureToRoom = useCallback(
    (fromRoomId: string, index: number, targetRoomId: string) => {
      if (fromRoomId === targetRoomId) return;
      let movedIndex = 0;
      commitBuildingUpdate((prev) => {
        const sourceRoom = prev.rooms.find((r) => r.id === fromRoomId);
        const item = sourceRoom?.furniture[index];
        if (!item) return prev;
        return {
          ...prev,
          rooms: prev.rooms.map((r) => {
            if (r.id === fromRoomId) {
              return {
                ...r,
                furniture: r.furniture.filter((_, i) => i !== index),
              };
            }
            if (r.id === targetRoomId) {
              movedIndex = r.furniture.length;
              return {
                ...r,
                furniture: [...r.furniture, { ...item, x: 0, z: 0 }],
              };
            }
            return r;
          }),
        };
      });
      setSelectedRoomId(targetRoomId);
      setSelectedFurniture({ roomId: targetRoomId, index: movedIndex });
    },
    [commitBuildingUpdate]
  );

  const handleDuplicateFurniture = useCallback(
    (roomId: string, index: number) => {
      let nextIdx = 0;
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => {
          if (r.id !== roomId) return r;
          const orig = r.furniture[index];
          if (!orig) return r;
          const halfW = Math.max(0.15, r.bounds.width / 2 - 0.15);
          const halfD = Math.max(0.15, r.bounds.depth / 2 - 0.15);
          const copy: FurnitureItem = {
            ...orig,
            x: Number(Math.min(halfW, orig.x + 0.4).toFixed(3)),
            z: Number(Math.min(halfD, orig.z + 0.4).toFixed(3)),
          };
          nextIdx = r.furniture.length;
          return { ...r, furniture: [...r.furniture, copy] };
        }),
      }));
      setSelectedFurniture({ roomId, index: nextIdx });
    },
    [commitBuildingUpdate]
  );

  const handleDeleteFurniture = useCallback(
    (roomId: string, index: number) => {
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) =>
          r.id === roomId
            ? { ...r, furniture: r.furniture.filter((_, i) => i !== index) }
            : r
        ),
      }));
      setSelectedFurniture((prev) => {
        if (!prev || prev.roomId !== roomId) return prev;
        if (prev.index === index) return null;
        if (prev.index > index) return { roomId, index: prev.index - 1 };
        return prev;
      });
    },
    [commitBuildingUpdate]
  );

  // =========================================================================
  // ROOM HANDLERS
  // =========================================================================
  const handleSelectRoom = useCallback((room: RoomSpec) => {
    setSelectedRoomId(room.id);
    setSelectedFurniture(null);
  }, []);

  const handleFocusRoom = useCallback((room: RoomSpec) => {
    setSelectedRoomId(room.id);
    setVisibleFloor(room.floor);
    setFocusSignal((n) => n + 1);
  }, []);

  const handleUpdateRoom = useCallback(
    (roomId: string, updater: (room: RoomSpec) => RoomSpec) => {
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => (r.id === roomId ? updater(r) : r)),
      }));
    },
    [commitBuildingUpdate]
  );

  const handleAddRoomFromTemplate = useCallback(
    (preset: RoomTemplatePreset) => {
      const floor = activeFloorForNewRoom;
      const floorRooms = building.rooms.filter(
        (r) => r.floor === floor && !r.isVoid
      );
      let nextX = 0;
      let nextZ = 0;
      if (floorRooms.length > 0) {
        const rightMost = floorRooms.reduce((best, r) =>
          r.bounds.x + r.bounds.width / 2 > best.bounds.x + best.bounds.width / 2
            ? r
            : best
        );
        nextX = Number(
          (
            rightMost.bounds.x +
            rightMost.bounds.width / 2 +
            preset.width / 2
          ).toFixed(2)
        );
        nextZ = rightMost.bounds.z;
        if (nextX + preset.width / 2 > building.lotWidth / 2 + 2) {
          const frontMost = floorRooms.reduce((best, r) =>
            r.bounds.z + r.bounds.depth / 2 >
            best.bounds.z + best.bounds.depth / 2
              ? r
              : best
          );
          nextX = 0;
          nextZ = Number(
            (
              frontMost.bounds.z +
              frontMost.bounds.depth / 2 +
              preset.depth / 2
            ).toFixed(2)
          );
        }
      }

      const roomNum = building.rooms.length + 1;
      const newId = `room-${Date.now().toString(36)}-${roomNum}`;
      const code = `R-${floor + 1}0${floorRooms.length + 1}`;
      const newRoom: RoomSpec = {
        id: newId,
        code,
        name: `${preset.label.id} ${code}`,
        floor,
        category: preset.category,
        rentable: preset.rentable,
        status: "available",
        monthlyRent: preset.rentable ? 900000 : 0,
        deposit: preset.rentable ? 300000 : 0,
        areaSqm: Math.round(preset.width * preset.depth),
        description: `${preset.label.id} (${preset.width}m × ${preset.depth}m)`,
        facilities: [],
        photos: [],
        bounds: {
          x: nextX,
          z: nextZ,
          width: preset.width,
          depth: preset.depth,
        },
        floorMaterial: preset.floorMaterial,
        wallColor: preset.wallColor,
        openings: JSON.parse(JSON.stringify(preset.openings)),
        ...(preset.openSides ? { openSides: [...preset.openSides] } : {}),
        ...(preset.railingSides ? { railingSides: [...preset.railingSides] } : {}),
        ...(preset.openCeiling ? { openCeiling: true } : {}),
        furniture: JSON.parse(JSON.stringify(preset.furniture)),
        walkPoint: {
          x: nextX,
          z: Number((nextZ + preset.depth * 0.25).toFixed(2)),
          lookAtX: nextX,
          lookAtZ: Number((nextZ - preset.depth * 0.25).toFixed(2)),
        },
        connectedRoomIds: [],
      };

      commitBuildingUpdate((prev) => ({
        ...prev,
        lotWidth: Math.max(prev.lotWidth, Math.abs(nextX) * 2 + preset.width + 3),
        lotDepth: Math.max(prev.lotDepth, Math.abs(nextZ) * 2 + preset.depth + 3),
        rooms: [...prev.rooms, newRoom],
      }));
      setSelectedRoomId(newId);
      setSelectedFurniture(null);
      setVisibleFloor(floor);
      setFocusSignal((n) => n + 1);
    },
    [activeFloorForNewRoom, building.rooms, building.lotWidth, commitBuildingUpdate]
  );

  const handleDuplicateRoom = useCallback(
    (roomId: string) => {
      const orig = building.rooms.find((r) => r.id === roomId);
      if (!orig) return;
      const newId = `room-${Date.now().toString(36)}`;
      const nextX = Number((orig.bounds.x + orig.bounds.width).toFixed(2));
      const copy: RoomSpec = {
        ...(JSON.parse(JSON.stringify(orig)) as RoomSpec),
        id: newId,
        code: `${orig.code}-B`,
        name: `${orig.name} (Copy)`,
        bounds: { ...orig.bounds, x: nextX },
        walkPoint: {
          x: Number((orig.walkPoint.x + orig.bounds.width).toFixed(2)),
          z: orig.walkPoint.z,
          lookAtX: Number((orig.walkPoint.lookAtX + orig.bounds.width).toFixed(2)),
          lookAtZ: orig.walkPoint.lookAtZ,
        },
      };
      commitBuildingUpdate((prev) => ({
        ...prev,
        lotWidth: Math.max(prev.lotWidth, Math.abs(nextX) * 2 + copy.bounds.width + 3),
        rooms: [...prev.rooms, copy],
      }));
      setSelectedRoomId(newId);
      setSelectedFurniture(null);
      setVisibleFloor(copy.floor);
      setFocusSignal((n) => n + 1);
    },
    [building.rooms, commitBuildingUpdate]
  );

  const handleDeleteRoom = useCallback(
    (roomId: string) => {
      const nonVoid = building.rooms.filter((r) => !r.isVoid);
      if (nonVoid.length <= 1) return;
      const fallback = nonVoid.find((r) => r.id !== roomId) ?? null;
      commitBuildingUpdate((prev) => ({
        ...prev,
        rooms: prev.rooms
          .filter((r) => r.id !== roomId)
          .map((r) => ({
            ...r,
            connectedRoomIds: r.connectedRoomIds.filter((id) => id !== roomId),
          })),
      }));
      if (selectedRoomId === roomId) {
        setSelectedRoomId(fallback?.id ?? null);
        setSelectedFurniture(null);
      }
    },
    [building.rooms, selectedRoomId, commitBuildingUpdate]
  );

  // =========================================================================
  // BUILDING-LEVEL HANDLERS
  // =========================================================================
  const handleAutoFitRoof = useCallback(() => {
    commitBuildingUpdate((prev) => {
      const enclosed = prev.rooms.filter(
        (r) => !r.isVoid && r.category !== "terrace" && !r.openCeiling
      );
      const targets = enclosed.length > 0 ? enclosed : prev.rooms.filter((r) => !r.isVoid);
      if (targets.length === 0) return prev;
      let minX = Infinity;
      let maxX = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;
      for (const r of targets) {
        minX = Math.min(minX, r.bounds.x - r.bounds.width / 2);
        maxX = Math.max(maxX, r.bounds.x + r.bounds.width / 2);
        minZ = Math.min(minZ, r.bounds.z - r.bounds.depth / 2);
        maxZ = Math.max(maxZ, r.bounds.z + r.bounds.depth / 2);
      }
      return {
        ...prev,
        roofBounds: {
          x: Number(((minX + maxX) / 2).toFixed(2)),
          z: Number(((minZ + maxZ) / 2).toFixed(2)),
          width: Number(Math.max(2, maxX - minX + 0.4).toFixed(2)),
          depth: Number(Math.max(2, maxZ - minZ + 0.4).toFixed(2)),
        },
      };
    });
    onNotify(t.editor.toastRoofFitted);
  }, [commitBuildingUpdate, onNotify, t.editor.toastRoofFitted]);

  const handleStartBlankCanvas = useCallback(() => {
    const starterId = `room-main-${Date.now().toString(36)}`;
    const blankBuilding: BuildingSpec = {
      lotWidth: 12,
      lotDepth: 14,
      floorHeight: 3.0,
      floorCount: 1,
      roofStyle: "modern_flat",
      roofBounds: { x: 0, z: 0, width: 6.4, depth: 5.4 },
      exteriorWallColor: "#eceee9",
      accentWoodColor: "#5c3721",
      roofColor: "#4b5159",
      stairs: [],
      exteriorElements: {},
      rooms: [
        {
          id: starterId,
          code: "R-101",
          name: "Ruang Utama",
          floor: 0,
          category: "living",
          rentable: false,
          status: "available",
          monthlyRent: 0,
          deposit: 0,
          areaSqm: 30,
          description: "Ruang utama lantai 1",
          facilities: [],
          photos: [],
          bounds: { x: 0, z: 0, width: 6.0, depth: 5.0 },
          floorMaterial: "tile_cream",
          wallColor: "#f4f1ea",
          openings: [
            {
              side: "south",
              type: "door",
              offset: 0,
              width: 1.0,
              height: 2.15,
              doorColor: "#6d462b",
            },
            {
              side: "north",
              type: "window",
              offset: 0,
              width: 1.6,
              height: 1.3,
              sillHeight: 0.9,
            },
          ],
          furniture: [],
          walkPoint: { x: 0, z: 1.2, lookAtX: 0, lookAtZ: -1.2 },
          connectedRoomIds: [],
        },
      ],
    };
    commitBuildingUpdate(() => blankBuilding);
    setSelectedRoomId(starterId);
    setSelectedFurniture(null);
    setPlacingItem(null);
    setVisibleFloor(0);
    setFocusSignal((n) => n + 1);
    onNotify(t.editor.toastBlankReady);
  }, [commitBuildingUpdate, onNotify, t.editor.toastBlankReady]);

  const handleSaveBuilding = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/properties/${property.id}/building`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ building }),
      });
      if (!res.ok) throw new Error("Failed to save");
      const data = (await res.json()) as { property: Property };
      const savedBuilding = cloneBuilding(data.property.building);
      setBuilding(savedBuilding);
      setHistory([cloneBuilding(savedBuilding)]);
      setHistoryIdx(0);
      setDirty(false);
      onPropertySaved(data.property);
      onNotify(t.editor.toastSaved);
    } catch {
      onNotify(t.editor.toastSaveErr);
    } finally {
      setSaving(false);
    }
  };

  const handleResetToSeed = async () => {
    setResetting(true);
    try {
      const res = await fetch(`/api/admin/properties/${property.id}/building`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (!res.ok) throw new Error("Failed to reset");
      const data = (await res.json()) as { property: Property };
      const resetBuilding = cloneBuilding(data.property.building);
      setBuilding(resetBuilding);
      setHistory([cloneBuilding(resetBuilding)]);
      setHistoryIdx(0);
      setDirty(false);
      const firstRoom = resetBuilding.rooms.find((r) => !r.isVoid) ?? null;
      setSelectedRoomId(firstRoom?.id ?? null);
      setSelectedFurniture(null);
      setPlacingItem(null);
      setVisibleFloor(firstRoom?.floor ?? 0);
      onPropertySaved(data.property);
      onNotify(t.editor.toastResetDone);
    } catch {
      onNotify(t.editor.toastResetErr);
    } finally {
      setResetting(false);
    }
  };

  const handleDiscardChanges = () => {
    const original = cloneBuilding(property.building);
    setBuilding(original);
    setHistory([cloneBuilding(original)]);
    setHistoryIdx(0);
    setDirty(false);
    setSelectedFurniture(null);
    setPlacingItem(null);
  };

  // =========================================================================
  // KEYBOARD SHORTCUTS
  // =========================================================================
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      const mod = e.ctrlKey || e.metaKey;

      if (mod && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if (mod && e.key.toLowerCase() === "y") {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (mod && e.key.toLowerCase() === "d" && selectedFurniture) {
        e.preventDefault();
        handleDuplicateFurniture(
          selectedFurniture.roomId,
          selectedFurniture.index
        );
        return;
      }

      if (e.key === "Escape") {
        if (placingItem) {
          setPlacingItem(null);
        } else if (selectedFurniture) {
          setSelectedFurniture(null);
        }
        return;
      }

      if (e.key.toLowerCase() === "r") {
        if (placingItem) {
          e.preventDefault();
          handleRotatePlacing();
          return;
        }
        if (selectedFurniture) {
          e.preventDefault();
          const room = buildingRef.current.rooms.find(
            (r) => r.id === selectedFurniture.roomId
          );
          const item = room?.furniture[selectedFurniture.index];
          if (item) {
            const delta = e.shiftKey ? Math.PI / 4 : Math.PI / 2;
            const nextRot = Number(
              (((item.rotationY ?? 0) + delta) % (Math.PI * 2)).toFixed(4)
            );
            handleUpdateFurniture(
              selectedFurniture.roomId,
              selectedFurniture.index,
              { rotationY: nextRot }
            );
          }
          return;
        }
      }

      if ((e.key === "Delete" || e.key === "Backspace") && selectedFurniture) {
        e.preventDefault();
        handleDeleteFurniture(selectedFurniture.roomId, selectedFurniture.index);
        return;
      }

      if (
        selectedFurniture &&
        ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)
      ) {
        e.preventDefault();
        const step = snapGrid > 0 ? snapGrid : 0.1;
        const room = buildingRef.current.rooms.find(
          (r) => r.id === selectedFurniture.roomId
        );
        const item = room?.furniture[selectedFurniture.index];
        if (!room || !item) return;
        const dx =
          e.key === "ArrowRight" ? step : e.key === "ArrowLeft" ? -step : 0;
        const dz =
          e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0;
        const halfW = Math.max(0.15, room.bounds.width / 2 - 0.1);
        const halfD = Math.max(0.15, room.bounds.depth / 2 - 0.1);
        handleUpdateFurniture(
          selectedFurniture.roomId,
          selectedFurniture.index,
          {
            x: Math.max(-halfW, Math.min(halfW, Number((item.x + dx).toFixed(3)))),
            z: Math.max(-halfD, Math.min(halfD, Number((item.z + dz).toFixed(3)))),
          }
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    placingItem,
    selectedFurniture,
    snapGrid,
    handleUndo,
    handleRedo,
    handleRotatePlacing,
    handleUpdateFurniture,
    handleDuplicateFurniture,
    handleDeleteFurniture,
  ]);

  return (
    <div className="mt-5 space-y-3">
      {/* Offscreen single-context 3D thumbnail baker for household furniture buttons */}
      <FurniturePreviewBaker />

      {/* Studio Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#DDD6CA] bg-[#FAF8F4] px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] tracking-[0.12em] text-[#9E472A] uppercase">
                {t.editor.studioEyebrow}
              </span>
              {dirty && (
                <span className="border border-[#E3C7C3] bg-[#FBF4F1] px-1.5 py-0.5 font-mono text-[9px] font-medium text-[#9E472A] uppercase">
                  {t.editor.unsavedBadge}
                </span>
              )}
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-[#575148]">
              {building.rooms.filter((r) => !r.isVoid).length}{" "}
              {t.editor.roomsUnit} · {totalFurnitureCount}{" "}
              {t.editor.furnitureUnit} · {building.floorCount}{" "}
              {t.editor.floorsUnit}
            </p>
          </div>

          <div className="flex items-center border border-[#CFC7B9] bg-white">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyIdx <= 0}
              title="Undo (Ctrl+Z)"
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#191714] transition hover:bg-[#F4F1EA] disabled:opacity-35"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyIdx >= history.length - 1}
              title="Redo (Ctrl+Y)"
              className="flex items-center gap-1 border-l border-[#E5DED2] px-2.5 py-1.5 text-xs text-[#191714] transition hover:bg-[#F4F1EA] disabled:opacity-35"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {dirty && (
            <button
              type="button"
              onClick={handleDiscardChanges}
              className="inline-flex items-center gap-1 border border-[#CFC7B9] bg-white px-3 py-1.5 text-xs font-medium text-[#575148] transition hover:border-[#191714] hover:text-[#191714]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.editor.discardBtn}
            </button>
          )}

          <button
            type="button"
            onClick={handleSaveBuilding}
            disabled={saving || !dirty}
            className="inline-flex items-center gap-1.5 bg-[#234E3C] px-4 py-1.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#1B3D2F] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? t.admin.saving : t.editor.saveModelBtn}
          </button>

          <Link
            href={`/properties/${property.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border border-[#CFC7B9] bg-white px-3 py-1.5 text-xs font-medium text-[#191714] transition hover:border-[#9E472A] hover:text-[#9E472A]"
          >
            {t.editor.previewPublicBtn}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 3-Pane Studio Workbench */}
      <div className="grid gap-3 xl:grid-cols-[288px_1fr_316px]">
        {/* Left Panel: Furniture Catalog / Rooms / Building */}
        <aside className="flex h-[540px] flex-col overflow-hidden border border-[#DDD6CA] bg-[#FAF8F4] xl:h-[680px]">
          <div className="grid grid-cols-3 border-b border-[#DDD6CA] bg-[#EFEAE0]/70">
            {[
              {
                id: "furniture" as const,
                label: t.editor.tabFurniture,
                icon: Armchair,
              },
              {
                id: "rooms" as const,
                label: t.editor.tabRooms,
                icon: LayoutGrid,
              },
              {
                id: "building" as const,
                label: t.editor.tabBuilding,
                icon: Building2,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = leftTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLeftTab(tab.id)}
                  className={`flex items-center justify-center gap-1 border-b-2 px-2 py-2.5 font-mono text-[10px] font-medium uppercase transition ${
                    active
                      ? "border-[#9E472A] bg-[#FAF8F4] text-[#191714]"
                      : "border-transparent text-[#625C53] hover:text-[#191714]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="min-h-0 flex-1">
            {leftTab === "furniture" && (
              <FurnitureCatalogPanel
                activePlacingKind={placingItem?.kind ?? null}
                hasSelectedRoom={Boolean(selectedRoom)}
                onStartPlacing={handleStartPlacing}
                onQuickAddToRoom={handleQuickAddToRoom}
              />
            )}
            {leftTab === "rooms" && (
              <RoomListPanel
                rooms={building.rooms}
                floorCount={building.floorCount}
                activeFloorForNewRoom={activeFloorForNewRoom}
                selectedRoomId={selectedRoomId}
                onSelectRoom={handleSelectRoom}
                onFocusRoom={handleFocusRoom}
                onAddRoomFromTemplate={handleAddRoomFromTemplate}
                onDuplicateRoom={handleDuplicateRoom}
                onDeleteRoom={handleDeleteRoom}
              />
            )}
            {leftTab === "building" && (
              <BuildingSettingsPanel
                building={building}
                resetting={resetting}
                onUpdateBuilding={commitBuildingUpdate}
                onAutoFitRoof={handleAutoFitRoof}
                onStartBlankCanvas={handleStartBlankCanvas}
                onResetToSeed={handleResetToSeed}
              />
            )}
          </div>
        </aside>

        {/* Center Interactive 3D Viewport */}
        <div className="h-[540px] xl:h-[680px]">
          <BuildingEditorViewport
            property={previewProperty}
            selectedRoomId={selectedRoomId}
            selectedFurniture={selectedFurniture}
            placingItem={placingItem}
            visibleFloor={visibleFloor}
            snapGrid={snapGrid}
            focusSignal={focusSignal}
            onVisibleFloorChange={setVisibleFloor}
            onSelectRoom={handleSelectRoom}
            onSelectFurniture={(roomId, index) => {
              setSelectedRoomId(roomId);
              setSelectedFurniture({ roomId, index });
            }}
            onMoveFurniture={handleMoveFurnitureTransient}
            onMoveFurnitureEnd={handleMoveFurnitureEnd}
            onPlaceFurniture={handlePlaceFurniture}
            onRotatePlacing={handleRotatePlacing}
            onCancelPlacing={() => setPlacingItem(null)}
            onSnapGridChange={setSnapGrid}
            onFocusSelectedRoom={() => setFocusSignal((n) => n + 1)}
          />
        </div>

        {/* Right Panel: Context-Sensitive Inspector (Furniture / Room) */}
        <aside className="flex h-[540px] flex-col overflow-hidden border border-[#DDD6CA] bg-[#FAF8F4] xl:h-[680px]">
          <InspectorPanel
            rooms={building.rooms}
            floorCount={building.floorCount}
            selectedRoom={selectedRoom}
            selectedFurnitureIndex={
              selectedFurniture?.roomId === selectedRoom?.id
                ? selectedFurniture?.index ?? null
                : null
            }
            snapGrid={snapGrid}
            onSelectFurniture={(roomId, index) => {
              setSelectedRoomId(roomId);
              setSelectedFurniture({ roomId, index });
            }}
            onClearFurnitureSelection={() => setSelectedFurniture(null)}
            onUpdateFurniture={handleUpdateFurniture}
            onMoveFurnitureToRoom={handleMoveFurnitureToRoom}
            onDuplicateFurniture={handleDuplicateFurniture}
            onDeleteFurniture={handleDeleteFurniture}
            onUpdateRoom={handleUpdateRoom}
            onFocusRoom={handleFocusRoom}
            onDuplicateRoom={handleDuplicateRoom}
            onDeleteRoom={handleDeleteRoom}
          />
        </aside>
      </div>
    </div>
  );
}

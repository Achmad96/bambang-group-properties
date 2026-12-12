"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Armchair, ArrowUpRight, Building2, LayoutGrid, Redo2, RotateCcw, Save, Undo2 } from "lucide-react";
import type { FurnitureItem, FurnitureKind, Property, RoomSpec } from "@/types/property";
import type { FloorFilter } from "@/components/three/BuildingScene";
import type { PlacingItemState } from "@/components/three/BuildingEditorViewport";
import { useLocale } from "@/components/LocaleProvider";
import { ViewportLoadingState } from "@/components/ui/FormControls";
import { useBuildingHistory } from "@/hooks/useBuildingHistory";
import { useEditorShortcuts } from "@/hooks/useEditorShortcuts";
import {
  computeAutoFitRoofBounds,
  createBlankBuilding,
  createRoomFromTemplate,
  duplicateRoomSpec,
} from "@/lib/building-ops";
import type { RoomTemplatePreset } from "@/lib/furniture-catalog";
import { clampToRoom, rotateAngle } from "@/lib/math";
import { BuildingSettingsPanel } from "./BuildingSettingsPanel";
import { FurnitureCatalogPanel } from "./FurnitureCatalogPanel";
import { InspectorPanel } from "./InspectorPanel";
import { RoomListPanel } from "./RoomListPanel";

function EditorViewportFallback() {
  const { t } = useLocale();
  return <ViewportLoadingState subtitle={t.editor.loadingStudio} />;
}

const BuildingEditorViewport = dynamic(
  () => import("@/components/three/BuildingEditorViewport").then((mod) => mod.BuildingEditorViewport),
  { ssr: false, loading: () => <EditorViewportFallback /> }
);

const FurniturePreviewBaker = dynamic(
  () => import("@/components/three/FurniturePreviewBaker").then((mod) => mod.FurniturePreviewBaker),
  { ssr: false }
);

interface BuildingEditorClientProps {
  property: Property;
  initialRoomId?: string | null;
  onPropertySaved: (updated: Property) => void;
  onNotify: (message: string) => void;
}

export function BuildingEditorClient({
  property,
  initialRoomId = null,
  onPropertySaved,
  onNotify,
}: BuildingEditorClientProps) {
  const { t } = useLocale();
  const {
    building,
    buildingRef,
    setBuilding,
    dirty,
    canUndo,
    canRedo,
    commit,
    pushSnapshot,
    reset,
    undo,
    redo,
  } = useBuildingHistory(property.building);

  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);

  const initialRoom = useMemo(() => {
    const rooms = property.building.rooms.filter((r) => !r.isVoid);
    return (initialRoomId ? rooms.find((r) => r.id === initialRoomId) : null) ?? rooms[0] ?? null;
  }, [property.building.rooms, initialRoomId]);

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(initialRoom?.id ?? null);
  const [selectedFurniture, setSelectedFurniture] = useState<{ roomId: string; index: number } | null>(
    null
  );
  const [placingItem, setPlacingItem] = useState<PlacingItemState | null>(null);
  const [visibleFloor, setVisibleFloor] = useState<FloorFilter>(initialRoom?.floor ?? 0);
  const [snapGrid, setSnapGrid] = useState(0.1);
  const [focusSignal, setFocusSignal] = useState(0);
  const [leftTab, setLeftTab] = useState<"furniture" | "rooms" | "building">("furniture");

  const prevPropertyIdRef = useRef(property.id);
  useEffect(() => {
    if (prevPropertyIdRef.current !== property.id) {
      prevPropertyIdRef.current = property.id;
      const fresh = reset(property.building);
      const firstRoom =
        fresh.rooms.find((r) => r.id === initialRoomId && !r.isVoid) ??
        fresh.rooms.find((r) => !r.isVoid) ??
        null;
      setSelectedRoomId(firstRoom?.id ?? null);
      setSelectedFurniture(null);
      setPlacingItem(null);
      setVisibleFloor(firstRoom?.floor ?? 0);
    }
  }, [property.id, property.building, initialRoomId, reset]);

  useEffect(() => {
    if (!initialRoomId) return;
    const target = buildingRef.current.rooms.find((r) => r.id === initialRoomId && !r.isVoid);
    if (target) {
      setSelectedRoomId(target.id);
      setSelectedFurniture(null);
      setVisibleFloor(target.floor);
      setFocusSignal((n) => n + 1);
    }
  }, [initialRoomId, buildingRef]);

  const handleUndo = useCallback(() => {
    if (undo()) setSelectedFurniture(null);
  }, [undo]);

  const handleRedo = useCallback(() => {
    if (redo()) setSelectedFurniture(null);
  }, [redo]);

  const previewProperty = useMemo<Property>(() => ({ ...property, building }), [property, building]);
  const selectedRoom = useMemo(
    () => building.rooms.find((r) => r.id === selectedRoomId) ?? null,
    [building.rooms, selectedRoomId]
  );
  const activeFloorForNewRoom =
    visibleFloor === "all" ? (selectedRoom?.floor ?? 0) : Math.min(visibleFloor, building.floorCount - 1);
  const totalFurnitureCount = useMemo(
    () => building.rooms.reduce((sum, r) => sum + r.furniture.length, 0),
    [building.rooms]
  );
  const nonVoidRoomCount = useMemo(
    () => building.rooms.filter((r) => !r.isVoid).length,
    [building.rooms]
  );

  const handleStartPlacing = useCallback(
    (kind: FurnitureKind, defaultColor?: string) => {
      setPlacingItem((prev) =>
        prev?.kind === kind ? null : { kind, rotationY: 0, color: defaultColor, scale: 1 }
      );
      if (visibleFloor === "all") {
        setVisibleFloor(selectedRoom?.floor ?? 0);
      }
    },
    [visibleFloor, selectedRoom?.floor]
  );

  const handleRotatePlacing = useCallback(() => {
    setPlacingItem((prev) =>
      prev ? { ...prev, rotationY: rotateAngle(prev.rotationY, Math.PI / 2) } : null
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
      commit((prev) => ({
        ...prev,
        rooms: prev.rooms.map((room) => {
          if (room.id !== roomId) return room;
          insertedIdx = room.furniture.length;
          return { ...room, furniture: [...room.furniture, newItem] };
        }),
      }));
      setSelectedRoomId(roomId);
      if (!shiftKey) {
        setSelectedFurniture({ roomId, index: insertedIdx });
        setPlacingItem(null);
      }
    },
    [placingItem, commit]
  );

  const handleQuickAddToRoom = useCallback(
    (kind: FurnitureKind, defaultColor?: string) => {
      const targetRoom = selectedRoom ?? building.rooms.find((r) => !r.isVoid) ?? null;
      if (!targetRoom) return;
      const newItem: FurnitureItem = {
        kind,
        x: 0,
        z: 0,
        rotationY: 0,
        ...(defaultColor ? { color: defaultColor } : {}),
      };
      const nextIndex = targetRoom.furniture.length;
      commit((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) =>
          r.id === targetRoom.id ? { ...r, furniture: [...r.furniture, newItem] } : r
        ),
      }));
      setSelectedRoomId(targetRoom.id);
      setSelectedFurniture({ roomId: targetRoom.id, index: nextIndex });
      setPlacingItem(null);
      if (visibleFloor === "all") setVisibleFloor(targetRoom.floor);
    },
    [selectedRoom, building.rooms, commit, visibleFloor]
  );

  const handleMoveFurnitureTransient = useCallback(
    (roomId: string, index: number, x: number, z: number) => {
      setBuilding((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => {
          if (r.id !== roomId || !r.furniture[index]) return r;
          return {
            ...r,
            furniture: r.furniture.map((item, i) => (i === index ? { ...item, x, z } : item)),
          };
        }),
      }));
    },
    [setBuilding]
  );

  const handleMoveFurnitureEnd = useCallback(() => {
    pushSnapshot(buildingRef.current);
  }, [pushSnapshot, buildingRef]);

  const handleUpdateFurniture = useCallback(
    (roomId: string, index: number, patch: Partial<FurnitureItem>) => {
      commit((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) =>
          r.id !== roomId
            ? r
            : {
                ...r,
                furniture: r.furniture.map((item, i) =>
                  i === index ? { ...item, ...patch } : item
                ),
              }
        ),
      }));
    },
    [commit]
  );

  const handleMoveFurnitureToRoom = useCallback(
    (fromRoomId: string, index: number, targetRoomId: string) => {
      if (fromRoomId === targetRoomId) return;
      let movedIndex = 0;
      commit((prev) => {
        const item = prev.rooms.find((r) => r.id === fromRoomId)?.furniture[index];
        if (!item) return prev;
        return {
          ...prev,
          rooms: prev.rooms.map((r) => {
            if (r.id === fromRoomId) {
              return { ...r, furniture: r.furniture.filter((_, i) => i !== index) };
            }
            if (r.id === targetRoomId) {
              movedIndex = r.furniture.length;
              return { ...r, furniture: [...r.furniture, { ...item, x: 0, z: 0 }] };
            }
            return r;
          }),
        };
      });
      setSelectedRoomId(targetRoomId);
      setSelectedFurniture({ roomId: targetRoomId, index: movedIndex });
    },
    [commit]
  );

  const handleDuplicateFurniture = useCallback(
    (roomId: string, index: number) => {
      let nextIdx = 0;
      commit((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => {
          if (r.id !== roomId) return r;
          const orig = r.furniture[index];
          if (!orig) return r;
          const pos = clampToRoom(orig.x + 0.4, orig.z + 0.4, r.bounds.width, r.bounds.depth, 0.15);
          nextIdx = r.furniture.length;
          return { ...r, furniture: [...r.furniture, { ...orig, ...pos }] };
        }),
      }));
      setSelectedFurniture({ roomId, index: nextIdx });
    },
    [commit]
  );

  const handleDeleteFurniture = useCallback(
    (roomId: string, index: number) => {
      commit((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) =>
          r.id === roomId ? { ...r, furniture: r.furniture.filter((_, i) => i !== index) } : r
        ),
      }));
      setSelectedFurniture((prev) => {
        if (!prev || prev.roomId !== roomId) return prev;
        if (prev.index === index) return null;
        return prev.index > index ? { roomId, index: prev.index - 1 } : prev;
      });
    },
    [commit]
  );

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
      commit((prev) => ({
        ...prev,
        rooms: prev.rooms.map((r) => (r.id === roomId ? updater(r) : r)),
      }));
    },
    [commit]
  );

  const handleAddRoomFromTemplate = useCallback(
    (preset: RoomTemplatePreset) => {
      const newRoom = createRoomFromTemplate(building, preset, activeFloorForNewRoom);
      commit((prev) => ({
        ...prev,
        lotWidth: Math.max(prev.lotWidth, Math.abs(newRoom.bounds.x) * 2 + preset.width + 3),
        lotDepth: Math.max(prev.lotDepth, Math.abs(newRoom.bounds.z) * 2 + preset.depth + 3),
        rooms: [...prev.rooms, newRoom],
      }));
      setSelectedRoomId(newRoom.id);
      setSelectedFurniture(null);
      setVisibleFloor(newRoom.floor);
      setFocusSignal((n) => n + 1);
    },
    [activeFloorForNewRoom, building, commit]
  );

  const handleDuplicateRoom = useCallback(
    (roomId: string) => {
      const orig = building.rooms.find((r) => r.id === roomId);
      if (!orig) return;
      const copy = duplicateRoomSpec(orig);
      commit((prev) => ({
        ...prev,
        lotWidth: Math.max(prev.lotWidth, Math.abs(copy.bounds.x) * 2 + copy.bounds.width + 3),
        rooms: [...prev.rooms, copy],
      }));
      setSelectedRoomId(copy.id);
      setSelectedFurniture(null);
      setVisibleFloor(copy.floor);
      setFocusSignal((n) => n + 1);
    },
    [building.rooms, commit]
  );

  const handleDeleteRoom = useCallback(
    (roomId: string) => {
      const nonVoid = building.rooms.filter((r) => !r.isVoid);
      if (nonVoid.length <= 1) return;
      const fallback = nonVoid.find((r) => r.id !== roomId) ?? null;
      commit((prev) => ({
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
    [building.rooms, selectedRoomId, commit]
  );

  const handleAutoFitRoof = useCallback(() => {
    commit((prev) => ({ ...prev, roofBounds: computeAutoFitRoofBounds(prev) }));
    onNotify(t.editor.toastRoofFitted);
  }, [commit, onNotify, t.editor.toastRoofFitted]);

  const handleStartBlankCanvas = useCallback(() => {
    const { building: blank, starterRoomId } = createBlankBuilding();
    commit(() => blank);
    setSelectedRoomId(starterRoomId);
    setSelectedFurniture(null);
    setPlacingItem(null);
    setVisibleFloor(0);
    setFocusSignal((n) => n + 1);
    onNotify(t.editor.toastBlankReady);
  }, [commit, onNotify, t.editor.toastBlankReady]);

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
      reset(data.property.building);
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
      const restored = reset(data.property.building);
      const firstRoom = restored.rooms.find((r) => !r.isVoid) ?? null;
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
    reset(property.building);
    setSelectedFurniture(null);
    setPlacingItem(null);
  };

  useEditorShortcuts({
    buildingRef,
    hasPlacingItem: Boolean(placingItem),
    selectedFurniture,
    snapGrid,
    onUndo: handleUndo,
    onRedo: handleRedo,
    onRotatePlacing: handleRotatePlacing,
    onCancelPlacing: () => setPlacingItem(null),
    onClearFurnitureSelection: () => setSelectedFurniture(null),
    onUpdateFurniture: handleUpdateFurniture,
    onDuplicateFurniture: handleDuplicateFurniture,
    onDeleteFurniture: handleDeleteFurniture,
  });

  const handleSelectFurniture = useCallback((roomId: string, index: number) => {
    setSelectedRoomId(roomId);
    setSelectedFurniture({ roomId, index });
  }, []);

  const leftTabs = [
    { id: "furniture" as const, label: t.editor.tabFurniture, icon: Armchair },
    { id: "rooms" as const, label: t.editor.tabRooms, icon: LayoutGrid },
    { id: "building" as const, label: t.editor.tabBuilding, icon: Building2 },
  ];

  return (
    <div className="mt-5 space-y-3">
      <FurniturePreviewBaker />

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
              {nonVoidRoomCount} {t.editor.roomsUnit} · {totalFurnitureCount} {t.editor.furnitureUnit}{" "}
              · {building.floorCount} {t.editor.floorsUnit}
            </p>
          </div>

          <div className="flex items-center border border-[#CFC7B9] bg-white">
            <button
              type="button"
              onClick={handleUndo}
              disabled={!canUndo}
              title="Undo (Ctrl+Z)"
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#191714] transition hover:bg-[#F4F1EA] disabled:opacity-35"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={!canRedo}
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

      <div className="grid gap-3 xl:grid-cols-[288px_1fr_316px]">
        <aside className="flex h-135 flex-col overflow-hidden border border-[#DDD6CA] bg-[#FAF8F4] xl:h-170">
          <div className="grid grid-cols-3 border-b border-[#DDD6CA] bg-[#EFEAE0]/70">
            {leftTabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setLeftTab(id)}
                className={`flex items-center justify-center gap-1 border-b-2 px-2 py-2.5 font-mono text-[10px] font-medium uppercase transition ${
                  leftTab === id
                    ? "border-[#9E472A] bg-[#FAF8F4] text-[#191714]"
                    : "border-transparent text-[#625C53] hover:text-[#191714]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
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
                onUpdateBuilding={commit}
                onAutoFitRoof={handleAutoFitRoof}
                onStartBlankCanvas={handleStartBlankCanvas}
                onResetToSeed={handleResetToSeed}
              />
            )}
          </div>
        </aside>

        <div className="h-135 xl:h-170">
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
            onSelectFurniture={handleSelectFurniture}
            onMoveFurniture={handleMoveFurnitureTransient}
            onMoveFurnitureEnd={handleMoveFurnitureEnd}
            onPlaceFurniture={handlePlaceFurniture}
            onRotatePlacing={handleRotatePlacing}
            onCancelPlacing={() => setPlacingItem(null)}
            onSnapGridChange={setSnapGrid}
            onFocusSelectedRoom={() => setFocusSignal((n) => n + 1)}
          />
        </div>

        <aside className="flex h-135 flex-col overflow-hidden border border-[#DDD6CA] bg-[#FAF8F4] xl:h-170">
          <InspectorPanel
            rooms={building.rooms}
            floorCount={building.floorCount}
            selectedRoom={selectedRoom}
            selectedFurnitureIndex={
              selectedFurniture?.roomId === selectedRoom?.id
                ? (selectedFurniture?.index ?? null)
                : null
            }
            snapGrid={snapGrid}
            onSelectFurniture={handleSelectFurniture}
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

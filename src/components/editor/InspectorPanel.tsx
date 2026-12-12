"use client";

import React, { useSyncExternalStore } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Box,
  ChevronLeft,
  Copy,
  Crosshair,
  DoorOpen,
  Plus,
  RotateCcw,
  RotateCw,
  Trash2,
} from "lucide-react";
import type {
  FloorMaterial,
  FurnitureItem,
  RoomCategory,
  RoomSpec,
  WallOpening,
  WallSide,
} from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import {
  FLOOR_MATERIAL_OPTIONS,
  FURNITURE_COLOR_SWATCHES,
  getFurnitureMeta,
  WALL_COLOR_SWATCHES,
} from "@/lib/furniture-catalog";
import {
  getFurniturePreviewUrl,
  getFurniturePreviewVersion,
  subscribeFurniturePreviews,
} from "@/lib/furniture-preview-cache";

interface InspectorPanelProps {
  rooms: RoomSpec[];
  floorCount: number;
  selectedRoom: RoomSpec | null;
  selectedFurnitureIndex: number | null;
  snapGrid: number;
  onSelectFurniture: (roomId: string, index: number) => void;
  onClearFurnitureSelection: () => void;
  onUpdateFurniture: (
    roomId: string,
    index: number,
    patch: Partial<FurnitureItem>
  ) => void;
  onMoveFurnitureToRoom: (
    fromRoomId: string,
    index: number,
    targetRoomId: string
  ) => void;
  onDuplicateFurniture: (roomId: string, index: number) => void;
  onDeleteFurniture: (roomId: string, index: number) => void;
  onUpdateRoom: (roomId: string, updater: (room: RoomSpec) => RoomSpec) => void;
  onFocusRoom: (room: RoomSpec) => void;
  onDuplicateRoom: (roomId: string) => void;
  onDeleteRoom: (roomId: string) => void;
}

const ROOM_CATEGORIES: { value: RoomCategory; label: { id: string; en: string } }[] = [
  { value: "bedroom", label: { id: "Kamar Tidur", en: "Bedroom" } },
  { value: "living", label: { id: "Ruang Tamu", en: "Living Room" } },
  { value: "kitchen", label: { id: "Dapur", en: "Kitchen" } },
  { value: "dining", label: { id: "Ruang Makan", en: "Dining" } },
  { value: "bathroom", label: { id: "Kamar Mandi", en: "Bathroom" } },
  { value: "corridor", label: { id: "Koridor", en: "Corridor" } },
  { value: "balcony", label: { id: "Balkon", en: "Balcony" } },
  { value: "terrace", label: { id: "Teras", en: "Terrace" } },
  { value: "utility", label: { id: "Utilitas / Cuci", en: "Utility / Laundry" } },
];

const OPENING_TYPES: { value: WallOpening["type"]; label: { id: string; en: string } }[] = [
  { value: "door", label: { id: "Pintu Kayu", en: "Wood Door" } },
  { value: "door_transom", label: { id: "Pintu + Bovenlicht", en: "Transom Door" } },
  { value: "window", label: { id: "Jendela Kaca", en: "Glass Window" } },
  { value: "nako_louver", label: { id: "Jendela Nako + Gorden", en: "Nako Window" } },
  { value: "nako_grille", label: { id: "Jendela Nako Teralis", en: "Nako Grille" } },
  { value: "sliding_glass", label: { id: "Pintu Kaca Geser", en: "Sliding Glass" } },
  { value: "archway", label: { id: "Bukaan / Lengkungan", en: "Open Archway" } },
  { value: "roster", label: { id: "Ventilasi Roster", en: "Terracotta Roster" } },
];

const WALL_SIDES: { side: WallSide; short: string }[] = [
  { side: "north", short: "N" },
  { side: "east", short: "E" },
  { side: "south", short: "S" },
  { side: "west", short: "W" },
];

export function InspectorPanel({
  rooms,
  floorCount,
  selectedRoom,
  selectedFurnitureIndex,
  snapGrid,
  onSelectFurniture,
  onClearFurnitureSelection,
  onUpdateFurniture,
  onMoveFurnitureToRoom,
  onDuplicateFurniture,
  onDeleteFurniture,
  onUpdateRoom,
  onFocusRoom,
  onDuplicateRoom,
  onDeleteRoom,
}: InspectorPanelProps) {
  const { locale, t } = useLocale();
  const previewVersion = useSyncExternalStore(
    subscribeFurniturePreviews,
    getFurniturePreviewVersion,
    () => 0
  );
  void previewVersion;

  const inputClass =
    "mt-1 w-full border border-[#CFC7B9] bg-white px-2 py-1 text-xs text-[#191714] outline-none focus:border-[#191714]";
  const labelClass =
    "block font-mono text-[10px] tracking-wider text-[#575148] uppercase";

  if (!selectedRoom) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <p className="font-serif text-xl text-[#191714]">
          {t.editor.emptyInspectorTitle}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#625C53]">
          {t.editor.emptyInspectorBody}
        </p>
      </div>
    );
  }

  const selectedFurniture =
    selectedFurnitureIndex !== null
      ? selectedRoom.furniture[selectedFurnitureIndex] ?? null
      : null;

  // =========================================================================
  // FURNITURE INSPECTOR MODE
  // =========================================================================
  if (selectedFurniture && selectedFurnitureIndex !== null) {
    const meta = getFurnitureMeta(selectedFurniture.kind);
    const rotDeg = Math.round(
      ((((selectedFurniture.rotationY ?? 0) * 180) / Math.PI) % 360 + 360) % 360
    );
    const scale = selectedFurniture.scale ?? 1;
    const nudgeStep = snapGrid > 0 ? snapGrid : 0.1;

    const setRotDeg = (deg: number) => {
      const normalized = ((deg % 360) + 360) % 360;
      onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
        rotationY: Number(((normalized * Math.PI) / 180).toFixed(4)),
      });
    };

    const nudge = (dx: number, dz: number) => {
      const halfW = Math.max(0.15, selectedRoom.bounds.width / 2 - 0.1);
      const halfD = Math.max(0.15, selectedRoom.bounds.depth / 2 - 0.1);
      const nx = Math.max(-halfW, Math.min(halfW, Number((selectedFurniture.x + dx).toFixed(3))));
      const nz = Math.max(-halfD, Math.min(halfD, Number((selectedFurniture.z + dz).toFixed(3))));
      onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, { x: nx, z: nz });
    };

    return (
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="border-b border-[#E5DED2] bg-[#EFEAE0]/60 p-3">
          <button
            type="button"
            onClick={onClearFurnitureSelection}
            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#625C53] hover:text-[#191714]"
          >
            <ChevronLeft className="h-3 w-3" />
            {t.editor.backToRoom(selectedRoom.code)}
          </button>
          <div className="mt-1.5 flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="h-11 w-14 shrink-0 overflow-hidden border border-[#CFC7B9] bg-[#F3EFE7]">
                {getFurniturePreviewUrl(selectedFurniture.kind) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={getFurniturePreviewUrl(selectedFurniture.kind)}
                    alt={meta.name[locale]}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <Box className="h-3.5 w-3.5 text-[#A69C8E]" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-serif text-xl leading-tight text-[#191714]">
                  {meta.name[locale]}
                </h3>
                <p className="mt-0.5 font-mono text-[10px] text-[#7A7368]">
                  {meta.footprint.width.toFixed(1)}×{meta.footprint.depth.toFixed(1)}m ·{" "}
                  {selectedRoom.code}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  onDuplicateFurniture(selectedRoom.id, selectedFurnitureIndex)
                }
                title={t.editor.duplicateBtn}
                className="border border-[#CFC7B9] bg-white p-1.5 text-[#191714] hover:border-[#191714]"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onDeleteFurniture(selectedRoom.id, selectedFurnitureIndex)
                }
                title={t.editor.deleteBtn}
                className="border border-[#E3C7C3] bg-[#F9EFED] p-1.5 text-[#8E2F26] hover:border-[#8E2F26]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-3">
          {/* Position + Nudge Controls */}
          <section className="space-y-2">
            <div className="flex items-center justify-between">
              <span className={labelClass}>{t.editor.positionLabel}</span>
              <button
                type="button"
                onClick={() =>
                  onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                    x: 0,
                    z: 0,
                  })
                }
                className="font-mono text-[10px] text-[#234E3C] hover:underline"
              >
                {t.editor.centerBtn}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-mono text-[10px] text-[#7A7368]">X (m)</label>
                <input
                  type="number"
                  step={nudgeStep}
                  value={selectedFurniture.x}
                  onChange={(e) =>
                    onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                      x: Number(e.target.value) || 0,
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-[#7A7368]">Z (m)</label>
                <input
                  type="number"
                  step={nudgeStep}
                  value={selectedFurniture.z}
                  onChange={(e) =>
                    onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                      z: Number(e.target.value) || 0,
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            {/* Directional Nudge Pad */}
            <div className="grid grid-cols-4 gap-1 pt-0.5">
              <button
                type="button"
                onClick={() => nudge(-nudgeStep, 0)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title="-X"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0, -nudgeStep)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title="-Z"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0, nudgeStep)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title="+Z"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => nudge(nudgeStep, 0)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title="+X"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>

          {/* Rotation */}
          <section className="space-y-2 border-t border-[#E5DED2] pt-3">
            <div className="flex items-center justify-between">
              <span className={labelClass}>{t.editor.rotationLabel}</span>
              <span className="font-mono text-[11px] font-medium text-[#191714] tabular-nums">
                {rotDeg}°
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={355}
              step={5}
              value={rotDeg}
              onChange={(e) => setRotDeg(Number(e.target.value))}
              className="w-full accent-[#9E472A]"
            />
            <div className="grid grid-cols-6 gap-1">
              <button
                type="button"
                onClick={() => setRotDeg(rotDeg - 45)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title="-45°"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
              {[0, 90, 180, 270].map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setRotDeg(deg)}
                  className={`border py-1 font-mono text-[10px] transition ${
                    rotDeg === deg
                      ? "border-[#191714] bg-[#191714] text-[#FAF8F4]"
                      : "border-[#DDD6CA] bg-white text-[#575148] hover:border-[#191714]"
                  }`}
                >
                  {deg}°
                </button>
              ))}
              <button
                type="button"
                onClick={() => setRotDeg(rotDeg + 45)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title="+45°"
              >
                <RotateCw className="h-3 w-3" />
              </button>
            </div>
          </section>

          {/* Scale */}
          <section className="space-y-2 border-t border-[#E5DED2] pt-3">
            <div className="flex items-center justify-between">
              <span className={labelClass}>{t.editor.scaleLabel}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-medium text-[#191714] tabular-nums">
                  {scale.toFixed(2)}×
                </span>
                {scale !== 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                        scale: 1,
                      })
                    }
                    className="font-mono text-[10px] text-[#9E472A] hover:underline"
                  >
                    1.0×
                  </button>
                )}
              </div>
            </div>
            <input
              type="range"
              min={0.5}
              max={1.8}
              step={0.05}
              value={scale}
              onChange={(e) =>
                onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                  scale: Number(e.target.value),
                })
              }
              className="w-full accent-[#234E3C]"
            />
          </section>

          {/* Color Swatches */}
          {meta.supportsColor && (
            <section className="space-y-2 border-t border-[#E5DED2] pt-3">
              <div className="flex items-center justify-between">
                <span className={labelClass}>{t.editor.colorLabel}</span>
                {selectedFurniture.color && (
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                        color: undefined,
                      })
                    }
                    className="font-mono text-[10px] text-[#625C53] hover:text-[#191714]"
                  >
                    Default
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {FURNITURE_COLOR_SWATCHES.map((hex) => {
                  const active =
                    (selectedFurniture.color ?? meta.defaultColor)?.toLowerCase() ===
                    hex.toLowerCase();
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() =>
                        onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                          color: hex,
                        })
                      }
                      className={`h-6 w-6 border transition ${
                        active
                          ? "scale-110 border-2 border-[#191714]"
                          : "border-black/20 hover:scale-105"
                      }`}
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  );
                })}
                <input
                  type="color"
                  value={selectedFurniture.color ?? meta.defaultColor ?? "#c49a76"}
                  onChange={(e) =>
                    onUpdateFurniture(selectedRoom.id, selectedFurnitureIndex, {
                      color: e.target.value,
                    })
                  }
                  className="h-6 w-8 cursor-pointer border border-[#CFC7B9] bg-white p-0.5"
                />
              </div>
            </section>
          )}

          {/* Reassign Room */}
          <section className="space-y-1.5 border-t border-[#E5DED2] pt-3">
            <label className={labelClass}>{t.editor.assignedRoomLabel}</label>
            <select
              value={selectedRoom.id}
              onChange={(e) =>
                onMoveFurnitureToRoom(
                  selectedRoom.id,
                  selectedFurnitureIndex,
                  e.target.value
                )
              }
              className={inputClass}
            >
              {rooms
                .filter((r) => !r.isVoid)
                .map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.code} — {r.name} (Lt.{r.floor + 1})
                  </option>
                ))}
            </select>
          </section>

          {/* Other items in same room */}
          <section className="space-y-1.5 border-t border-[#E5DED2] pt-3">
            <span className={labelClass}>
              {t.editor.roomItemsHeading(selectedRoom.furniture.length)}
            </span>
            <div className="max-h-36 space-y-1 overflow-y-auto">
              {selectedRoom.furniture.map((f, idx) => {
                const fMeta = getFurnitureMeta(f.kind);
                const fThumb = getFurniturePreviewUrl(f.kind);
                const active = idx === selectedFurnitureIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onSelectFurniture(selectedRoom.id, idx)}
                    className={`flex w-full items-center justify-between gap-2 border px-2 py-1 text-left text-[11px] transition ${
                      active
                        ? "border-[#9E472A] bg-[#FBF4F1] font-semibold text-[#191714]"
                        : "border-[#EAE3D7] bg-white text-[#575148] hover:border-[#191714]"
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span className="h-5 w-7 shrink-0 overflow-hidden border border-[#E5DED2] bg-[#F3EFE7]">
                        {fThumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={fThumb}
                            alt={fMeta.name[locale]}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </span>
                      <span className="truncate">{fMeta.name[locale]}</span>
                    </span>
                    <span className="font-mono text-[9px] text-[#7A7368]">
                      #{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ROOM INSPECTOR MODE
  // =========================================================================
  const updateBounds = (patch: Partial<RoomSpec["bounds"]>) => {
    onUpdateRoom(selectedRoom.id, (room) => {
      const nextBounds = {
        ...room.bounds,
        ...patch,
      };
      nextBounds.width = Math.max(1.2, Math.min(20, Number(nextBounds.width) || 2));
      nextBounds.depth = Math.max(1.2, Math.min(20, Number(nextBounds.depth) || 2));
      const dx = nextBounds.x - room.bounds.x;
      const dz = nextBounds.z - room.bounds.z;
      return {
        ...room,
        bounds: nextBounds,
        areaSqm: Math.max(1, Math.round(nextBounds.width * nextBounds.depth)),
        walkPoint: {
          x: Number((room.walkPoint.x + dx).toFixed(2)),
          z: Number((room.walkPoint.z + dz).toFixed(2)),
          lookAtX: Number((room.walkPoint.lookAtX + dx).toFixed(2)),
          lookAtZ: Number((room.walkPoint.lookAtZ + dz).toFixed(2)),
        },
      };
    });
  };

  const getWallMode = (side: WallSide): "wall" | "open" | "railing" => {
    const isOpen = selectedRoom.openSides?.includes(side);
    const hasRail = selectedRoom.railingSides?.includes(side);
    if (!isOpen) return "wall";
    return hasRail ? "railing" : "open";
  };

  const setWallMode = (side: WallSide, mode: "wall" | "open" | "railing") => {
    onUpdateRoom(selectedRoom.id, (room) => {
      const openSet = new Set<WallSide>(room.openSides ?? []);
      const railSet = new Set<WallSide>(room.railingSides ?? []);
      if (mode === "wall") {
        openSet.delete(side);
        railSet.delete(side);
      } else if (mode === "open") {
        openSet.add(side);
        railSet.delete(side);
      } else {
        openSet.add(side);
        railSet.add(side);
      }
      return {
        ...room,
        openSides: Array.from(openSet),
        railingSides: Array.from(railSet),
      };
    });
  };

  const addOpening = (preset: "door" | "window") => {
    const newOpening: WallOpening =
      preset === "door"
        ? {
            side: "south",
            type: "door",
            offset: 0,
            width: 0.9,
            height: 2.1,
            doorColor: "#6d462b",
          }
        : {
            side: "north",
            type: "window",
            offset: 0,
            width: 1.2,
            height: 1.25,
            sillHeight: 0.9,
          };
    onUpdateRoom(selectedRoom.id, (room) => ({
      ...room,
      openSides: (room.openSides ?? []).filter((s) => s !== newOpening.side),
      openings: [...room.openings, newOpening],
    }));
  };

  return (
    <div className="flex h-full flex-col">
      {/* Room Header */}
      <div className="border-b border-[#E5DED2] bg-[#EFEAE0]/60 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#9E472A] uppercase">
              {selectedRoom.code} · {t.explorer.floorLabel(selectedRoom.floor + 1)}
            </span>
            <h3 className="truncate font-serif text-xl text-[#191714]">
              {selectedRoom.name}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onFocusRoom(selectedRoom)}
              title={t.editor.focusRoom}
              className="border border-[#CFC7B9] bg-white p-1.5 text-[#191714] hover:border-[#191714]"
            >
              <Crosshair className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDuplicateRoom(selectedRoom.id)}
              title={t.editor.duplicateBtn}
              className="border border-[#CFC7B9] bg-white p-1.5 text-[#191714] hover:border-[#191714]"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDeleteRoom(selectedRoom.id)}
              disabled={rooms.filter((r) => !r.isVoid).length <= 1}
              title={t.editor.deleteBtn}
              className="border border-[#E3C7C3] bg-[#F9EFED] p-1.5 text-[#8E2F26] hover:border-[#8E2F26] disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-3">
        {/* Identity */}
        <section className="space-y-2">
          <div className="grid grid-cols-[84px_1fr] gap-2">
            <div>
              <label className={labelClass}>{t.editor.roomCodeLabel}</label>
              <input
                type="text"
                value={selectedRoom.code}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    code: e.target.value,
                  }))
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>{t.admin.roomDisplayName}</label>
              <input
                type="text"
                value={selectedRoom.name}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    name: e.target.value,
                  }))
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass}>{t.editor.categoryLabel}</label>
              <select
                value={selectedRoom.category}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    category: e.target.value as RoomCategory,
                  }))
                }
                className={inputClass}
              >
                {ROOM_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>{t.editor.floorLabel}</label>
              <select
                value={selectedRoom.floor}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    floor: Number(e.target.value),
                  }))
                }
                className={inputClass}
              >
                {Array.from({ length: floorCount }, (_, idx) => (
                  <option key={idx} value={idx}>
                    {t.explorer.floorLabel(idx + 1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#4C473F]">
            <input
              type="checkbox"
              checked={selectedRoom.rentable}
              onChange={(e) =>
                onUpdateRoom(selectedRoom.id, (r) => ({
                  ...r,
                  rentable: e.target.checked,
                }))
              }
              className="accent-[#234E3C]"
            />
            {t.editor.rentableRoomLabel}
          </label>
        </section>

        {/* Bounds & Size */}
        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <div className="flex items-center justify-between">
            <span className={labelClass}>{t.editor.dimensionsSection}</span>
            <span className="font-mono text-[10px] text-[#7A7368]">
              {selectedRoom.areaSqm} m²
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">
                {t.editor.widthLabel}
              </label>
              <input
                type="number"
                step={0.2}
                min={1.2}
                max={20}
                value={selectedRoom.bounds.width}
                onChange={(e) => updateBounds({ width: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">
                {t.editor.depthLabel}
              </label>
              <input
                type="number"
                step={0.2}
                min={1.2}
                max={20}
                value={selectedRoom.bounds.depth}
                onChange={(e) => updateBounds({ depth: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">
                Pos X (m)
              </label>
              <input
                type="number"
                step={0.2}
                value={selectedRoom.bounds.x}
                onChange={(e) => updateBounds({ x: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">
                Pos Z (m)
              </label>
              <input
                type="number"
                step={0.2}
                value={selectedRoom.bounds.z}
                onChange={(e) => updateBounds({ z: Number(e.target.value) })}
                className={inputClass}
              />
            </div>
          </div>
        </section>

        {/* Floor Material & Wall Color */}
        <section className="space-y-2.5 border-t border-[#E5DED2] pt-3">
          <span className={labelClass}>{t.editor.floorMaterialLabel}</span>
          <div className="grid grid-cols-3 gap-1">
            {FLOOR_MATERIAL_OPTIONS.map((opt) => {
              const active = selectedRoom.floorMaterial === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    onUpdateRoom(selectedRoom.id, (r) => ({
                      ...r,
                      floorMaterial: opt.value as FloorMaterial,
                    }))
                  }
                  className={`flex items-center gap-1.5 border px-1.5 py-1 text-left text-[10px] transition ${
                    active
                      ? "border-[#191714] bg-[#191714] text-[#FAF8F4]"
                      : "border-[#DDD6CA] bg-white text-[#4C473F] hover:border-[#191714]"
                  }`}
                >
                  <span
                    className="h-3 w-3 shrink-0 border border-black/20"
                    style={{ backgroundColor: opt.swatch }}
                  />
                  <span className="truncate">{opt.label[locale]}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-1">
            <span className={labelClass}>{t.editor.wallColorLabel}</span>
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              {WALL_COLOR_SWATCHES.map((hex) => {
                const active =
                  (selectedRoom.wallColor ?? "#f0f2ef").toLowerCase() ===
                  hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() =>
                      onUpdateRoom(selectedRoom.id, (r) => ({
                        ...r,
                        wallColor: hex,
                      }))
                    }
                    className={`h-5 w-5 border transition ${
                      active
                        ? "scale-110 border-2 border-[#191714]"
                        : "border-black/20 hover:scale-105"
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                );
              })}
              <input
                type="color"
                value={selectedRoom.wallColor ?? "#f0f2ef"}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    wallColor: e.target.value,
                  }))
                }
                className="h-5 w-7 cursor-pointer border border-[#CFC7B9] bg-white p-0.5"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-1.5 text-xs text-[#4C473F]">
              <input
                type="checkbox"
                checked={Boolean(selectedRoom.openCeiling)}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    openCeiling: e.target.checked,
                  }))
                }
                className="accent-[#234E3C]"
              />
              {t.editor.openCeilingLabel}
            </label>
            <label className="flex items-center gap-1.5 text-xs text-[#4C473F]">
              <input
                type="checkbox"
                checked={Boolean(selectedRoom.hasSkylight)}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    hasSkylight: e.target.checked,
                  }))
                }
                className="accent-[#234E3C]"
              />
              Skylight
            </label>
          </div>
        </section>

        {/* Walls & Railings */}
        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <span className={labelClass}>{t.editor.wallsSection}</span>
          <div className="grid grid-cols-2 gap-1.5">
            {WALL_SIDES.map(({ side, short }) => {
              const mode = getWallMode(side);
              return (
                <div
                  key={side}
                  className="flex items-center justify-between border border-[#DDD6CA] bg-white px-2 py-1"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#191714]">
                    {short}
                  </span>
                  <div className="flex gap-0.5">
                    {(["wall", "open", "railing"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setWallMode(side, m)}
                        className={`px-1.5 py-0.5 font-mono text-[9px] transition ${
                          mode === m
                            ? "bg-[#191714] text-[#FAF8F4]"
                            : "text-[#625C53] hover:bg-[#F4F1EA]"
                        }`}
                      >
                        {m === "wall"
                          ? t.editor.wallSolid
                          : m === "open"
                            ? t.editor.wallOpen
                            : t.editor.wallRail}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {(selectedRoom.railingSides?.length ?? 0) > 0 && (
            <div>
              <label className={labelClass}>{t.editor.railingStyleLabel}</label>
              <select
                value={selectedRoom.railingStyle ?? "glass"}
                onChange={(e) =>
                  onUpdateRoom(selectedRoom.id, (r) => ({
                    ...r,
                    railingStyle: e.target.value as RoomSpec["railingStyle"],
                  }))
                }
                className={inputClass}
              >
                <option value="glass">{t.editor.railGlass}</option>
                <option value="white_bars">{t.editor.railWhiteBars}</option>
                <option value="horizontal_bars">{t.editor.railHorizontal}</option>
              </select>
            </div>
          )}
        </section>

        {/* Doors & Windows */}
        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <div className="flex items-center justify-between">
            <span className={labelClass}>
              {t.editor.openingsSection} ({selectedRoom.openings.length})
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => addOpening("door")}
                className="inline-flex items-center gap-0.5 border border-[#CFC7B9] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#191714] hover:border-[#234E3C] hover:text-[#234E3C]"
              >
                <Plus className="h-2.5 w-2.5" />
                {t.editor.doorShort}
              </button>
              <button
                type="button"
                onClick={() => addOpening("window")}
                className="inline-flex items-center gap-0.5 border border-[#CFC7B9] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#191714] hover:border-[#234E3C] hover:text-[#234E3C]"
              >
                <Plus className="h-2.5 w-2.5" />
                {t.editor.windowShort}
              </button>
            </div>
          </div>

          {selectedRoom.openings.length === 0 ? (
            <p className="text-[11px] text-[#7A7368]">{t.editor.noOpenings}</p>
          ) : (
            <div className="space-y-2">
              {selectedRoom.openings.map((op, idx) => (
                <div
                  key={idx}
                  className="space-y-1.5 border border-[#DDD6CA] bg-white p-2"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <DoorOpen className="h-3 w-3 text-[#9E472A]" />
                      <select
                        value={op.type}
                        onChange={(e) =>
                          onUpdateRoom(selectedRoom.id, (r) => ({
                            ...r,
                            openings: r.openings.map((o, i) =>
                              i === idx
                                ? { ...o, type: e.target.value as WallOpening["type"] }
                                : o
                            ),
                          }))
                        }
                        className="border border-[#E5DED2] bg-[#FAF8F4] px-1 py-0.5 text-[11px] text-[#191714]"
                      >
                        {OPENING_TYPES.map((ot) => (
                          <option key={ot.value} value={ot.value}>
                            {ot.label[locale]}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateRoom(selectedRoom.id, (r) => ({
                          ...r,
                          openings: r.openings.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-[#8E2F26] hover:opacity-75"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    <div>
                      <label className="font-mono text-[9px] text-[#7A7368]">
                        {t.editor.sideLabel}
                      </label>
                      <select
                        value={op.side}
                        onChange={(e) =>
                          onUpdateRoom(selectedRoom.id, (r) => ({
                            ...r,
                            openings: r.openings.map((o, i) =>
                              i === idx
                                ? { ...o, side: e.target.value as WallSide }
                                : o
                            ),
                          }))
                        }
                        className="mt-0.5 w-full border border-[#DDD6CA] bg-white px-1 py-0.5 font-mono text-[10px]"
                      >
                        <option value="north">N</option>
                        <option value="south">S</option>
                        <option value="east">E</option>
                        <option value="west">W</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-mono text-[9px] text-[#7A7368]">
                        Offset
                      </label>
                      <input
                        type="number"
                        step={0.1}
                        value={op.offset}
                        onChange={(e) =>
                          onUpdateRoom(selectedRoom.id, (r) => ({
                            ...r,
                            openings: r.openings.map((o, i) =>
                              i === idx
                                ? { ...o, offset: Number(e.target.value) || 0 }
                                : o
                            ),
                          }))
                        }
                        className="mt-0.5 w-full border border-[#DDD6CA] bg-white px-1 py-0.5 font-mono text-[10px]"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[9px] text-[#7A7368]">
                        {t.editor.widthShort}
                      </label>
                      <input
                        type="number"
                        step={0.1}
                        min={0.4}
                        value={op.width}
                        onChange={(e) =>
                          onUpdateRoom(selectedRoom.id, (r) => ({
                            ...r,
                            openings: r.openings.map((o, i) =>
                              i === idx
                                ? {
                                    ...o,
                                    width: Math.max(0.4, Number(e.target.value) || 0.9),
                                  }
                                : o
                            ),
                          }))
                        }
                        className="mt-0.5 w-full border border-[#DDD6CA] bg-white px-1 py-0.5 font-mono text-[10px]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Placed Furniture List in this Room */}
        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <span className={labelClass}>
            {t.editor.roomItemsHeading(selectedRoom.furniture.length)}
          </span>
          {selectedRoom.furniture.length === 0 ? (
            <p className="text-[11px] text-[#7A7368]">
              {t.editor.noFurnitureInRoom}
            </p>
          ) : (
            <div className="space-y-1">
              {selectedRoom.furniture.map((item, idx) => {
                const meta = getFurnitureMeta(item.kind);
                const thumb = getFurniturePreviewUrl(item.kind);
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 border border-[#DDD6CA] bg-white px-2 py-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectFurniture(selectedRoom.id, idx)}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    >
                      <div className="h-7 w-9 shrink-0 overflow-hidden border border-[#E5DED2] bg-[#F3EFE7]">
                        {thumb ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={thumb}
                            alt={meta.name[locale]}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center">
                            <Box className="h-3 w-3 text-[#A69C8E]" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-[#191714] hover:text-[#9E472A]">
                          {meta.name[locale]}
                        </p>
                        <p className="font-mono text-[9px] text-[#7A7368] tabular-nums">
                          x:{item.x.toFixed(2)} z:{item.z.toFixed(2)}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteFurniture(selectedRoom.id, idx)}
                      className="text-[#8E2F26] hover:opacity-75"
                      title={t.editor.deleteBtn}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

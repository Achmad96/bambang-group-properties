"use client";

import React from "react";
import { Copy, Crosshair, DoorOpen, Plus, Trash2 } from "lucide-react";
import type {
  FloorMaterial,
  RoomCategory,
  RoomSpec,
  WallOpening,
  WallSide,
} from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import {
  ColorSwatchPicker,
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
  FurnitureThumbnail,
} from "@/components/ui/FormControls";
import {
  FLOOR_MATERIAL_OPTIONS,
  getFurnitureMeta,
  WALL_COLOR_SWATCHES,
} from "@/lib/furniture-catalog";
import { clamp, roundTo } from "@/lib/math";
import { OPENING_TYPES, ROOM_CATEGORIES, WALL_SIDES } from "./editor-options";

interface RoomInspectorProps {
  canDeleteRoom: boolean;
  floorCount: number;
  room: RoomSpec;
  onSelectFurniture: (roomId: string, index: number) => void;
  onDeleteFurniture: (roomId: string, index: number) => void;
  onUpdateRoom: (roomId: string, updater: (room: RoomSpec) => RoomSpec) => void;
  onFocusRoom: (room: RoomSpec) => void;
  onDuplicateRoom: (roomId: string) => void;
  onDeleteRoom: (roomId: string) => void;
}

export function RoomInspector({
  canDeleteRoom,
  floorCount,
  room,
  onSelectFurniture,
  onDeleteFurniture,
  onUpdateRoom,
  onFocusRoom,
  onDuplicateRoom,
  onDeleteRoom,
}: RoomInspectorProps) {
  const { locale, t } = useLocale();

  const patchRoom = (updater: (r: RoomSpec) => RoomSpec) => onUpdateRoom(room.id, updater);

  const updateBounds = (patch: Partial<RoomSpec["bounds"]>) => {
    patchRoom((current) => {
      const nextBounds = {
        ...current.bounds,
        ...patch,
      };
      nextBounds.width = clamp(Number(nextBounds.width) || 2, 1.2, 20);
      nextBounds.depth = clamp(Number(nextBounds.depth) || 2, 1.2, 20);
      const dx = nextBounds.x - current.bounds.x;
      const dz = nextBounds.z - current.bounds.z;
      return {
        ...current,
        bounds: nextBounds,
        areaSqm: Math.max(1, Math.round(nextBounds.width * nextBounds.depth)),
        walkPoint: {
          x: roundTo(current.walkPoint.x + dx),
          z: roundTo(current.walkPoint.z + dz),
          lookAtX: roundTo(current.walkPoint.lookAtX + dx),
          lookAtZ: roundTo(current.walkPoint.lookAtZ + dz),
        },
      };
    });
  };

  const getWallMode = (side: WallSide): "wall" | "open" | "railing" => {
    if (!room.openSides?.includes(side)) return "wall";
    return room.railingSides?.includes(side) ? "railing" : "open";
  };

  const setWallMode = (side: WallSide, mode: "wall" | "open" | "railing") => {
    patchRoom((current) => {
      const openSet = new Set<WallSide>(current.openSides ?? []);
      const railSet = new Set<WallSide>(current.railingSides ?? []);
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
        ...current,
        openSides: Array.from(openSet),
        railingSides: Array.from(railSet),
      };
    });
  };

  const addOpening = (preset: "door" | "window") => {
    const opening: WallOpening =
      preset === "door"
        ? { side: "south", type: "door", offset: 0, width: 0.9, height: 2.1, doorColor: "#6d462b" }
        : { side: "north", type: "window", offset: 0, width: 1.2, height: 1.25, sillHeight: 0.9 };
    patchRoom((current) => ({
      ...current,
      openSides: (current.openSides ?? []).filter((s) => s !== opening.side),
      openings: [...current.openings, opening],
    }));
  };

  const patchOpening = (idx: number, patch: Partial<WallOpening>) => {
    patchRoom((current) => ({
      ...current,
      openings: current.openings.map((o, i) => (i === idx ? { ...o, ...patch } : o)),
    }));
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#E5DED2] bg-[#EFEAE0]/60 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#9E472A] uppercase">
              {room.code} · {t.explorer.floorLabel(room.floor + 1)}
            </span>
            <h3 className="truncate font-serif text-xl text-[#191714]">{room.name}</h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onFocusRoom(room)}
              title={t.editor.focusRoom}
              className="border border-[#CFC7B9] bg-white p-1.5 text-[#191714] hover:border-[#191714]"
            >
              <Crosshair className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDuplicateRoom(room.id)}
              title={t.editor.duplicateBtn}
              className="border border-[#CFC7B9] bg-white p-1.5 text-[#191714] hover:border-[#191714]"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDeleteRoom(room.id)}
              disabled={!canDeleteRoom}
              title={t.editor.deleteBtn}
              className="border border-[#E3C7C3] bg-[#F9EFED] p-1.5 text-[#8E2F26] hover:border-[#8E2F26] disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-3">
        <section className="space-y-2">
          <div className="grid grid-cols-[84px_1fr] gap-2">
            <div>
              <label className={EDITOR_LABEL_CLASS}>{t.editor.roomCodeLabel}</label>
              <input
                type="text"
                value={room.code}
                onChange={(e) => patchRoom((r) => ({ ...r, code: e.target.value }))}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>{t.admin.roomDisplayName}</label>
              <input
                type="text"
                value={room.name}
                onChange={(e) => patchRoom((r) => ({ ...r, name: e.target.value }))}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={EDITOR_LABEL_CLASS}>{t.editor.categoryLabel}</label>
              <select
                value={room.category}
                onChange={(e) =>
                  patchRoom((r) => ({ ...r, category: e.target.value as RoomCategory }))
                }
                className={EDITOR_INPUT_CLASS}
              >
                {ROOM_CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label[locale]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={EDITOR_LABEL_CLASS}>{t.editor.floorLabel}</label>
              <select
                value={room.floor}
                onChange={(e) => patchRoom((r) => ({ ...r, floor: Number(e.target.value) }))}
                className={EDITOR_INPUT_CLASS}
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
              checked={room.rentable}
              onChange={(e) => patchRoom((r) => ({ ...r, rentable: e.target.checked }))}
              className="accent-[#234E3C]"
            />
            {t.editor.rentableRoomLabel}
          </label>
        </section>

        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <div className="flex items-center justify-between">
            <span className={EDITOR_LABEL_CLASS}>{t.editor.dimensionsSection}</span>
            <span className="font-mono text-[10px] text-[#7A7368]">{room.areaSqm} m²</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">{t.editor.widthLabel}</label>
              <input
                type="number"
                step={0.2}
                min={1.2}
                max={20}
                value={room.bounds.width}
                onChange={(e) => updateBounds({ width: Number(e.target.value) })}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">{t.editor.depthLabel}</label>
              <input
                type="number"
                step={0.2}
                min={1.2}
                max={20}
                value={room.bounds.depth}
                onChange={(e) => updateBounds({ depth: Number(e.target.value) })}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">Pos X (m)</label>
              <input
                type="number"
                step={0.2}
                value={room.bounds.x}
                onChange={(e) => updateBounds({ x: Number(e.target.value) })}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">Pos Z (m)</label>
              <input
                type="number"
                step={0.2}
                value={room.bounds.z}
                onChange={(e) => updateBounds({ z: Number(e.target.value) })}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
          </div>
        </section>

        <section className="space-y-2.5 border-t border-[#E5DED2] pt-3">
          <span className={EDITOR_LABEL_CLASS}>{t.editor.floorMaterialLabel}</span>
          <div className="grid grid-cols-3 gap-1">
            {FLOOR_MATERIAL_OPTIONS.map((opt) => {
              const active = room.floorMaterial === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() =>
                    patchRoom((r) => ({ ...r, floorMaterial: opt.value as FloorMaterial }))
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
            <span className={EDITOR_LABEL_CLASS}>{t.editor.wallColorLabel}</span>
            <div className="mt-1.5">
              <ColorSwatchPicker
                swatches={WALL_COLOR_SWATCHES}
                value={room.wallColor}
                fallback="#f0f2ef"
                size="sm"
                onChange={(wallColor) => patchRoom((r) => ({ ...r, wallColor }))}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-1.5 text-xs text-[#4C473F]">
              <input
                type="checkbox"
                checked={Boolean(room.openCeiling)}
                onChange={(e) => patchRoom((r) => ({ ...r, openCeiling: e.target.checked }))}
                className="accent-[#234E3C]"
              />
              {t.editor.openCeilingLabel}
            </label>
            <label className="flex items-center gap-1.5 text-xs text-[#4C473F]">
              <input
                type="checkbox"
                checked={Boolean(room.hasSkylight)}
                onChange={(e) => patchRoom((r) => ({ ...r, hasSkylight: e.target.checked }))}
                className="accent-[#234E3C]"
              />
              Skylight
            </label>
          </div>
        </section>

        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <span className={EDITOR_LABEL_CLASS}>{t.editor.wallsSection}</span>
          <div className="grid grid-cols-2 gap-1.5">
            {WALL_SIDES.map(({ side, short }) => {
              const mode = getWallMode(side);
              return (
                <div
                  key={side}
                  className="flex items-center justify-between border border-[#DDD6CA] bg-white px-2 py-1"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#191714]">{short}</span>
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

          {(room.railingSides?.length ?? 0) > 0 && (
            <div>
              <label className={EDITOR_LABEL_CLASS}>{t.editor.railingStyleLabel}</label>
              <select
                value={room.railingStyle ?? "glass"}
                onChange={(e) =>
                  patchRoom((r) => ({
                    ...r,
                    railingStyle: e.target.value as RoomSpec["railingStyle"],
                  }))
                }
                className={EDITOR_INPUT_CLASS}
              >
                <option value="glass">{t.editor.railGlass}</option>
                <option value="white_bars">{t.editor.railWhiteBars}</option>
                <option value="horizontal_bars">{t.editor.railHorizontal}</option>
              </select>
            </div>
          )}
        </section>

        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <div className="flex items-center justify-between">
            <span className={EDITOR_LABEL_CLASS}>
              {t.editor.openingsSection} ({room.openings.length})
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

          {room.openings.length === 0 ? (
            <p className="text-[11px] text-[#7A7368]">{t.editor.noOpenings}</p>
          ) : (
            <div className="space-y-2">
              {room.openings.map((op, idx) => (
                <div key={idx} className="space-y-1.5 border border-[#DDD6CA] bg-white p-2">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <DoorOpen className="h-3 w-3 text-[#9E472A]" />
                      <select
                        value={op.type}
                        onChange={(e) =>
                          patchOpening(idx, { type: e.target.value as WallOpening["type"] })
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
                        patchRoom((r) => ({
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
                        onChange={(e) => patchOpening(idx, { side: e.target.value as WallSide })}
                        className="mt-0.5 w-full border border-[#DDD6CA] bg-white px-1 py-0.5 font-mono text-[10px]"
                      >
                        {WALL_SIDES.map(({ side, short }) => (
                          <option key={side} value={side}>
                            {short}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="font-mono text-[9px] text-[#7A7368]">Offset</label>
                      <input
                        type="number"
                        step={0.1}
                        value={op.offset}
                        onChange={(e) => patchOpening(idx, { offset: Number(e.target.value) || 0 })}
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
                          patchOpening(idx, {
                            width: Math.max(0.4, Number(e.target.value) || 0.9),
                          })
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

        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <span className={EDITOR_LABEL_CLASS}>
            {t.editor.roomItemsHeading(room.furniture.length)}
          </span>
          {room.furniture.length === 0 ? (
            <p className="text-[11px] text-[#7A7368]">{t.editor.noFurnitureInRoom}</p>
          ) : (
            <div className="space-y-1">
              {room.furniture.map((item, idx) => {
                const meta = getFurnitureMeta(item.kind);
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 border border-[#DDD6CA] bg-white px-2 py-1.5"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectFurniture(room.id, idx)}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left"
                    >
                      <FurnitureThumbnail
                        kind={item.kind}
                        alt={meta.name[locale]}
                        className="h-7 w-9 border border-[#E5DED2]"
                        iconClassName="h-3 w-3 text-[#A69C8E]"
                      />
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
                      onClick={() => onDeleteFurniture(room.id, idx)}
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

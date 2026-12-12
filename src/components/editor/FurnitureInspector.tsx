"use client";

import React from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  Copy,
  RotateCcw,
  RotateCw,
  Trash2,
} from "lucide-react";
import type { FurnitureItem, RoomSpec } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import {
  ColorSwatchPicker,
  EDITOR_INPUT_CLASS,
  EDITOR_LABEL_CLASS,
  FurnitureThumbnail,
} from "@/components/ui/FormControls";
import { FURNITURE_COLOR_SWATCHES, getFurnitureMeta } from "@/lib/furniture-catalog";
import { clampToRoom, degToRad, radToDeg } from "@/lib/math";

interface FurnitureInspectorProps {
  rooms: RoomSpec[];
  room: RoomSpec;
  furniture: FurnitureItem;
  furnitureIndex: number;
  snapGrid: number;
  onSelectFurniture: (roomId: string, index: number) => void;
  onBackToRoom: () => void;
  onUpdateFurniture: (roomId: string, index: number, patch: Partial<FurnitureItem>) => void;
  onMoveFurnitureToRoom: (fromRoomId: string, index: number, targetRoomId: string) => void;
  onDuplicateFurniture: (roomId: string, index: number) => void;
  onDeleteFurniture: (roomId: string, index: number) => void;
}

export function FurnitureInspector({
  rooms,
  room,
  furniture,
  furnitureIndex,
  snapGrid,
  onSelectFurniture,
  onBackToRoom,
  onUpdateFurniture,
  onMoveFurnitureToRoom,
  onDuplicateFurniture,
  onDeleteFurniture,
}: FurnitureInspectorProps) {
  const { locale, t } = useLocale();
  const meta = getFurnitureMeta(furniture.kind);
  const rotDeg = radToDeg(furniture.rotationY ?? 0);
  const scale = furniture.scale ?? 1;
  const nudgeStep = snapGrid > 0 ? snapGrid : 0.1;

  const update = (patch: Partial<FurnitureItem>) =>
    onUpdateFurniture(room.id, furnitureIndex, patch);

  const setRotDeg = (deg: number) => update({ rotationY: degToRad(deg) });

  const nudge = (dx: number, dz: number) => {
    const pos = clampToRoom(furniture.x + dx, furniture.z + dz, room.bounds.width, room.bounds.depth);
    update(pos);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#E5DED2] bg-[#EFEAE0]/60 p-3">
        <button
          type="button"
          onClick={onBackToRoom}
          className="inline-flex items-center gap-1 font-mono text-[10px] text-[#625C53] hover:text-[#191714]"
        >
          <ChevronLeft className="h-3 w-3" />
          {t.editor.backToRoom(room.code)}
        </button>

        <div className="mt-1.5 flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <FurnitureThumbnail
              kind={furniture.kind}
              alt={meta.name[locale]}
              className="h-11 w-14 border border-[#CFC7B9]"
            />
            <div className="min-w-0">
              <h3 className="truncate font-serif text-xl leading-tight text-[#191714]">
                {meta.name[locale]}
              </h3>
              <p className="mt-0.5 font-mono text-[10px] text-[#7A7368]">
                {meta.footprint.width.toFixed(1)}×{meta.footprint.depth.toFixed(1)}m · {room.code}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onDuplicateFurniture(room.id, furnitureIndex)}
              title={t.editor.duplicateBtn}
              className="border border-[#CFC7B9] bg-white p-1.5 text-[#191714] hover:border-[#191714]"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onDeleteFurniture(room.id, furnitureIndex)}
              title={t.editor.deleteBtn}
              className="border border-[#E3C7C3] bg-[#F9EFED] p-1.5 text-[#8E2F26] hover:border-[#8E2F26]"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-3">
        <section className="space-y-2">
          <div className="flex items-center justify-between">
            <span className={EDITOR_LABEL_CLASS}>{t.editor.positionLabel}</span>
            <button
              type="button"
              onClick={() => update({ x: 0, z: 0 })}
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
                value={furniture.x}
                onChange={(e) => update({ x: Number(e.target.value) || 0 })}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
            <div>
              <label className="font-mono text-[10px] text-[#7A7368]">Z (m)</label>
              <input
                type="number"
                step={nudgeStep}
                value={furniture.z}
                onChange={(e) => update({ z: Number(e.target.value) || 0 })}
                className={EDITOR_INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1 pt-0.5">
            {(
              [
                { dx: -nudgeStep, dz: 0, title: "-X", icon: ArrowLeft },
                { dx: 0, dz: -nudgeStep, title: "-Z", icon: ArrowUp },
                { dx: 0, dz: nudgeStep, title: "+Z", icon: ArrowDown },
                { dx: nudgeStep, dz: 0, title: "+X", icon: ArrowRight },
              ] as const
            ).map(({ dx, dz, title, icon: Icon }) => (
              <button
                key={title}
                type="button"
                onClick={() => nudge(dx, dz)}
                className="flex items-center justify-center border border-[#DDD6CA] bg-white py-1 text-[#191714] hover:border-[#191714]"
                title={title}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <div className="flex items-center justify-between">
            <span className={EDITOR_LABEL_CLASS}>{t.editor.rotationLabel}</span>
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

        <section className="space-y-2 border-t border-[#E5DED2] pt-3">
          <div className="flex items-center justify-between">
            <span className={EDITOR_LABEL_CLASS}>{t.editor.scaleLabel}</span>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-medium text-[#191714] tabular-nums">
                {scale.toFixed(2)}×
              </span>
              {scale !== 1 && (
                <button
                  type="button"
                  onClick={() => update({ scale: 1 })}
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
            onChange={(e) => update({ scale: Number(e.target.value) })}
            className="w-full accent-[#234E3C]"
          />
        </section>

        {meta.supportsColor && (
          <section className="space-y-2 border-t border-[#E5DED2] pt-3">
            <div className="flex items-center justify-between">
              <span className={EDITOR_LABEL_CLASS}>{t.editor.colorLabel}</span>
              {furniture.color && (
                <button
                  type="button"
                  onClick={() => update({ color: undefined })}
                  className="font-mono text-[10px] text-[#625C53] hover:text-[#191714]"
                >
                  Default
                </button>
              )}
            </div>
            <ColorSwatchPicker
              swatches={FURNITURE_COLOR_SWATCHES}
              value={furniture.color}
              fallback={meta.defaultColor ?? "#c49a76"}
              onChange={(color) => update({ color })}
            />
          </section>
        )}

        <section className="space-y-1.5 border-t border-[#E5DED2] pt-3">
          <label className={EDITOR_LABEL_CLASS}>{t.editor.assignedRoomLabel}</label>
          <select
            value={room.id}
            onChange={(e) => onMoveFurnitureToRoom(room.id, furnitureIndex, e.target.value)}
            className={EDITOR_INPUT_CLASS}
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

        <section className="space-y-1.5 border-t border-[#E5DED2] pt-3">
          <span className={EDITOR_LABEL_CLASS}>
            {t.editor.roomItemsHeading(room.furniture.length)}
          </span>
          <div className="max-h-36 space-y-1 overflow-y-auto">
            {room.furniture.map((f, idx) => {
              const fMeta = getFurnitureMeta(f.kind);
              const active = idx === furnitureIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectFurniture(room.id, idx)}
                  className={`flex w-full items-center justify-between gap-2 border px-2 py-1 text-left text-[11px] transition ${
                    active
                      ? "border-[#9E472A] bg-[#FBF4F1] font-semibold text-[#191714]"
                      : "border-[#EAE3D7] bg-white text-[#575148] hover:border-[#191714]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <FurnitureThumbnail
                      kind={f.kind}
                      alt={fMeta.name[locale]}
                      className="h-5 w-7 border border-[#E5DED2]"
                      iconClassName="h-2.5 w-2.5 text-[#A69C8E]"
                    />
                    <span className="truncate">{fMeta.name[locale]}</span>
                  </span>
                  <span className="font-mono text-[9px] text-[#7A7368]">#{idx + 1}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

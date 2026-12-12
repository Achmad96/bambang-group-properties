"use client";

import React, { useState } from "react";
import { Maximize2, Plus, RotateCcw, Trash2 } from "lucide-react";
import type { BuildingSpec, StaircaseSpec, WallSide } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { EDITOR_INPUT_CLASS, EDITOR_LABEL_CLASS } from "@/components/ui/FormControls";
import { clamp } from "@/lib/math";
import { ROOF_STYLE_OPTIONS, STAIR_STYLE_OPTIONS, WALL_SIDES } from "./editor-options";

interface BuildingSettingsPanelProps {
  building: BuildingSpec;
  resetting: boolean;
  onUpdateBuilding: (updater: (prev: BuildingSpec) => BuildingSpec) => void;
  onAutoFitRoof: () => void;
  onStartBlankCanvas: () => void;
  onResetToSeed: () => void;
}

export function BuildingSettingsPanel({
  building,
  resetting,
  onUpdateBuilding,
  onAutoFitRoof,
  onStartBlankCanvas,
  onResetToSeed,
}: BuildingSettingsPanelProps) {
  const { locale, t } = useLocale();
  const [confirmAction, setConfirmAction] = useState<"blank" | "reset" | null>(null);

  const hasCustomCompound = Boolean(
    building.exteriorElements.mezzanineCompound ||
      building.exteriorElements.kostAchmadRaihanCompound ||
      building.exteriorElements.kostAcCompound ||
      building.exteriorElements.kostNonAcCompound
  );

  const updateStair = (idx: number, patch: Partial<StaircaseSpec>) => {
    onUpdateBuilding((prev) => ({
      ...prev,
      stairs: prev.stairs.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    }));
  };

  const addStaircase = () => {
    const newStair: StaircaseSpec = {
      fromFloor: 0,
      toFloor: Math.min(1, Math.max(0, building.floorCount - 1)),
      x: 0,
      z: 0,
      width: 0.95,
      depth: 2.6,
      direction: "north",
      style: "wood",
      railingSide: "right",
    };
    onUpdateBuilding((prev) => ({
      ...prev,
      floorCount: Math.max(prev.floorCount, 2),
      stairs: [...prev.stairs, newStair],
    }));
  };

  return (
    <div className="flex h-full flex-col space-y-5 overflow-y-auto p-3">
      <section className="space-y-2.5">
        <h3 className="border-b border-[#E5DED2] pb-1 font-mono text-[10px] font-medium tracking-[0.12em] text-[#9E472A] uppercase">
          {t.editor.structureSection}
        </h3>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.floorCountLabel}</label>
            <select
              value={building.floorCount}
              onChange={(e) => {
                const nextCount = Number(e.target.value);
                onUpdateBuilding((prev) => ({
                  ...prev,
                  floorCount: nextCount,
                  rooms: prev.rooms.map((r) =>
                    r.floor >= nextCount ? { ...r, floor: nextCount - 1 } : r
                  ),
                }));
              }}
              className={EDITOR_INPUT_CLASS}
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {t.editor.floorsUnit}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.floorHeightLabel}</label>
            <input
              type="number"
              step={0.1}
              min={2.2}
              max={4.8}
              value={building.floorHeight}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  floorHeight: clamp(Number(e.target.value) || 2.9, 2.2, 4.8),
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.lotWidthLabel}</label>
            <input
              type="number"
              step={0.5}
              min={5}
              max={36}
              value={building.lotWidth}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  lotWidth: clamp(Number(e.target.value) || 10, 5, 36),
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.lotDepthLabel}</label>
            <input
              type="number"
              step={0.5}
              min={5}
              max={36}
              value={building.lotDepth}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  lotDepth: clamp(Number(e.target.value) || 14, 5, 36),
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.exteriorWallColor}</label>
            <div className="mt-1 flex items-center gap-1.5">
              <input
                type="color"
                value={building.exteriorWallColor}
                onChange={(e) =>
                  onUpdateBuilding((prev) => ({ ...prev, exteriorWallColor: e.target.value }))
                }
                className="h-7 w-9 cursor-pointer border border-[#CFC7B9] bg-white p-0.5"
              />
              <span className="font-mono text-[10px] text-[#575148]">
                {building.exteriorWallColor}
              </span>
            </div>
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.accentWoodColor}</label>
            <div className="mt-1 flex items-center gap-1.5">
              <input
                type="color"
                value={building.accentWoodColor}
                onChange={(e) =>
                  onUpdateBuilding((prev) => ({ ...prev, accentWoodColor: e.target.value }))
                }
                className="h-7 w-9 cursor-pointer border border-[#CFC7B9] bg-white p-0.5"
              />
              <span className="font-mono text-[10px] text-[#575148]">
                {building.accentWoodColor}
              </span>
            </div>
          </div>
        </div>

        {hasCustomCompound && (
          <div className="border border-[#E5DED2] bg-white p-2.5">
            <p className="text-[11px] leading-snug text-[#575148]">{t.editor.compoundNotice}</p>
            <button
              type="button"
              onClick={() =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  exteriorElements: {
                    trees: prev.exteriorElements.trees,
                    paths: prev.exteriorElements.paths,
                  },
                }))
              }
              className="mt-2 w-full border border-[#CFC7B9] bg-[#FAF8F4] px-2.5 py-1 font-mono text-[10px] text-[#191714] transition hover:border-[#191714]"
            >
              {t.editor.switchStandardLot}
            </button>
          </div>
        )}
      </section>

      <section className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-[#E5DED2] pb-1">
          <h3 className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#9E472A] uppercase">
            {t.editor.roofSection}
          </h3>
          <button
            type="button"
            onClick={onAutoFitRoof}
            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#234E3C] hover:underline"
          >
            <Maximize2 className="h-3 w-3" />
            {t.editor.autoFitRoof}
          </button>
        </div>

        <div className="grid grid-cols-[1fr_auto] gap-2">
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.roofStyleLabel}</label>
            <select
              value={building.roofStyle}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  roofStyle: e.target.value as BuildingSpec["roofStyle"],
                }))
              }
              className={EDITOR_INPUT_CLASS}
            >
              {ROOF_STYLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label[locale]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.colorLabel}</label>
            <input
              type="color"
              value={building.roofColor}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({ ...prev, roofColor: e.target.value }))
              }
              className="mt-1 h-7 w-10 cursor-pointer border border-[#CFC7B9] bg-white p-0.5"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={EDITOR_LABEL_CLASS}>X (m)</label>
            <input
              type="number"
              step={0.2}
              value={building.roofBounds.x}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  roofBounds: { ...prev.roofBounds, x: Number(e.target.value) || 0 },
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>Z (m)</label>
            <input
              type="number"
              step={0.2}
              value={building.roofBounds.z}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  roofBounds: { ...prev.roofBounds, z: Number(e.target.value) || 0 },
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.widthLabel}</label>
            <input
              type="number"
              step={0.2}
              min={2}
              value={building.roofBounds.width}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  roofBounds: { ...prev.roofBounds, width: Math.max(2, Number(e.target.value) || 4) },
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
          <div>
            <label className={EDITOR_LABEL_CLASS}>{t.editor.depthLabel}</label>
            <input
              type="number"
              step={0.2}
              min={2}
              value={building.roofBounds.depth}
              onChange={(e) =>
                onUpdateBuilding((prev) => ({
                  ...prev,
                  roofBounds: { ...prev.roofBounds, depth: Math.max(2, Number(e.target.value) || 4) },
                }))
              }
              className={EDITOR_INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      <section className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-[#E5DED2] pb-1">
          <h3 className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#9E472A] uppercase">
            {t.editor.stairsSection} ({building.stairs.length})
          </h3>
          <button
            type="button"
            onClick={addStaircase}
            className="inline-flex items-center gap-1 font-mono text-[10px] text-[#234E3C] hover:underline"
          >
            <Plus className="h-3 w-3" />
            {t.editor.addStairBtn}
          </button>
        </div>

        {building.stairs.length === 0 ? (
          <p className="text-[11px] text-[#7A7368]">{t.editor.noStairs}</p>
        ) : (
          <div className="space-y-2">
            {building.stairs.map((stair, idx) => (
              <div key={idx} className="space-y-2 border border-[#DDD6CA] bg-white p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-medium text-[#191714]">
                    #{idx + 1} · Lt.{stair.fromFloor + 1} → Lt.{stair.toFloor + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateBuilding((prev) => ({
                        ...prev,
                        stairs: prev.stairs.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-[#8E2F26] hover:opacity-75"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <div>
                    <label className={EDITOR_LABEL_CLASS}>X</label>
                    <input
                      type="number"
                      step={0.2}
                      value={stair.x}
                      onChange={(e) => updateStair(idx, { x: Number(e.target.value) || 0 })}
                      className={EDITOR_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={EDITOR_LABEL_CLASS}>Z</label>
                    <input
                      type="number"
                      step={0.2}
                      value={stair.z}
                      onChange={(e) => updateStair(idx, { z: Number(e.target.value) || 0 })}
                      className={EDITOR_INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={EDITOR_LABEL_CLASS}>{t.editor.directionLabel}</label>
                    <select
                      value={stair.direction}
                      onChange={(e) => updateStair(idx, { direction: e.target.value as WallSide })}
                      className={EDITOR_INPUT_CLASS}
                    >
                      {WALL_SIDES.map(({ side, short }) => (
                        <option key={side} value={side}>
                          {short}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={EDITOR_LABEL_CLASS}>{t.editor.styleLabel}</label>
                    <select
                      value={stair.style ?? "wood"}
                      onChange={(e) =>
                        updateStair(idx, { style: e.target.value as StaircaseSpec["style"] })
                      }
                      className={EDITOR_INPUT_CLASS}
                    >
                      {STAIR_STYLE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label[locale]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-2 border-t border-[#E5DED2] pt-3">
        <h3 className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#7A7368] uppercase">
          {t.editor.blueprintActions}
        </h3>

        {confirmAction === null ? (
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => setConfirmAction("blank")}
              className="w-full border border-[#CFC7B9] bg-white px-3 py-1.5 text-xs font-medium text-[#191714] transition hover:border-[#9E472A] hover:text-[#9E472A]"
            >
              {t.editor.blankBlueprintBtn}
            </button>
            <button
              type="button"
              onClick={() => setConfirmAction("reset")}
              disabled={resetting}
              className="inline-flex w-full items-center justify-center gap-1.5 border border-[#E3C7C3] bg-[#F9EFED] px-3 py-1.5 text-xs font-medium text-[#8E2F26] transition hover:border-[#8E2F26] disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t.editor.resetSeedBtn}
            </button>
          </div>
        ) : (
          <div className="border border-[#9E472A] bg-[#FBF4F1] p-2.5 text-xs">
            <p className="font-medium text-[#191714]">
              {confirmAction === "blank" ? t.editor.confirmBlankMsg : t.editor.confirmResetMsg}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (confirmAction === "blank") onStartBlankCanvas();
                  else onResetToSeed();
                  setConfirmAction(null);
                }}
                className="bg-[#9E472A] px-2.5 py-1 text-[11px] font-medium text-[#FAF8F4]"
              >
                {t.editor.confirmYes}
              </button>
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="border border-[#CFC7B9] bg-white px-2.5 py-1 text-[11px] font-medium text-[#191714]"
              >
                {t.admin.cancel}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { Plus, Search, Sparkles } from "lucide-react";
import type { FurnitureKind } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { FurnitureThumbnail } from "@/components/ui/FormControls";
import {
  FURNITURE_CATEGORIES,
  HOUSEHOLD_FURNITURE_CATALOG,
  type FurnitureCategoryId,
} from "@/lib/furniture-catalog";

interface FurnitureCatalogPanelProps {
  activePlacingKind: FurnitureKind | null;
  hasSelectedRoom: boolean;
  onStartPlacing: (kind: FurnitureKind, defaultColor?: string) => void;
  onQuickAddToRoom: (kind: FurnitureKind, defaultColor?: string) => void;
}

export function FurnitureCatalogPanel({
  activePlacingKind,
  hasSelectedRoom,
  onStartPlacing,
  onQuickAddToRoom,
}: FurnitureCatalogPanelProps) {
  const { locale, t } = useLocale();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<"all" | FurnitureCategoryId>("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HOUSEHOLD_FURNITURE_CATALOG.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.id.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-2.5 border-b border-[#E5DED2] p-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#7A7368]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.editor.searchFurniture}
            className="w-full border border-[#CFC7B9] bg-white py-1.5 pr-2.5 pl-8 text-xs text-[#191714] outline-none transition focus:border-[#191714]"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`border px-2 py-0.5 font-mono text-[10px] transition ${
              category === "all"
                ? "border-[#191714] bg-[#191714] text-[#FAF8F4]"
                : "border-[#DDD6CA] bg-white text-[#575148] hover:border-[#191714]"
            }`}
          >
            {t.editor.allCategories}
          </button>
          {FURNITURE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`border px-2 py-0.5 font-mono text-[10px] transition ${
                category === cat.id
                  ? "border-[#191714] bg-[#191714] text-[#FAF8F4]"
                  : "border-[#DDD6CA] bg-white text-[#575148] hover:border-[#191714]"
              }`}
            >
              {cat.label[locale]}
            </button>
          ))}
        </div>

        <p className="text-[11px] leading-snug text-[#625C53]">{t.editor.catalogTip}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        {filtered.length === 0 ? (
          <div className="border border-dashed border-[#CFC7B9] p-6 text-center text-xs text-[#625C53]">
            {t.editor.noFurnitureMatch}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {filtered.map((item) => {
              const isPlacing = activePlacingKind === item.kind;

              return (
                <div
                  key={item.kind}
                  className={`group flex flex-col justify-between overflow-hidden border transition ${
                    isPlacing
                      ? "border-[#234E3C] bg-[#EDF5F0] ring-1 ring-[#234E3C]"
                      : "border-[#DDD6CA] bg-white hover:border-[#9E472A]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onStartPlacing(item.kind, item.defaultColor)}
                    className="flex flex-1 flex-col text-left"
                  >
                    <div className="relative aspect-4/3 w-full overflow-hidden border-b border-[#EAE3D7] bg-[#F3EFE7]">
                      <FurnitureThumbnail
                        kind={item.kind}
                        alt={item.name[locale]}
                        className="h-full w-full transition-transform duration-200 group-hover:scale-105"
                        iconClassName="h-4 w-4 animate-pulse text-[#A69C8E]"
                      />
                      <span className="absolute right-1 bottom-1 border border-[#DDD6CA]/90 bg-[#FAF8F4]/92 px-1 py-0.5 font-mono text-[9px] text-[#575148] tabular-nums backdrop-blur-xs">
                        {item.footprint.width.toFixed(1)}×{item.footprint.depth.toFixed(1)}m
                      </span>
                      {isPlacing && (
                        <span className="absolute top-1 right-1 flex h-5 w-5 items-center justify-center bg-[#234E3C] text-[#FAF8F4] shadow-xs">
                          <Sparkles className="h-3 w-3" />
                        </span>
                      )}
                    </div>

                    <div className="p-2 pb-1.5">
                      <p className="line-clamp-2 text-[11px] leading-tight font-semibold text-[#191714]">
                        {item.name[locale]}
                      </p>
                    </div>
                  </button>

                  {hasSelectedRoom && (
                    <div className="px-2 pb-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickAddToRoom(item.kind, item.defaultColor);
                        }}
                        title={t.editor.quickDropTitle}
                        className="inline-flex w-full items-center justify-center gap-1 border border-[#E5DED2] bg-[#FAF8F4] py-1 font-mono text-[10px] text-[#4C473F] transition hover:border-[#191714] hover:bg-[#191714] hover:text-[#FAF8F4]"
                      >
                        <Plus className="h-2.5 w-2.5" />
                        {t.editor.quickAddBtn}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

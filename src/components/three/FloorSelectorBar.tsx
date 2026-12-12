"use client";

import React, { useMemo } from "react";
import { Layers } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";
import type { FloorFilter } from "./BuildingScene";

interface FloorSelectorBarProps {
  floorCount: number;
  visibleFloor: FloorFilter;
  onChange: (floor: FloorFilter) => void;
  compact?: boolean;
}

export function FloorSelectorBar({
  floorCount,
  visibleFloor,
  onChange,
  compact = false,
}: FloorSelectorBarProps) {
  const { t } = useLocale();

  const floorOptions = useMemo(() => {
    const options: { label: string; value: FloorFilter }[] = [
      { label: t.viewer.exterior, value: "all" },
    ];
    for (let f = floorCount - 1; f >= 0; f--) {
      options.push({ label: t.viewer.floorCutaway(f + 1), value: f });
    }
    return options;
  }, [floorCount, t.viewer]);

  return (
    <div className="pointer-events-auto flex items-center gap-0.5 border border-[#CFC7B9] bg-[#FAF8F4]/95 p-0.5 shadow-xs backdrop-blur-sm">
      <Layers className={`${compact ? "mx-1" : "mx-1.5"} h-3.5 w-3.5 text-[#7A7368]`} />
      {floorOptions.map((opt) => (
        <button
          key={String(opt.value)}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`${compact ? "px-2 py-1" : "px-2.5 py-1.5"} font-mono text-[11px] font-medium transition ${
            visibleFloor === opt.value
              ? "bg-[#234E3C] text-[#FAF8F4]"
              : "text-[#575148] hover:bg-[#EAE3D7] hover:text-[#191714]"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

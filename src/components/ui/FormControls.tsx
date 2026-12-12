"use client";

import React from "react";
import { Box } from "lucide-react";
import type { FurnitureKind, RoomStatus } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { useFurniturePreviewUrl } from "@/hooks/useFurniturePreview";

export const ADMIN_INPUT_CLASS =
  "mt-1.5 w-full border border-[#CFC7B9] bg-white px-3 py-2 text-sm text-[#191714] outline-none transition focus:border-[#191714]";

export const ADMIN_LABEL_CLASS =
  "block font-mono text-[10px] tracking-wider text-[#575148] uppercase";

export const EDITOR_INPUT_CLASS =
  "mt-1 w-full border border-[#CFC7B9] bg-white px-2 py-1 text-xs text-[#191714] outline-none focus:border-[#191714]";

export const EDITOR_LABEL_CLASS =
  "block font-mono text-[10px] tracking-wider text-[#575148] uppercase";

export function StatusSelect({
  value,
  onChange,
  className = ADMIN_INPUT_CLASS,
}: {
  value: RoomStatus;
  onChange: (next: RoomStatus) => void;
  className?: string;
}) {
  const { t } = useLocale();
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as RoomStatus)}
      className={className}
    >
      <option value="available">{t.status.available}</option>
      <option value="occupied">{t.status.occupied}</option>
      <option value="maintenance">{t.status.maintenance}</option>
    </select>
  );
}

export function ColorSwatchPicker({
  swatches,
  value,
  fallback,
  onChange,
  size = "md",
}: {
  swatches: string[];
  value?: string;
  fallback: string;
  onChange: (hex: string) => void;
  size?: "sm" | "md";
}) {
  const activeHex = (value ?? fallback).toLowerCase();
  const swatchSize = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  const pickerSize = size === "sm" ? "h-5 w-7" : "h-6 w-8";

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {swatches.map((hex) => {
        const active = activeHex === hex.toLowerCase();
        return (
          <button
            key={hex}
            type="button"
            onClick={() => onChange(hex)}
            className={`${swatchSize} border transition ${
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
        value={value ?? fallback}
        onChange={(e) => onChange(e.target.value)}
        className={`${pickerSize} cursor-pointer border border-[#CFC7B9] bg-white p-0.5`}
      />
    </div>
  );
}

export function FurnitureThumbnail({
  kind,
  alt,
  className,
  iconClassName = "h-3.5 w-3.5 text-[#A69C8E]",
}: {
  kind: FurnitureKind;
  alt: string;
  className: string;
  iconClassName?: string;
}) {
  const url = useFurniturePreviewUrl(kind);

  return (
    <div className={`shrink-0 overflow-hidden bg-[#F3EFE7] ${className}`}>
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt={alt} draggable={false} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#EFEAE0]">
          <Box className={iconClassName} />
        </div>
      )}
    </div>
  );
}

export function ViewportLoadingState({ subtitle }: { subtitle?: string }) {
  const { t } = useLocale();
  return (
    <div className="flex h-full w-full flex-col items-center justify-center border border-[#CFC7B9] bg-[#E8E2D7] text-[#575148]">
      <Box className="h-7 w-7 animate-pulse text-[#9E472A]" />
      <p className="mt-3 text-sm font-medium text-[#191714]">{t.explorer.loading3DTitle}</p>
      <p className="mt-1 text-xs text-[#625C53]">{subtitle ?? t.explorer.loading3DSubtitle}</p>
    </div>
  );
}

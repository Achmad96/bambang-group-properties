"use client";

import React, { useMemo } from "react";
import { DoorOpen, MessageCircle } from "lucide-react";
import type { Property, RoomSpec } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { formatIDR, getStatusMeta } from "@/lib/format";

interface RoomInspectorSidebarProps {
  property: Property;
  rooms: RoomSpec[];
  selectedRoom: RoomSpec | null;
  activePhotoIdx: number;
  waHref: string;
  onSelectRoom: (room: RoomSpec) => void;
  onSelectPhoto: (idx: number) => void;
  onWalkIntoRoom: (room: RoomSpec) => void;
}

export function RoomInspectorSidebar({
  property,
  rooms,
  selectedRoom,
  activePhotoIdx,
  waHref,
  onSelectRoom,
  onSelectPhoto,
  onWalkIntoRoom,
}: RoomInspectorSidebarProps) {
  const { locale, t } = useLocale();

  const roomPhotos = useMemo(() => {
    if (selectedRoom && selectedRoom.photos.length > 0) return selectedRoom.photos;
    return property.gallery;
  }, [selectedRoom, property.gallery]);

  const activeStatusMeta = getStatusMeta(
    property.type === "rented_house"
      ? (property.wholePropertyStatus ?? "available")
      : (selectedRoom?.status ?? "available"),
    locale
  );

  return (
    <aside className="flex flex-col overflow-hidden border border-[#CFC7B9] bg-[#FAF8F4] lg:h-170">
      <div className="border-b border-[#E5DED2] bg-[#EFEAE0]/70 p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#625C53] uppercase">
          <span>{t.explorer.inspectRoomHeader(rooms.length)}</span>
          <span>{t.explorer.clickToFocus}</span>
        </div>
        <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
          {rooms.map((room) => {
            const isActive = selectedRoom?.id === room.id;
            const statusDot = room.rentable
              ? getStatusMeta(room.status, locale).dotClass
              : "bg-[#8C8478]";
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => onSelectRoom(room)}
                className={`flex shrink-0 items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                  isActive
                    ? "border-[#191714] bg-[#191714] text-[#FAF8F4]"
                    : "border-[#D5CEC2] bg-[#FAF8F4] text-[#4C473F] hover:border-[#191714]"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
                {room.code}
              </button>
            );
          })}
        </div>
      </div>

      {selectedRoom && (
        <div className="flex flex-1 flex-col overflow-y-auto p-4">
          <div className="relative overflow-hidden border border-[#E5DED2] bg-[#E8E2D7]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={roomPhotos[activePhotoIdx] ?? property.coverImage}
              alt={selectedRoom.name}
              decoding="async"
              className="aspect-16/10 w-full object-cover"
            />
            <span className="absolute top-2.5 left-2.5 bg-[#191714]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-[#FAF8F4]">
              {t.explorer.floorLabel(selectedRoom.floor + 1)} · {selectedRoom.areaSqm} m²
            </span>
            {(selectedRoom.rentable || property.type === "rented_house") && (
              <span
                className={`absolute top-2.5 right-2.5 border px-2 py-0.5 font-mono text-[10px] font-medium ${activeStatusMeta.badgeClass}`}
              >
                {activeStatusMeta.label}
              </span>
            )}
          </div>

          {roomPhotos.length > 1 && (
            <div className="mt-2 flex gap-1.5 overflow-x-auto pb-0.5">
              {roomPhotos.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => onSelectPhoto(idx)}
                  className={`shrink-0 overflow-hidden border-2 transition ${
                    idx === activePhotoIdx
                      ? "border-[#9E472A]"
                      : "border-transparent opacity-65 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" loading="lazy" decoding="async" className="h-11 w-16 object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-4">
            <h2 className="font-serif text-2xl leading-tight text-[#191714]">{selectedRoom.name}</h2>

            {property.type === "boarding_house" && selectedRoom.rentable ? (
              <div className="mt-3 grid grid-cols-2 gap-3 border-y border-[#E5DED2] py-3">
                <div>
                  <span className="block font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                    {t.explorer.monthlyRent}
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-semibold text-[#191714] tabular-nums">
                    {formatIDR(selectedRoom.monthlyRent, locale)}
                  </span>
                </div>
                <div className="border-l border-[#E5DED2] pl-3">
                  <span className="block font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                    {t.explorer.securityDeposit}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-medium text-[#4C473F] tabular-nums">
                    {formatIDR(selectedRoom.deposit, locale)}
                  </span>
                </div>
              </div>
            ) : property.type === "rented_house" ? (
              <div className="mt-3 grid grid-cols-2 gap-3 border-y border-[#E5DED2] py-3">
                <div>
                  <span className="block font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                    {t.explorer.wholeHouseRent}
                  </span>
                  <span className="mt-0.5 block font-mono text-base font-semibold text-[#191714] tabular-nums">
                    {formatIDR(property.wholePropertyRent ?? 0, locale)}
                    <span className="text-[11px] font-normal text-[#625C53]">
                      {t.catalog.perMonthShort}
                    </span>
                  </span>
                </div>
                <div className="border-l border-[#E5DED2] pl-3">
                  <span className="block font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                    {t.explorer.roomDimensionsLabel}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs font-medium text-[#4C473F] tabular-nums">
                    {selectedRoom.bounds.width.toFixed(1)}m × {selectedRoom.bounds.depth.toFixed(1)}m
                  </span>
                </div>
              </div>
            ) : (
              <p className="mt-2 font-mono text-[11px] text-[#234E3C]">
                {t.explorer.sharedSpaceNote}
              </p>
            )}

            <p className="mt-3 text-[13px] leading-relaxed text-[#524C44]">
              {selectedRoom.description}
            </p>

            <div className="mt-4">
              <h3 className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
                {t.explorer.featuresHeading}
              </h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="border border-[#D5CEC2] bg-[#F4F1EA] px-2 py-1 font-mono text-[11px] text-[#191714] tabular-nums">
                  {selectedRoom.bounds.width.toFixed(1)}m × {selectedRoom.bounds.depth.toFixed(1)}m (
                  {selectedRoom.areaSqm} m²)
                </span>
                {selectedRoom.facilities.map((f, i) => (
                  <span key={i} className="border border-[#E5DED2] bg-white px-2 py-1 text-[11px] text-[#4C473F]">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-auto grid gap-2 pt-5">
            <button
              type="button"
              onClick={() => onWalkIntoRoom(selectedRoom)}
              className="flex w-full items-center justify-center gap-2 bg-[#191714] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#9E472A]"
            >
              <DoorOpen className="h-4 w-4" />
              {t.explorer.stepInsideRoom(selectedRoom.code)}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 border border-[#C5D1CC] bg-[#EEF3F0] px-4 py-2.5 text-xs font-medium text-[#1F4A39] transition hover:border-[#234E3C] hover:bg-[#E2ECE6]"
            >
              <MessageCircle className="h-4 w-4" />
              {property.type === "boarding_house" && selectedRoom.rentable
                ? t.explorer.inquireRoomWa(selectedRoom.code)
                : t.explorer.inquirePropertyWa(property.name)}
            </a>
          </div>
        </div>
      )}
    </aside>
  );
}

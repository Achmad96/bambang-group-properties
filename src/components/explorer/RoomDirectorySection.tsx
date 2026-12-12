"use client";

import React, { useMemo, useState } from "react";
import type { Property, RoomSpec } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { formatIDR, getStatusMeta } from "@/lib/format";

interface RoomDirectorySectionProps {
  property: Property;
  rooms: RoomSpec[];
  selectedRoomId: string | null;
  onInspectRoom: (room: RoomSpec) => void;
  onWalkIntoRoom: (room: RoomSpec) => void;
}

export function RoomDirectorySection({
  property,
  rooms,
  selectedRoomId,
  onInspectRoom,
  onWalkIntoRoom,
}: RoomDirectorySectionProps) {
  const { locale, t } = useLocale();
  const [directoryFloor, setDirectoryFloor] = useState<"all" | number>("all");

  const filteredRooms = useMemo(
    () =>
      directoryFloor === "all" ? rooms : rooms.filter((r) => r.floor === directoryFloor),
    [rooms, directoryFloor]
  );

  return (
    <section className="mt-14 border-t border-[#DDD6CA] pt-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-[#9E472A] uppercase">
            {t.explorer.directoryEyebrow}
          </p>
          <h2 className="mt-1.5 font-serif text-3xl text-[#191714]">
            {t.explorer.directoryHeading(property.name)}
          </h2>
        </div>

        {property.building.floorCount > 1 && (
          <div className="flex items-center gap-5 border-b border-[#E5DED2]">
            {(
              [
                { value: "all" as const, label: t.explorer.allFloors },
                ...Array.from({ length: property.building.floorCount }, (_, f) => ({
                  value: f,
                  label: t.explorer.floorLabel(f + 1),
                })),
              ]
            ).map((tab) => (
              <button
                key={String(tab.value)}
                type="button"
                onClick={() => setDirectoryFloor(tab.value)}
                className={`relative pb-2 text-xs font-medium transition ${
                  directoryFloor === tab.value
                    ? "text-[#191714]"
                    : "text-[#625C53] hover:text-[#191714]"
                }`}
              >
                {tab.label}
                {directoryFloor === tab.value && (
                  <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#191714]" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRooms.map((room) => {
          const status = getStatusMeta(room.status, locale);
          const isSelected = selectedRoomId === room.id;
          return (
            <div
              key={room.id}
              className={`flex flex-col justify-between border p-4 transition ${
                isSelected
                  ? "border-[#9E472A] bg-white"
                  : "border-[#DDD6CA] bg-[#FAF8F4] hover:border-[#B8AFA0]"
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                      {room.code} · {t.explorer.floorLabel(room.floor + 1)} · {room.areaSqm} m²
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-[#191714]">{room.name}</h3>
                  </div>
                  {room.rentable ? (
                    <span className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] font-medium ${status.badgeClass}`}>
                      {status.label}
                    </span>
                  ) : (
                    <span className="shrink-0 border border-[#E5DED2] bg-[#F4F1EA] px-2 py-0.5 font-mono text-[10px] text-[#625C53]">
                      {property.type === "boarding_house"
                        ? t.explorer.sharedBadge
                        : t.explorer.interiorBadge}
                    </span>
                  )}
                </div>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#575148]">
                  {room.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E6DFD3] pt-3">
                <span className="font-mono text-xs font-semibold text-[#191714] tabular-nums">
                  {room.rentable
                    ? `${formatIDR(room.monthlyRent, locale)}${t.catalog.perMonthShort}`
                    : `${room.bounds.width.toFixed(1)}m × ${room.bounds.depth.toFixed(1)}m`}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onInspectRoom(room)}
                    className="border border-[#CFC7B9] bg-transparent px-2.5 py-1 text-[11px] font-medium text-[#191714] transition hover:border-[#191714] hover:bg-white"
                  >
                    {t.explorer.inspectBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onWalkIntoRoom(room)}
                    className="bg-[#191714] px-2.5 py-1 text-[11px] font-medium text-[#FAF8F4] transition hover:bg-[#9E472A]"
                  >
                    {t.explorer.walkInBtn}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Box, Pencil } from "lucide-react";
import type { Property, RoomSpec, RoomStatus } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { formatIDR, getStatusMeta } from "@/lib/format";

interface AdminRoomsTableProps {
  property: Property;
  savingId: string | null;
  onQuickStatus: (propertyId: string, roomId: string, status: RoomStatus) => void;
  onEdit3DRoom: (roomId: string) => void;
  onEditRoomDetails: (room: RoomSpec) => void;
}

const STATUS_BUTTONS: { status: RoomStatus; activeClass: string }[] = [
  { status: "available", activeClass: "bg-[#234E3C] text-[#FAF8F4]" },
  { status: "occupied", activeClass: "bg-[#9E352B] text-[#FAF8F4]" },
  { status: "maintenance", activeClass: "bg-[#9A661B] text-[#FAF8F4]" },
];

export function AdminRoomsTable({
  property,
  savingId,
  onQuickStatus,
  onEdit3DRoom,
  onEditRoomDetails,
}: AdminRoomsTableProps) {
  const { locale, t } = useLocale();

  const statusLabels: Record<RoomStatus, string> = {
    available: t.status.available,
    occupied: t.status.occupied,
    maintenance: t.status.maintenanceShort,
  };

  return (
    <div className="border border-[#DDD6CA] bg-[#FAF8F4] lg:col-span-8">
      <div className="border-b border-[#E5DED2] p-5">
        <h2 className="font-serif text-2xl text-[#191714]">
          {t.admin.roomsHeading(property.building.rooms.length)}
        </h2>
        <p className="mt-1 text-xs text-[#625C53]">{t.admin.roomsSubtitle}</p>
      </div>

      <div className="divide-y divide-[#EAE3D7]">
        {property.building.rooms.map((room) => {
          const statusMeta = getStatusMeta(room.status, locale);
          return (
            <div
              key={room.id}
              className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="border border-[#D5CEC2] bg-[#F4F1EA] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#191714]">
                    {room.code}
                  </span>
                  <span className="text-sm font-semibold text-[#191714]">{room.name}</span>
                  <span className="font-mono text-[11px] text-[#7A7368]">
                    · {t.explorer.floorLabel(room.floor + 1)} · {room.areaSqm} m²
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#625C53] tabular-nums">
                  {room.rentable
                    ? t.admin.rentSummary(
                        formatIDR(room.monthlyRent, locale),
                        formatIDR(room.deposit, locale)
                      )
                    : t.admin.sharedSpaceLabel}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {room.rentable ? (
                  <div className="flex items-center border border-[#D5CEC2] bg-[#F4F1EA] p-0.5">
                    {STATUS_BUTTONS.map(({ status, activeClass }) => (
                      <button
                        key={status}
                        type="button"
                        disabled={savingId === room.id}
                        onClick={() => onQuickStatus(property.id, room.id, status)}
                        className={`px-2.5 py-1 text-[11px] font-medium transition ${
                          room.status === status
                            ? activeClass
                            : "text-[#575148] hover:text-[#191714]"
                        }`}
                      >
                        {statusLabels[status]}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] ${statusMeta.badgeClass} opacity-70`}
                  >
                    {t.admin.spaceBadge}
                  </span>
                )}

                {!room.isVoid && (
                  <button
                    type="button"
                    onClick={() => onEdit3DRoom(room.id)}
                    className="inline-flex items-center gap-1 border border-[#CFC7B9] bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-medium text-[#9E472A] transition hover:border-[#9E472A] hover:bg-[#9E472A] hover:text-[#FAF8F4]"
                  >
                    <Box className="h-3 w-3" />
                    {t.editor.edit3DRoomBtn}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onEditRoomDetails(room)}
                  className="inline-flex items-center gap-1 border border-[#CFC7B9] bg-white px-3 py-1.5 text-xs font-medium text-[#191714] transition hover:border-[#191714]"
                >
                  <Pencil className="h-3 w-3" />
                  {t.admin.editBtn}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

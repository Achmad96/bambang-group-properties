"use client";

import React from "react";
import { Copy, Crosshair, Plus, Trash2 } from "lucide-react";
import type { RoomSpec } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import {
  ROOM_TEMPLATE_PRESETS,
  type RoomTemplatePreset,
} from "@/lib/furniture-catalog";

interface RoomListPanelProps {
  rooms: RoomSpec[];
  floorCount: number;
  activeFloorForNewRoom: number;
  selectedRoomId: string | null;
  onSelectRoom: (room: RoomSpec) => void;
  onFocusRoom: (room: RoomSpec) => void;
  onAddRoomFromTemplate: (preset: RoomTemplatePreset) => void;
  onDuplicateRoom: (roomId: string) => void;
  onDeleteRoom: (roomId: string) => void;
}

export function RoomListPanel({
  rooms,
  floorCount,
  activeFloorForNewRoom,
  selectedRoomId,
  onSelectRoom,
  onFocusRoom,
  onAddRoomFromTemplate,
  onDuplicateRoom,
  onDeleteRoom,
}: RoomListPanelProps) {
  const { locale, t } = useLocale();

  const floorNumbers = Array.from({ length: floorCount }, (_, idx) => idx);

  return (
    <div className="flex h-full flex-col">
      {/* Add Room Templates */}
      <div className="border-b border-[#E5DED2] p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
            {t.editor.addRoomHeading(activeFloorForNewRoom + 1)}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {ROOM_TEMPLATE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onAddRoomFromTemplate(preset)}
              className="flex items-center gap-1 border border-[#CFC7B9] bg-white px-2 py-1.5 text-left text-[11px] font-medium text-[#191714] transition hover:border-[#234E3C] hover:bg-[#EDF5F0] hover:text-[#1E4B39]"
            >
              <Plus className="h-3 w-3 shrink-0 text-[#234E3C]" />
              <span className="truncate">{preset.label[locale]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Rooms Grouped by Floor */}
      <div className="flex-1 space-y-4 overflow-y-auto p-3">
        {floorNumbers.map((floorIdx) => {
          const floorRooms = rooms.filter((r) => r.floor === floorIdx && !r.isVoid);
          return (
            <div key={floorIdx}>
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
                <span>{t.explorer.floorLabel(floorIdx + 1)}</span>
                <span>{floorRooms.length}</span>
              </div>
              {floorRooms.length === 0 ? (
                <div className="border border-dashed border-[#DDD6CA] px-3 py-2 text-[11px] text-[#7A7368]">
                  {t.editor.noRoomsOnFloor}
                </div>
              ) : (
                <div className="space-y-1.5">
                  {floorRooms.map((room) => {
                    const isSelected = room.id === selectedRoomId;
                    return (
                      <div
                        key={room.id}
                        className={`border p-2.5 transition ${
                          isSelected
                            ? "border-[#9E472A] bg-[#FBF4F1]"
                            : "border-[#DDD6CA] bg-white hover:border-[#191714]"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectRoom(room)}
                          className="w-full text-left"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="border border-[#DDD6CA] bg-[#F4F1EA] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#191714]">
                              {room.code}
                            </span>
                            <span className="font-mono text-[10px] text-[#7A7368] tabular-nums">
                              {room.bounds.width.toFixed(1)}×{room.bounds.depth.toFixed(1)}m
                            </span>
                          </div>
                          <p className="mt-1 truncate text-xs font-semibold text-[#191714]">
                            {room.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-[#625C53]">
                            {t.editor.itemCount(room.furniture.length)}
                          </p>
                        </button>

                        <div className="mt-2 flex items-center justify-end gap-1 border-t border-[#EFEAE0] pt-1.5">
                          <button
                            type="button"
                            onClick={() => onFocusRoom(room)}
                            title={t.editor.focusRoom}
                            className="inline-flex items-center gap-1 border border-[#E5DED2] bg-[#FAF8F4] px-1.5 py-0.5 font-mono text-[10px] text-[#575148] hover:border-[#191714] hover:text-[#191714]"
                          >
                            <Crosshair className="h-2.5 w-2.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateRoom(room.id)}
                            title={t.editor.duplicateBtn}
                            className="inline-flex items-center gap-1 border border-[#E5DED2] bg-[#FAF8F4] px-1.5 py-0.5 font-mono text-[10px] text-[#575148] hover:border-[#191714] hover:text-[#191714]"
                          >
                            <Copy className="h-2.5 w-2.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRoom(room.id)}
                            disabled={rooms.filter((r) => !r.isVoid).length <= 1}
                            title={t.editor.deleteBtn}
                            className="inline-flex items-center gap-1 border border-[#E5DED2] bg-[#FAF8F4] px-1.5 py-0.5 font-mono text-[10px] text-[#8E2F26] hover:border-[#8E2F26] disabled:opacity-40"
                          >
                            <Trash2 className="h-2.5 w-2.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

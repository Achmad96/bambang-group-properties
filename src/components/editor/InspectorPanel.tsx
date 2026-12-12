"use client";

import React from "react";
import type { FurnitureItem, RoomSpec } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { FurnitureInspector } from "./FurnitureInspector";
import { RoomInspector } from "./RoomInspector";

interface InspectorPanelProps {
  rooms: RoomSpec[];
  floorCount: number;
  selectedRoom: RoomSpec | null;
  selectedFurnitureIndex: number | null;
  snapGrid: number;
  onSelectFurniture: (roomId: string, index: number) => void;
  onClearFurnitureSelection: () => void;
  onUpdateFurniture: (roomId: string, index: number, patch: Partial<FurnitureItem>) => void;
  onMoveFurnitureToRoom: (fromRoomId: string, index: number, targetRoomId: string) => void;
  onDuplicateFurniture: (roomId: string, index: number) => void;
  onDeleteFurniture: (roomId: string, index: number) => void;
  onUpdateRoom: (roomId: string, updater: (room: RoomSpec) => RoomSpec) => void;
  onFocusRoom: (room: RoomSpec) => void;
  onDuplicateRoom: (roomId: string) => void;
  onDeleteRoom: (roomId: string) => void;
}

export function InspectorPanel({
  rooms,
  floorCount,
  selectedRoom,
  selectedFurnitureIndex,
  snapGrid,
  onSelectFurniture,
  onClearFurnitureSelection,
  onUpdateFurniture,
  onMoveFurnitureToRoom,
  onDuplicateFurniture,
  onDeleteFurniture,
  onUpdateRoom,
  onFocusRoom,
  onDuplicateRoom,
  onDeleteRoom,
}: InspectorPanelProps) {
  const { t } = useLocale();

  if (!selectedRoom) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <p className="font-serif text-xl text-[#191714]">{t.editor.emptyInspectorTitle}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#625C53]">
          {t.editor.emptyInspectorBody}
        </p>
      </div>
    );
  }

  const selectedFurniture =
    selectedFurnitureIndex !== null ? selectedRoom.furniture[selectedFurnitureIndex] ?? null : null;

  if (selectedFurniture && selectedFurnitureIndex !== null) {
    return (
      <FurnitureInspector
        rooms={rooms}
        room={selectedRoom}
        furniture={selectedFurniture}
        furnitureIndex={selectedFurnitureIndex}
        snapGrid={snapGrid}
        onSelectFurniture={onSelectFurniture}
        onBackToRoom={onClearFurnitureSelection}
        onUpdateFurniture={onUpdateFurniture}
        onMoveFurnitureToRoom={onMoveFurnitureToRoom}
        onDuplicateFurniture={onDuplicateFurniture}
        onDeleteFurniture={onDeleteFurniture}
      />
    );
  }

  const nonVoidCount = rooms.filter((r) => !r.isVoid).length;

  return (
    <RoomInspector
      canDeleteRoom={nonVoidCount > 1}
      floorCount={floorCount}
      room={selectedRoom}
      onSelectFurniture={onSelectFurniture}
      onDeleteFurniture={onDeleteFurniture}
      onUpdateRoom={onUpdateRoom}
      onFocusRoom={onFocusRoom}
      onDuplicateRoom={onDuplicateRoom}
      onDeleteRoom={onDeleteRoom}
    />
  );
}

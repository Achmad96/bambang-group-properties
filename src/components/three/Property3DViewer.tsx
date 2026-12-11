"use client";

import React, { useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import {
  Box,
  Compass,
  Eye,
  Footprints,
  Layers,
  Moon,
  RotateCcw,
  Sun,
} from "lucide-react";
import type { Property, RoomSpec } from "@/types/property";
import { BuildingScene, type FloorFilter, type ViewMode } from "./BuildingScene";
import { CameraRig } from "./CameraRig";
import {
  createHtmlOverlayStore,
  HtmlOverlayContext,
  HtmlOverlayLayer,
} from "./SceneHtml";

interface Property3DViewerProps {
  property: Property;
  selectedRoom: RoomSpec | null;
  viewMode: ViewMode;
  visibleFloor: FloorFilter;
  onViewModeChange: (mode: ViewMode) => void;
  onVisibleFloorChange: (floor: FloorFilter) => void;
  onSelectRoom: (room: RoomSpec) => void;
  onWalkToRoom: (room: RoomSpec) => void;
}

export function Property3DViewer({
  property,
  selectedRoom,
  viewMode,
  visibleFloor,
  onViewModeChange,
  onVisibleFloorChange,
  onSelectRoom,
  onWalkToRoom,
}: Property3DViewerProps) {
  const [lightingMode, setLightingMode] = useState<"day" | "evening">("day");
  const [showStatusOverlay, setShowStatusOverlay] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [overlayStore] = useState(() => createHtmlOverlayStore());

  const activeWalkRoom = useMemo(() => {
    if (selectedRoom) return selectedRoom;
    return property.building.rooms[0] ?? null;
  }, [selectedRoom, property.building.rooms]);

  const connectedRooms = useMemo(() => {
    if (!activeWalkRoom) return [];
    return activeWalkRoom.connectedRoomIds
      .map((id) => property.building.rooms.find((r) => r.id === id))
      .filter((r): r is RoomSpec => Boolean(r));
  }, [activeWalkRoom, property.building.rooms]);

  const floorOptions = useMemo(() => {
    const floors: { label: string; value: FloorFilter }[] = [
      { label: "Exterior", value: "all" },
    ];
    for (let f = property.building.floorCount - 1; f >= 0; f--) {
      floors.push({ label: `${f + 1}F Cutaway`, value: f });
    }
    return floors;
  }, [property.building.floorCount]);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#e3ddd2] bg-[#e9e4db] shadow-sm select-none">
      {/* Three.js Interactive Viewport */}
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [14.5, 11.5, 16.5], fov: 46, near: 0.12, far: 140 }}
        gl={{ antialias: true }}
      >
        <color
          attach="background"
          args={[lightingMode === "day" ? "#e9e5dc" : "#151a24"]}
        />
        <fog
          attach="fog"
          args={[lightingMode === "day" ? "#e9e5dc" : "#151a24", 36, 86]}
        />

        {/* Procedural Studio Architectural Lighting */}
        <hemisphereLight
          intensity={lightingMode === "day" ? 0.95 : 0.35}
          color={lightingMode === "day" ? "#fffcf5" : "#8aa8d6"}
          groundColor={lightingMode === "day" ? "#a89d8c" : "#1f2430"}
        />
        <directionalLight
          position={lightingMode === "day" ? [15, 22, 14] : [-12, 16, 10]}
          intensity={lightingMode === "day" ? 1.85 : 0.55}
          color={lightingMode === "day" ? "#fff5e4" : "#88a4d4"}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={1}
          shadow-camera-far={65}
          shadow-camera-left={-18}
          shadow-camera-right={18}
          shadow-camera-top={18}
          shadow-camera-bottom={-18}
          shadow-bias={-0.0004}
        />
        <directionalLight
          position={[-14, 10, -12]}
          intensity={lightingMode === "day" ? 0.5 : 0.25}
          color="#d8e6f5"
        />

        <HtmlOverlayContext.Provider value={overlayStore}>
          <BuildingScene
            property={property}
            viewMode={viewMode}
            visibleFloor={visibleFloor}
            selectedRoomId={selectedRoom?.id ?? null}
            activeWalkRoomId={activeWalkRoom?.id ?? null}
            showStatusOverlay={showStatusOverlay}
            lightingMode={lightingMode}
            onSelectRoom={onSelectRoom}
            onWalkToRoom={onWalkToRoom}
          />
        </HtmlOverlayContext.Provider>

        {viewMode === "dollhouse" && (
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={lightingMode === "day" ? 0.35 : 0.55}
            scale={32}
            blur={2.2}
            far={10}
          />
        )}

        <CameraRig
          property={property}
          viewMode={viewMode}
          visibleFloor={visibleFloor}
          selectedRoom={selectedRoom}
          activeWalkRoom={activeWalkRoom}
          resetSignal={resetSignal}
          onDetectedWalkRoom={(room) => onSelectRoom(room)}
        />
      </Canvas>

      {/* React 19-safe 3D HTML Overlay Layer (no nested createRoot) */}
      <HtmlOverlayLayer store={overlayStore} />

      {/* ===================== TOP-LEFT MODE & FLOOR CONTROLS ===================== */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex flex-wrap items-center gap-2">
        {/* Dollhouse vs Walkthrough Toggle */}
        <div className="pointer-events-auto flex items-center rounded-full border border-white/75 bg-white/90 p-1 shadow-md backdrop-blur-md">
          <button
            type="button"
            onClick={() => onViewModeChange("dollhouse")}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === "dollhouse"
                ? "bg-[#181a1f] text-white shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            Dollhouse 3D
          </button>
          <button
            type="button"
            onClick={() => {
              onViewModeChange("walkthrough");
              if (activeWalkRoom) onWalkToRoom(activeWalkRoom);
            }}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === "walkthrough"
                ? "bg-[#b8643b] text-white shadow-sm"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            <Footprints className="h-3.5 w-3.5" />
            Walk Inside
          </button>
        </div>

        {/* Floor Cutaway Pills (Dollhouse mode only) */}
        {viewMode === "dollhouse" && (
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/75 bg-white/90 p-1 shadow-md backdrop-blur-md">
            <Layers className="ml-2 h-3.5 w-3.5 text-stone-400" />
            {floorOptions.map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => onVisibleFloorChange(opt.value)}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  visibleFloor === opt.value
                    ? "bg-[#246a4f] text-white"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ===================== TOP-RIGHT LIGHTING & DISPLAY TOOLS ===================== */}
      <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 flex items-center gap-1.5">
        {viewMode === "dollhouse" && (
          <button
            type="button"
            onClick={() => setShowStatusOverlay((v) => !v)}
            title="Toggle Room Availability Tint"
            className={`pointer-events-auto flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-md backdrop-blur-md transition ${
              showStatusOverlay
                ? "border-emerald-200 bg-white/92 text-emerald-800"
                : "border-white/75 bg-white/80 text-stone-600 hover:bg-white"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Status Overlay</span>
          </button>
        )}

        <button
          type="button"
          onClick={() =>
            setLightingMode((m) => (m === "day" ? "evening" : "day"))
          }
          title="Switch Day / Evening Lighting"
          className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/75 bg-white/90 px-3 py-1.5 text-xs font-semibold text-stone-700 shadow-md backdrop-blur-md transition hover:bg-white"
        >
          {lightingMode === "day" ? (
            <>
              <Sun className="h-3.5 w-3.5 text-amber-500" />
              <span className="hidden sm:inline">Day</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-indigo-500" />
              <span className="hidden sm:inline">Evening</span>
            </>
          )}
        </button>

        {viewMode === "dollhouse" && (
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            title="Reset 3D Camera"
            className="pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border border-white/75 bg-white/90 text-stone-700 shadow-md backdrop-blur-md transition hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* ===================== BOTTOM NAVIGATION BAR ===================== */}
      <div className="pointer-events-none absolute right-3.5 bottom-3.5 left-3.5 z-10 flex flex-col items-center justify-between gap-2 sm:flex-row">
        {viewMode === "dollhouse" ? (
          <>
            <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/75 bg-white/90 px-3.5 py-1.5 text-xs text-stone-600 shadow-md backdrop-blur-md">
              <Compass className="h-3.5 w-3.5 text-[#b8643b]" />
              <span>Drag to orbit · Scroll to zoom · Click any room to inspect</span>
            </div>
            {property.type === "boarding_house" && (
              <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/75 bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-stone-700 shadow-md backdrop-blur-md">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Available
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Occupied
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  Maintenance
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="pointer-events-auto flex w-full flex-col gap-2 rounded-2xl border border-white/25 bg-[#181a1f]/88 p-3 text-white shadow-xl backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[11px] font-medium tracking-wider text-stone-400 uppercase">
                Standing inside · Floor {(activeWalkRoom?.floor ?? 0) + 1}
              </p>
              <p className="truncate text-sm font-semibold">
                {activeWalkRoom?.name ?? "Interior Walkthrough"}
              </p>
              <p className="text-[11px] text-stone-300">
                Drag to look 360° · Click glowing floor rings or press WASD to walk
              </p>
            </div>
            {connectedRooms.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {connectedRooms.map((nextRoom) => (
                  <button
                    key={nextRoom.id}
                    type="button"
                    onClick={() => onWalkToRoom(nextRoom)}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white transition hover:border-[#b8643b] hover:bg-[#b8643b]"
                  >
                    {nextRoom.floor > (activeWalkRoom?.floor ?? 0)
                      ? "↑ "
                      : nextRoom.floor < (activeWalkRoom?.floor ?? 0)
                        ? "↓ "
                        : "→ "}
                    {nextRoom.code}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

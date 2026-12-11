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
import { useLocale } from "@/components/LocaleProvider";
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
  const { t } = useLocale();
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
      { label: t.viewer.exterior, value: "all" },
    ];
    for (let f = property.building.floorCount - 1; f >= 0; f--) {
      floors.push({ label: t.viewer.floorCutaway(f + 1), value: f });
    }
    return floors;
  }, [property.building.floorCount, t.viewer]);

  return (
    <div className="relative h-full w-full overflow-hidden border border-[#CFC7B9] bg-[#E8E2D7] select-none">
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

      {/* React 19-safe 3D HTML Overlay Layer */}
      <HtmlOverlayLayer store={overlayStore} />

      {/* Top-Left Mode & Floor Controls */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
        <div className="pointer-events-auto flex items-center border border-[#CFC7B9] bg-[#FAF8F4]/95 p-0.5 shadow-xs backdrop-blur-sm">
          <button
            type="button"
            onClick={() => onViewModeChange("dollhouse")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition ${
              viewMode === "dollhouse"
                ? "bg-[#191714] text-[#FAF8F4]"
                : "text-[#575148] hover:text-[#191714]"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            {t.viewer.dollhouseMode}
          </button>
          <button
            type="button"
            onClick={() => {
              onViewModeChange("walkthrough");
              if (activeWalkRoom) onWalkToRoom(activeWalkRoom);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition ${
              viewMode === "walkthrough"
                ? "bg-[#9E472A] text-[#FAF8F4]"
                : "text-[#575148] hover:text-[#191714]"
            }`}
          >
            <Footprints className="h-3.5 w-3.5" />
            {t.viewer.walkthroughMode}
          </button>
        </div>

        {viewMode === "dollhouse" && (
          <div className="pointer-events-auto flex items-center gap-0.5 border border-[#CFC7B9] bg-[#FAF8F4]/95 p-0.5 shadow-xs backdrop-blur-sm">
            <Layers className="mx-1.5 h-3.5 w-3.5 text-[#7A7368]" />
            {floorOptions.map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => onVisibleFloorChange(opt.value)}
                className={`px-2.5 py-1.5 font-mono text-[11px] font-medium transition ${
                  visibleFloor === opt.value
                    ? "bg-[#234E3C] text-[#FAF8F4]"
                    : "text-[#575148] hover:bg-[#EAE3D7] hover:text-[#191714]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Top-Right Lighting & Display Controls */}
      <div className="pointer-events-none absolute top-3 right-3 z-10 flex items-center gap-1.5">
        {viewMode === "dollhouse" && (
          <button
            type="button"
            onClick={() => setShowStatusOverlay((v) => !v)}
            title={t.viewer.statusOverlayTitle}
            className={`pointer-events-auto flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium shadow-xs backdrop-blur-sm transition ${
              showStatusOverlay
                ? "border-[#234E3C] bg-[#EEF3F0]/95 text-[#1F4A39]"
                : "border-[#CFC7B9] bg-[#FAF8F4]/90 text-[#575148] hover:text-[#191714]"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.viewer.statusOverlay}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() =>
            setLightingMode((m) => (m === "day" ? "evening" : "day"))
          }
          title={t.viewer.lightingTitle}
          className="pointer-events-auto flex items-center gap-1.5 border border-[#CFC7B9] bg-[#FAF8F4]/95 px-2.5 py-1.5 text-xs font-medium text-[#191714] shadow-xs backdrop-blur-sm transition hover:bg-white"
        >
          {lightingMode === "day" ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[#B87A24]" />
              <span className="hidden sm:inline">{t.viewer.day}</span>
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[#495F8C]" />
              <span className="hidden sm:inline">{t.viewer.evening}</span>
            </>
          )}
        </button>

        {viewMode === "dollhouse" && (
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            title={t.viewer.resetCameraTitle}
            className="pointer-events-auto flex h-8 w-8 items-center justify-center border border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#191714] shadow-xs backdrop-blur-sm transition hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Bottom Navigation Bar */}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-10 flex flex-col items-center justify-between gap-2 sm:flex-row">
        {viewMode === "dollhouse" ? (
          <>
            <div className="pointer-events-auto flex items-center gap-2 border border-[#CFC7B9] bg-[#FAF8F4]/95 px-3 py-1.5 text-[11px] text-[#575148] shadow-xs backdrop-blur-sm">
              <Compass className="h-3.5 w-3.5 text-[#9E472A]" />
              <span>{t.viewer.dollhouseHint}</span>
            </div>
            {property.type === "boarding_house" && (
              <div className="pointer-events-auto flex items-center gap-3 border border-[#CFC7B9] bg-[#FAF8F4]/95 px-3 py-1.5 font-mono text-[10px] font-medium text-[#191714] shadow-xs backdrop-blur-sm">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#236B4E]" />
                  {t.status.available}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#B64137]" />
                  {t.status.occupied}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#B87A24]" />
                  {t.status.maintenance}
                </span>
              </div>
            )}
          </>
        ) : (
          <div className="pointer-events-auto flex w-full flex-col gap-2 border border-white/20 bg-[#191714]/92 p-3 text-[#FAF8F4] shadow-lg backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-[10px] tracking-[0.12em] text-[#B8AFA0] uppercase">
                {t.viewer.standingInside((activeWalkRoom?.floor ?? 0) + 1)}
              </p>
              <p className="truncate text-sm font-semibold">
                {activeWalkRoom?.name ?? t.viewer.walkthroughFallback}
              </p>
              <p className="text-[11px] text-[#C8C0B4]">
                {t.viewer.walkthroughHint}
              </p>
            </div>
            {connectedRooms.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {connectedRooms.map((nextRoom) => (
                  <button
                    key={nextRoom.id}
                    type="button"
                    onClick={() => onWalkToRoom(nextRoom)}
                    className="border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FAF8F4] transition hover:border-[#9E472A] hover:bg-[#9E472A]"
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

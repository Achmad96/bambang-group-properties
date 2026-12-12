"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import {
  Box,
  Crosshair,
  Footprints,
  Grid3x3,
  Layers,
  Map as MapIcon,
  Moon,
  RotateCcw,
  RotateCw,
  Sun,
  Tag,
  X,
} from "lucide-react";
import type { FurnitureKind, Property, RoomSpec } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { getFurnitureMeta } from "@/lib/furniture-catalog";
import {
  getFurniturePreviewUrl,
  getFurniturePreviewVersion,
  subscribeFurniturePreviews,
} from "@/lib/furniture-preview-cache";
import {
  BuildingScene,
  type EditorSceneConfig,
  type FloorFilter,
  type ViewMode,
} from "./BuildingScene";
import { CameraRig } from "./CameraRig";
import {
  createHtmlOverlayStore,
  HtmlOverlayContext,
  HtmlOverlayLayer,
} from "./SceneHtml";

export interface PlacingItemState {
  kind: FurnitureKind;
  rotationY: number;
  color?: string;
  scale: number;
}

interface BuildingEditorViewportProps {
  property: Property;
  selectedRoomId: string | null;
  selectedFurniture: { roomId: string; index: number } | null;
  placingItem: PlacingItemState | null;
  visibleFloor: FloorFilter;
  snapGrid: number;
  focusSignal: number;
  onVisibleFloorChange: (floor: FloorFilter) => void;
  onSelectRoom: (room: RoomSpec) => void;
  onSelectFurniture: (roomId: string, index: number) => void;
  onMoveFurniture: (roomId: string, index: number, x: number, z: number) => void;
  onMoveFurnitureEnd: () => void;
  onPlaceFurniture: (roomId: string, x: number, z: number, shiftKey: boolean) => void;
  onRotatePlacing: () => void;
  onCancelPlacing: () => void;
  onSnapGridChange: (snap: number) => void;
  onFocusSelectedRoom: () => void;
}

export function BuildingEditorViewport({
  property,
  selectedRoomId,
  selectedFurniture,
  placingItem,
  visibleFloor,
  snapGrid,
  focusSignal,
  onVisibleFloorChange,
  onSelectRoom,
  onSelectFurniture,
  onMoveFurniture,
  onMoveFurnitureEnd,
  onPlaceFurniture,
  onRotatePlacing,
  onCancelPlacing,
  onSnapGridChange,
  onFocusSelectedRoom,
}: BuildingEditorViewportProps) {
  const { locale, t } = useLocale();
  const previewVersion = useSyncExternalStore(
    subscribeFurniturePreviews,
    getFurniturePreviewVersion,
    () => 0
  );
  void previewVersion;
  const [viewMode, setViewMode] = useState<ViewMode>("dollhouse");
  const [cameraPreset, setCameraPreset] = useState<"iso" | "top">("iso");
  const [presetSignal, setPresetSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [lightingMode, setLightingMode] = useState<"day" | "evening">("day");
  const [showGrid, setShowGrid] = useState(true);
  const [showRoomBadges, setShowRoomBadges] = useState(true);
  const [isDraggingFurniture, setIsDraggingFurniture] = useState(false);
  const [overlayStore] = useState(() => createHtmlOverlayStore());

  const selectedRoom = useMemo(
    () => property.building.rooms.find((r) => r.id === selectedRoomId) ?? null,
    [property.building.rooms, selectedRoomId]
  );

  const activeWalkRoom = useMemo(() => {
    if (selectedRoom && !selectedRoom.isVoid) return selectedRoom;
    return property.building.rooms.find((r) => !r.isVoid) ?? null;
  }, [selectedRoom, property.building.rooms]);

  const floorOptions = useMemo(() => {
    const floors: { label: string; value: FloorFilter }[] = [
      { label: t.viewer.exterior, value: "all" },
    ];
    for (let f = property.building.floorCount - 1; f >= 0; f--) {
      floors.push({ label: t.viewer.floorCutaway(f + 1), value: f });
    }
    return floors;
  }, [property.building.floorCount, t.viewer]);

  const editorConfig: EditorSceneConfig = useMemo(
    () => ({
      active: true,
      selectedFurniture,
      placingItem,
      snapGrid,
      showGrid,
      showRoomBadges,
      onSelectFurniture,
      onMoveFurniture,
      onMoveFurnitureEnd,
      onPlaceFurniture,
      onDraggingChange: setIsDraggingFurniture,
    }),
    [
      selectedFurniture,
      placingItem,
      snapGrid,
      showGrid,
      showRoomBadges,
      onSelectFurniture,
      onMoveFurniture,
      onMoveFurnitureEnd,
      onPlaceFurniture,
    ]
  );

  const placingMeta = placingItem ? getFurnitureMeta(placingItem.kind) : null;
  const placingDeg = placingItem
    ? Math.round((((placingItem.rotationY * 180) / Math.PI) % 360 + 360) % 360)
    : 0;

  return (
    <div className="relative h-full w-full overflow-hidden border border-[#CFC7B9] bg-[#E8E2D7] select-none">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [14.5, 11.5, 16.5], fov: 46, near: 0.12, far: 160 }}
        gl={{ antialias: true }}
      >
        <color
          attach="background"
          args={[lightingMode === "day" ? "#e9e5dc" : "#151a24"]}
        />
        <fog
          attach="fog"
          args={[lightingMode === "day" ? "#e9e5dc" : "#151a24", 42, 98]}
        />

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
          shadow-camera-far={70}
          shadow-camera-left={-22}
          shadow-camera-right={22}
          shadow-camera-top={22}
          shadow-camera-bottom={-22}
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
            selectedRoomId={selectedRoomId}
            activeWalkRoomId={activeWalkRoom?.id ?? null}
            showStatusOverlay={false}
            lightingMode={lightingMode}
            onSelectRoom={onSelectRoom}
            onWalkToRoom={(room) => {
              onSelectRoom(room);
              setViewMode("walkthrough");
            }}
            editor={editorConfig}
          />
        </HtmlOverlayContext.Provider>

        {viewMode === "dollhouse" && (
          <ContactShadows
            position={[0, 0.01, 0]}
            opacity={lightingMode === "day" ? 0.3 : 0.5}
            scale={36}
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
          orbitEnabled={!isDraggingFurniture}
          cameraPreset={cameraPreset}
          presetSignal={presetSignal}
          autoFocusOnSelect={false}
          focusSignal={focusSignal}
        />
      </Canvas>

      <HtmlOverlayLayer store={overlayStore} />

      {/* Top-Left Camera Mode & Floor Cutaway Controls */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
        <div className="pointer-events-auto flex items-center border border-[#CFC7B9] bg-[#FAF8F4]/95 p-0.5 shadow-xs backdrop-blur-sm">
          <button
            type="button"
            onClick={() => {
              setViewMode("dollhouse");
              setCameraPreset("iso");
              setPresetSignal((n) => n + 1);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium transition ${
              viewMode === "dollhouse" && cameraPreset === "iso"
                ? "bg-[#191714] text-[#FAF8F4]"
                : "text-[#575148] hover:text-[#191714]"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            3D
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode("dollhouse");
              setCameraPreset("top");
              setPresetSignal((n) => n + 1);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium transition ${
              viewMode === "dollhouse" && cameraPreset === "top"
                ? "bg-[#191714] text-[#FAF8F4]"
                : "text-[#575148] hover:text-[#191714]"
            }`}
          >
            <MapIcon className="h-3.5 w-3.5" />
            {t.editor.topPlan}
          </button>
          <button
            type="button"
            onClick={() => {
              if (placingItem) onCancelPlacing();
              setViewMode("walkthrough");
            }}
            className={`flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium transition ${
              viewMode === "walkthrough"
                ? "bg-[#9E472A] text-[#FAF8F4]"
                : "text-[#575148] hover:text-[#191714]"
            }`}
          >
            <Footprints className="h-3.5 w-3.5" />
            {t.editor.walkPreview}
          </button>
        </div>

        {viewMode === "dollhouse" && (
          <div className="pointer-events-auto flex items-center gap-0.5 border border-[#CFC7B9] bg-[#FAF8F4]/95 p-0.5 shadow-xs backdrop-blur-sm">
            <Layers className="mx-1 h-3.5 w-3.5 text-[#7A7368]" />
            {floorOptions.map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => onVisibleFloorChange(opt.value)}
                className={`px-2 py-1 font-mono text-[11px] font-medium transition ${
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

      {/* Top-Right Editor Display Tools */}
      <div className="pointer-events-none absolute top-3 right-3 z-10 flex flex-wrap items-center justify-end gap-1.5">
        {viewMode === "dollhouse" && (
          <>
            <div className="pointer-events-auto flex items-center border border-[#CFC7B9] bg-[#FAF8F4]/95 p-0.5 font-mono text-[10px] shadow-xs backdrop-blur-sm">
              <span className="px-1.5 text-[#7A7368] uppercase">
                {t.editor.snapLabel}
              </span>
              {[
                { label: t.editor.snapOff, value: 0 },
                { label: "0.1m", value: 0.1 },
                { label: "0.25m", value: 0.25 },
                { label: "0.5m", value: 0.5 },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSnapGridChange(opt.value)}
                  className={`px-1.5 py-1 transition ${
                    snapGrid === opt.value
                      ? "bg-[#191714] text-[#FAF8F4]"
                      : "text-[#575148] hover:text-[#191714]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowGrid((v) => !v)}
              title={t.editor.toggleGrid}
              className={`pointer-events-auto flex h-7 w-7 items-center justify-center border shadow-xs backdrop-blur-sm transition ${
                showGrid
                  ? "border-[#234E3C] bg-[#EEF3F0]/95 text-[#1F4A39]"
                  : "border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#575148] hover:text-[#191714]"
              }`}
            >
              <Grid3x3 className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setShowRoomBadges((v) => !v)}
              title={t.editor.toggleLabels}
              className={`pointer-events-auto flex h-7 w-7 items-center justify-center border shadow-xs backdrop-blur-sm transition ${
                showRoomBadges
                  ? "border-[#234E3C] bg-[#EEF3F0]/95 text-[#1F4A39]"
                  : "border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#575148] hover:text-[#191714]"
              }`}
            >
              <Tag className="h-3.5 w-3.5" />
            </button>

            {selectedRoom && (
              <button
                type="button"
                onClick={onFocusSelectedRoom}
                title={t.editor.focusRoom}
                className="pointer-events-auto flex h-7 w-7 items-center justify-center border border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#191714] shadow-xs backdrop-blur-sm transition hover:border-[#9E472A] hover:text-[#9E472A]"
              >
                <Crosshair className="h-3.5 w-3.5" />
              </button>
            )}
          </>
        )}

        <button
          type="button"
          onClick={() =>
            setLightingMode((m) => (m === "day" ? "evening" : "day"))
          }
          title={t.viewer.lightingTitle}
          className="pointer-events-auto flex h-7 w-7 items-center justify-center border border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#191714] shadow-xs backdrop-blur-sm transition hover:bg-white"
        >
          {lightingMode === "day" ? (
            <Sun className="h-3.5 w-3.5 text-[#B87A24]" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-[#495F8C]" />
          )}
        </button>

        {viewMode === "dollhouse" && (
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            title={t.viewer.resetCameraTitle}
            className="pointer-events-auto flex h-7 w-7 items-center justify-center border border-[#CFC7B9] bg-[#FAF8F4]/95 text-[#191714] shadow-xs backdrop-blur-sm transition hover:bg-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Active Placement Mode Floating Banner */}
      {placingItem && placingMeta && viewMode === "dollhouse" && (
        <div className="pointer-events-auto absolute top-14 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 border border-[#234E3C] bg-[#191714]/95 px-3 py-1.5 text-xs text-[#FAF8F4] shadow-xl backdrop-blur-sm">
          {getFurniturePreviewUrl(placingItem.kind) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={getFurniturePreviewUrl(placingItem.kind)}
              alt={placingMeta.name[locale]}
              className="h-7 w-9 border border-white/20 bg-[#F3EFE7] object-cover"
            />
          )}
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#69B890]" />
          <span className="font-medium">
            {t.editor.placingBanner(placingMeta.name[locale])}
          </span>
          <span className="font-mono text-[10px] text-[#B8AFA0]">
            {placingDeg}°
          </span>
          <button
            type="button"
            onClick={onRotatePlacing}
            className="inline-flex items-center gap-1 border border-white/25 bg-white/10 px-2 py-0.5 font-mono text-[10px] transition hover:bg-[#9E472A]"
          >
            <RotateCw className="h-3 w-3" />
            R (90°)
          </button>
          <button
            type="button"
            onClick={onCancelPlacing}
            className="inline-flex items-center gap-1 border border-white/25 px-2 py-0.5 font-mono text-[10px] text-[#DDD6CA] transition hover:border-white hover:text-white"
          >
            <X className="h-3 w-3" />
            Esc
          </button>
        </div>
      )}

      {/* Bottom Interactive Hint Strip */}
      <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-10 flex items-center justify-between gap-2">
        <div className="pointer-events-auto border border-[#CFC7B9] bg-[#FAF8F4]/92 px-3 py-1.5 font-mono text-[10px] text-[#575148] shadow-xs backdrop-blur-sm">
          {viewMode === "walkthrough"
            ? t.viewer.walkthroughHint
            : placingItem
              ? t.editor.placingHint
              : t.editor.viewportHint}
        </div>
        {selectedRoom && viewMode === "dollhouse" && (
          <div className="pointer-events-auto hidden border border-[#CFC7B9] bg-[#FAF8F4]/92 px-2.5 py-1.5 font-mono text-[10px] text-[#191714] shadow-xs backdrop-blur-sm sm:block">
            {selectedRoom.code} · {selectedRoom.bounds.width.toFixed(1)}m ×{" "}
            {selectedRoom.bounds.depth.toFixed(1)}m ·{" "}
            {t.explorer.floorLabel(selectedRoom.floor + 1)}
          </div>
        )}
      </div>
    </div>
  );
}

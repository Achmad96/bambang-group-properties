"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  DoorOpen,
  Footprints,
  MapPin,
  MessageCircle,
} from "lucide-react";
import type { Property, RoomSpec } from "@/types/property";
import type { FloorFilter, ViewMode } from "@/components/three/BuildingScene";
import { useLocale } from "@/components/LocaleProvider";
import { localizeProperty } from "@/lib/i18n/property-copy";
import {
  buildWhatsAppUrl,
  formatIDR,
  getGenderMeta,
  getPropertyAvailabilitySummary,
  getStatusMeta,
} from "@/lib/format";

function ViewerLoadingState() {
  const { t } = useLocale();
  return (
    <div className="flex h-full w-full flex-col items-center justify-center border border-[#CFC7B9] bg-[#E8E2D7] text-[#575148]">
      <Box className="h-7 w-7 animate-pulse text-[#9E472A]" />
      <p className="mt-3 text-sm font-medium text-[#191714]">
        {t.explorer.loading3DTitle}
      </p>
      <p className="mt-1 text-xs text-[#625C53]">
        {t.explorer.loading3DSubtitle}
      </p>
    </div>
  );
}

const Property3DViewer = dynamic(
  () =>
    import("@/components/three/Property3DViewer").then(
      (mod) => mod.Property3DViewer
    ),
  {
    ssr: false,
    loading: () => <ViewerLoadingState />,
  }
);

interface PropertyExplorerClientProps {
  property: Property;
}

export function PropertyExplorerClient({
  property: rawProperty,
}: PropertyExplorerClientProps) {
  const { locale, t } = useLocale();

  const property = useMemo(
    () => localizeProperty(rawProperty, locale),
    [rawProperty, locale]
  );

  const navigableRooms = useMemo(
    () => property.building.rooms.filter((r) => !r.isVoid),
    [property.building.rooms]
  );

  const defaultRoomId = useMemo(() => {
    const firstAvailable = navigableRooms.find(
      (r) => r.rentable && r.status === "available"
    );
    if (firstAvailable) return firstAvailable.id;
    const living = navigableRooms.find((r) => r.category === "living");
    return living?.id ?? navigableRooms[0]?.id ?? null;
  }, [navigableRooms]);

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(
    defaultRoomId
  );
  const [viewMode, setViewMode] = useState<ViewMode>("dollhouse");
  const [visibleFloor, setVisibleFloor] = useState<FloorFilter>(
    property.type === "rented_house" ? "all" : 0
  );
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [directoryFloor, setDirectoryFloor] = useState<"all" | number>("all");

  const selectedRoom = useMemo(
    () =>
      navigableRooms.find((r) => r.id === selectedRoomId) ??
      navigableRooms[0] ??
      null,
    [navigableRooms, selectedRoomId]
  );

  const availability = getPropertyAvailabilitySummary(property);
  const genderMeta = getGenderMeta(property.genderTag, locale);

  const handleSelectRoom = (room: RoomSpec) => {
    setSelectedRoomId(room.id);
    setActivePhotoIdx(0);
    if (viewMode === "dollhouse" && visibleFloor !== "all") {
      setVisibleFloor(room.floor);
    }
  };

  const handleWalkIntoRoom = (room: RoomSpec) => {
    setSelectedRoomId(room.id);
    setActivePhotoIdx(0);
    setViewMode("walkthrough");
  };

  const roomPhotos = useMemo(() => {
    if (selectedRoom && selectedRoom.photos.length > 0) {
      return selectedRoom.photos;
    }
    return property.gallery;
  }, [selectedRoom, property.gallery]);

  const activeStatusMeta = getStatusMeta(
    property.type === "rented_house"
      ? (property.wholePropertyStatus ?? "available")
      : (selectedRoom?.status ?? "available"),
    locale
  );

  const directoryRooms = useMemo(() => {
    return navigableRooms.filter((r) =>
      directoryFloor === "all" ? true : r.floor === directoryFloor
    );
  }, [navigableRooms, directoryFloor]);

  const waHref = buildWhatsAppUrl(property, selectedRoom, locale);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb & Architectural Dossier Header */}
      <div className="mb-6 border-b border-[#DDD6CA] pb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#625C53] uppercase transition hover:text-[#191714]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.explorer.backToAll}
        </Link>

        <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {property.genderTag && (
                <span
                  className={`border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase ${genderMeta.badgeClass}`}
                >
                  {genderMeta.label}
                </span>
              )}
              <span
                className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase ${
                  availability.isAvailable
                    ? "border-[#BBD2C6] bg-[#EDF5F0] text-[#1E4B39]"
                    : "border-[#E3C7C3] bg-[#F9EFED] text-[#8E2F26]"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    availability.isAvailable ? "bg-[#236B4E]" : "bg-[#B64137]"
                  }`}
                />
                {property.type === "boarding_house"
                  ? t.explorer.roomsAvailable(
                      availability.availableUnits,
                      availability.totalUnits
                    )
                  : availability.isAvailable
                    ? t.explorer.wholeHouseAvailable
                    : t.explorer.wholeHouseLeased}
              </span>
            </div>

            <h1 className="mt-2.5 font-serif text-3xl leading-[1.08] text-[#191714] sm:text-5xl">
              {property.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#575148]">
              <MapPin className="h-4 w-4 shrink-0 text-[#9E472A]" />
              {property.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {property.mamikosUrl && (
              <a
                href={property.mamikosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-[#CFC7B9] bg-[#FAF8F4] px-4 py-2.5 text-xs font-medium text-[#191714] transition hover:border-[#234E3C] hover:text-[#234E3C]"
              >
                {t.explorer.viewOnMamikos}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                if (selectedRoom) handleWalkIntoRoom(selectedRoom);
              }}
              className="inline-flex items-center gap-1.5 bg-[#9E472A] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#853920]"
            >
              <Footprints className="h-3.5 w-3.5" />
              {t.explorer.walkInterior}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#234E3C] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#1B3D2F]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {t.explorer.whatsappOwner}
            </a>
          </div>
        </div>
      </div>

      {/* Interactive 3D Stage + Room Inspector Split */}
      <div className="grid gap-6 lg:grid-cols-[1fr_396px]">
        <div className="h-[520px] sm:h-[600px] lg:h-[680px]">
          <Property3DViewer
            property={property}
            selectedRoom={selectedRoom}
            viewMode={viewMode}
            visibleFloor={visibleFloor}
            onViewModeChange={setViewMode}
            onVisibleFloorChange={setVisibleFloor}
            onSelectRoom={handleSelectRoom}
            onWalkToRoom={handleWalkIntoRoom}
          />
        </div>

        {/* Right Room Inspector Panel */}
        <aside className="flex flex-col overflow-hidden border border-[#CFC7B9] bg-[#FAF8F4] lg:h-[680px]">
          {/* Room Switcher Strip */}
          <div className="border-b border-[#E5DED2] bg-[#EFEAE0]/70 p-3.5">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#625C53] uppercase">
              <span>{t.explorer.inspectRoomHeader(navigableRooms.length)}</span>
              <span>{t.explorer.clickToFocus}</span>
            </div>
            <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
              {navigableRooms.map((room) => {
                const isActive = selectedRoom?.id === room.id;
                const statusDot = room.rentable
                  ? getStatusMeta(room.status, locale).dotClass
                  : "bg-[#8C8478]";
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => handleSelectRoom(room)}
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
              {/* Room Photography */}
              <div className="relative overflow-hidden border border-[#E5DED2] bg-[#E8E2D7]">
                <img
                  src={roomPhotos[activePhotoIdx] ?? property.coverImage}
                  alt={selectedRoom.name}
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 bg-[#191714]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-[#FAF8F4]">
                  {t.explorer.floorLabel(selectedRoom.floor + 1)} ·{" "}
                  {selectedRoom.areaSqm} m²
                </span>
                {(selectedRoom.rentable ||
                  property.type === "rented_house") && (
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
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`shrink-0 overflow-hidden border-2 transition ${
                        idx === activePhotoIdx
                          ? "border-[#9E472A]"
                          : "border-transparent opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="h-11 w-16 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Room Title & Pricing */}
              <div className="mt-4">
                <h2 className="font-serif text-2xl leading-tight text-[#191714]">
                  {selectedRoom.name}
                </h2>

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
                        {selectedRoom.bounds.width.toFixed(1)}m ×{" "}
                        {selectedRoom.bounds.depth.toFixed(1)}m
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

                {/* Dimensions & Facilities */}
                <div className="mt-4">
                  <h3 className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
                    {t.explorer.featuresHeading}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="border border-[#D5CEC2] bg-[#F4F1EA] px-2 py-1 font-mono text-[11px] text-[#191714] tabular-nums">
                      {selectedRoom.bounds.width.toFixed(1)}m ×{" "}
                      {selectedRoom.bounds.depth.toFixed(1)}m (
                      {selectedRoom.areaSqm} m²)
                    </span>
                    {selectedRoom.facilities.map((f, i) => (
                      <span
                        key={i}
                        className="border border-[#E5DED2] bg-white px-2 py-1 text-[11px] text-[#4C473F]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto grid gap-2 pt-5">
                <button
                  type="button"
                  onClick={() => handleWalkIntoRoom(selectedRoom)}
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
      </div>

      {/* Full Room & Space Directory */}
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
              <button
                type="button"
                onClick={() => setDirectoryFloor("all")}
                className={`relative pb-2 text-xs font-medium transition ${
                  directoryFloor === "all"
                    ? "text-[#191714]"
                    : "text-[#625C53] hover:text-[#191714]"
                }`}
              >
                {t.explorer.allFloors}
                {directoryFloor === "all" && (
                  <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#191714]" />
                )}
              </button>
              {Array.from({ length: property.building.floorCount }).map(
                (_, f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setDirectoryFloor(f)}
                    className={`relative pb-2 text-xs font-medium transition ${
                      directoryFloor === f
                        ? "text-[#191714]"
                        : "text-[#625C53] hover:text-[#191714]"
                    }`}
                  >
                    {t.explorer.floorLabel(f + 1)}
                    {directoryFloor === f && (
                      <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#191714]" />
                    )}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {directoryRooms.map((room) => {
            const status = getStatusMeta(room.status, locale);
            const isSelected = selectedRoom?.id === room.id;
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
                        {room.code} · {t.explorer.floorLabel(room.floor + 1)} ·{" "}
                        {room.areaSqm} m²
                      </span>
                      <h3 className="mt-1 text-sm font-semibold text-[#191714]">
                        {room.name}
                      </h3>
                    </div>
                    {room.rentable ? (
                      <span
                        className={`shrink-0 border px-2 py-0.5 font-mono text-[10px] font-medium ${status.badgeClass}`}
                      >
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
                      onClick={() => {
                        handleSelectRoom(room);
                        setViewMode("dollhouse");
                        setVisibleFloor(room.floor);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="border border-[#CFC7B9] bg-transparent px-2.5 py-1 text-[11px] font-medium text-[#191714] transition hover:border-[#191714] hover:bg-white"
                    >
                      {t.explorer.inspectBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleWalkIntoRoom(room);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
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

      {/* Highlights, Rules & Location Map */}
      <section className="mt-12 grid gap-6 pb-16 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="border border-[#DDD6CA] bg-[#FAF8F4] p-6">
            <h3 className="font-serif text-2xl text-[#191714]">
              {t.explorer.highlightsHeading}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524C44]">
              {property.summary}
            </p>
            <ul className="mt-5 grid gap-3 border-t border-[#E6DFD3] pt-5 sm:grid-cols-2">
              {property.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3E3A34]"
                >
                  <span className="mt-2 h-px w-3 shrink-0 bg-[#9E472A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#DDD6CA] bg-[#FAF8F4] p-6">
            <h3 className="font-serif text-2xl text-[#191714]">
              {t.explorer.rulesHeading}
            </h3>
            <ul className="mt-4 divide-y divide-[#EAE3D7]">
              {property.rules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-baseline gap-3 py-2.5 text-xs leading-relaxed text-[#4C473F]"
                >
                  <span className="font-mono text-[10px] text-[#9E472A]">
                    0{idx + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden border border-[#DDD6CA] bg-[#FAF8F4] lg:col-span-5">
          <div className="border-b border-[#E5DED2] p-5">
            <h3 className="font-serif text-2xl text-[#191714]">
              {t.explorer.locationHeading}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#575148]">
              {property.address}
            </p>
          </div>
          <div className="min-h-72 flex-1 bg-[#E8E2D7]">
            <iframe
              title={t.explorer.mapTitle(property.name)}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                property.mapEmbedQuery
              )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="h-full min-h-72 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

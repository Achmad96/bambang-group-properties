"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Footprints, MapPin, MessageCircle } from "lucide-react";
import type { Property, RoomSpec } from "@/types/property";
import type { FloorFilter, ViewMode } from "@/components/three/BuildingScene";
import { useLocale } from "@/components/LocaleProvider";
import { ViewportLoadingState } from "@/components/ui/FormControls";
import { localizeProperty } from "@/lib/i18n/property-copy";
import { buildWhatsAppUrl, getGenderMeta, getPropertyAvailabilitySummary } from "@/lib/format";
import { RoomDirectorySection } from "./explorer/RoomDirectorySection";
import { RoomInspectorSidebar } from "./explorer/RoomInspectorSidebar";

const Property3DViewer = dynamic(
  () => import("@/components/three/Property3DViewer").then((mod) => mod.Property3DViewer),
  { ssr: false, loading: () => <ViewportLoadingState /> }
);

interface PropertyExplorerClientProps {
  property: Property;
}

export function PropertyExplorerClient({ property: rawProperty }: PropertyExplorerClientProps) {
  const { locale, t } = useLocale();

  const property = useMemo(() => localizeProperty(rawProperty, locale), [rawProperty, locale]);
  const navigableRooms = useMemo(
    () => property.building.rooms.filter((r) => !r.isVoid),
    [property.building.rooms]
  );

  const defaultRoom = useMemo(
    () =>
      navigableRooms.find((r) => r.rentable && r.status === "available") ??
      navigableRooms.find((r) => r.rentable) ??
      navigableRooms.find((r) => r.category === "living") ??
      navigableRooms[0] ??
      null,
    [navigableRooms]
  );

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(defaultRoom?.id ?? null);
  const [viewMode, setViewMode] = useState<ViewMode>("dollhouse");
  const [visibleFloor, setVisibleFloor] = useState<FloorFilter>(
    property.type === "rented_house" ? "all" : (defaultRoom?.floor ?? 0)
  );
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const selectedRoom = useMemo(
    () => navigableRooms.find((r) => r.id === selectedRoomId) ?? navigableRooms[0] ?? null,
    [navigableRooms, selectedRoomId]
  );

  const availability = getPropertyAvailabilitySummary(property);
  const genderMeta = getGenderMeta(property.genderTag, locale);
  const waHref = buildWhatsAppUrl(property, selectedRoom, locale);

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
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
                  ? t.explorer.roomsAvailable(availability.availableUnits, availability.totalUnits)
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

      <div className="grid gap-6 lg:grid-cols-[1fr_396px]">
        <div className="h-130 sm:h-150 lg:h-170">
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

        <RoomInspectorSidebar
          property={property}
          rooms={navigableRooms}
          selectedRoom={selectedRoom}
          activePhotoIdx={activePhotoIdx}
          waHref={waHref}
          onSelectRoom={handleSelectRoom}
          onSelectPhoto={setActivePhotoIdx}
          onWalkIntoRoom={handleWalkIntoRoom}
        />
      </div>

      <RoomDirectorySection
        property={property}
        rooms={navigableRooms}
        selectedRoomId={selectedRoom?.id ?? null}
        onInspectRoom={(room) => {
          handleSelectRoom(room);
          setViewMode("dollhouse");
          setVisibleFloor(room.floor);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onWalkIntoRoom={(room) => {
          handleWalkIntoRoom(room);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <section className="mt-12 grid gap-6 pb-16 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="border border-[#DDD6CA] bg-[#FAF8F4] p-6">
            <h3 className="font-serif text-2xl text-[#191714]">{t.explorer.highlightsHeading}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#524C44]">{property.summary}</p>
            <ul className="mt-5 grid gap-3 border-t border-[#E6DFD3] pt-5 sm:grid-cols-2">
              {property.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#3E3A34]">
                  <span className="mt-2 h-px w-3 shrink-0 bg-[#9E472A]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#DDD6CA] bg-[#FAF8F4] p-6">
            <h3 className="font-serif text-2xl text-[#191714]">{t.explorer.rulesHeading}</h3>
            <ul className="mt-4 divide-y divide-[#EAE3D7]">
              {property.rules.map((rule, idx) => (
                <li key={idx} className="flex items-baseline gap-3 py-2.5 text-xs leading-relaxed text-[#4C473F]">
                  <span className="font-mono text-[10px] text-[#9E472A]">0{idx + 1}</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden border border-[#DDD6CA] bg-[#FAF8F4] lg:col-span-5">
          <div className="border-b border-[#E5DED2] p-5">
            <h3 className="font-serif text-2xl text-[#191714]">{t.explorer.locationHeading}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#575148]">{property.address}</p>
          </div>
          <div className="min-h-72 flex-1 bg-[#E8E2D7]">
            <iframe
              title={t.explorer.mapTitle(property.name)}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(property.mapEmbedQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="h-full min-h-72 w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

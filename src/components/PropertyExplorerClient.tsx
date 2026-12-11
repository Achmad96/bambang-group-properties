"use client";

import React, { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowLeft,
  Box,
  Check,
  DoorOpen,
  ExternalLink,
  Footprints,
  MapPin,
  Maximize2,
  MessageCircle,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";
import type { Property, RoomSpec } from "@/types/property";
import type { FloorFilter, ViewMode } from "@/components/three/BuildingScene";
import {
  buildWhatsAppUrl,
  formatIDR,
  getGenderMeta,
  getPropertyAvailabilitySummary,
  getStatusMeta,
} from "@/lib/format";

const Property3DViewer = dynamic(
  () =>
    import("@/components/three/Property3DViewer").then(
      (mod) => mod.Property3DViewer
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-[#e3ddd2] bg-[#ece7de] text-stone-600">
        <Box className="h-8 w-8 animate-pulse text-[#b8643b]" />
        <p className="mt-3 text-sm font-semibold text-[#181a1f]">
          Loading Interactive 3D Building…
        </p>
        <p className="mt-1 text-xs text-stone-500">
          Preparing rooms, lighting, and interior walkthrough
        </p>
      </div>
    ),
  }
);

interface PropertyExplorerClientProps {
  property: Property;
}

export function PropertyExplorerClient({
  property,
}: PropertyExplorerClientProps) {
  const navigableRooms = useMemo(
    () => property.building.rooms.filter((r) => !r.isVoid),
    [property.building.rooms]
  );

  const defaultRoom = useMemo(() => {
    const firstAvailable = navigableRooms.find(
      (r) => r.rentable && r.status === "available"
    );
    if (firstAvailable) return firstAvailable;
    const living = navigableRooms.find((r) => r.category === "living");
    return living ?? navigableRooms[0] ?? null;
  }, [navigableRooms]);

  const [selectedRoom, setSelectedRoom] = useState<RoomSpec | null>(defaultRoom);
  const [viewMode, setViewMode] = useState<ViewMode>("dollhouse");
  const [visibleFloor, setVisibleFloor] = useState<FloorFilter>(
    property.type === "rented_house" ? "all" : 0
  );
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [directoryFloor, setDirectoryFloor] = useState<"all" | number>("all");

  const availability = getPropertyAvailabilitySummary(property);
  const genderMeta = getGenderMeta(property.genderTag);

  const handleSelectRoom = (room: RoomSpec) => {
    setSelectedRoom(room);
    setActivePhotoIdx(0);
    if (viewMode === "dollhouse" && visibleFloor !== "all") {
      setVisibleFloor(room.floor);
    }
  };

  const handleWalkIntoRoom = (room: RoomSpec) => {
    setSelectedRoom(room);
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
      : (selectedRoom?.status ?? "available")
  );

  const directoryRooms = useMemo(() => {
    return navigableRooms.filter((r) =>
      directoryFloor === "all" ? true : r.floor === directoryFloor
    );
  }, [navigableRooms, directoryFloor]);

  const waHref = buildWhatsAppUrl(property, selectedRoom);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Breadcrumb & Property Header */}
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 transition hover:text-[#181a1f]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to all properties
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <h1 className="font-serif text-3xl text-[#181a1f] sm:text-4xl">
              {property.name}
            </h1>
            {property.genderTag && (
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-semibold ${genderMeta.badgeClass}`}
              >
                <Users className="h-3 w-3" />
                {genderMeta.label}
              </span>
            )}
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                availability.isAvailable
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-rose-200 bg-rose-50 text-rose-800"
              }`}
            >
              {property.type === "boarding_house"
                ? `${availability.availableUnits} of ${availability.totalUnits} Rooms Available`
                : availability.isAvailable
                  ? "Available for Rent"
                  : "Currently Leased"}
            </span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-600">
            <MapPin className="h-4 w-4 text-[#b8643b]" />
            {property.address}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {property.mamikosUrl && (
            <a
              href={property.mamikosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd8cd] bg-white px-4 py-2 text-xs font-semibold text-stone-700 shadow-xs transition hover:border-emerald-600 hover:text-emerald-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View on Mamikos
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              if (selectedRoom) handleWalkIntoRoom(selectedRoom);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#b8643b] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#a35530]"
          >
            <Footprints className="h-3.5 w-3.5" />
            Walk Through Interior
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#246a4f] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1c553f]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Owner
          </a>
        </div>
      </div>

      {/* ===================== INTERACTIVE 3D + ROOM INSPECTOR SPLIT ===================== */}
      <div className="grid gap-5 lg:grid-cols-[1fr_390px]">
        {/* 3D Canvas Stage */}
        <div className="h-[520px] sm:h-[600px] lg:h-[670px]">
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

        {/* Right Room Inspector Drawer */}
        <aside className="flex flex-col overflow-hidden rounded-2xl border border-[#e3ddd2] bg-white shadow-sm lg:h-[670px]">
          {/* Quick Room Switcher Pills */}
          <div className="border-b border-[#efeae2] bg-[#faf8f4] p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                Inspect Room ({navigableRooms.length} Spaces)
              </span>
              <span className="text-[11px] text-stone-500">
                Click to focus in 3D
              </span>
            </div>
            <div className="mt-2.5 flex gap-1.5 overflow-x-auto pb-1">
              {navigableRooms.map((room) => {
                const isActive = selectedRoom?.id === room.id;
                const statusDot = room.rentable
                  ? getStatusMeta(room.status).dotClass
                  : "bg-stone-400";
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => handleSelectRoom(room)}
                    className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                      isActive
                        ? "border-[#181a1f] bg-[#181a1f] text-white"
                        : "border-[#e3ddd2] bg-white text-stone-700 hover:border-stone-400"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${statusDot}`} />
                    {room.code}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Room Content */}
          {selectedRoom && (
            <div className="flex flex-1 flex-col overflow-y-auto p-4">
              {/* Photo Gallery */}
              <div className="relative overflow-hidden rounded-xl bg-stone-100">
                <img
                  src={roomPhotos[activePhotoIdx] ?? property.coverImage}
                  alt={selectedRoom.name}
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Floor {selectedRoom.floor + 1} · {selectedRoom.areaSqm} m²
                </span>
                {(selectedRoom.rentable || property.type === "rented_house") && (
                  <span
                    className={`absolute top-2.5 right-2.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${activeStatusMeta.badgeClass}`}
                  >
                    {activeStatusMeta.label}
                  </span>
                )}
              </div>

              {roomPhotos.length > 1 && (
                <div className="mt-2 flex gap-2">
                  {roomPhotos.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`overflow-hidden rounded-lg border-2 transition ${
                        idx === activePhotoIdx
                          ? "border-[#b8643b]"
                          : "border-transparent opacity-70 hover:opacity-100"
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

              {/* Room Title & Rent */}
              <div className="mt-4">
                <h2 className="text-lg font-bold text-[#181a1f]">
                  {selectedRoom.name}
                </h2>

                {property.type === "boarding_house" && selectedRoom.rentable ? (
                  <div className="mt-2 flex items-baseline justify-between rounded-xl border border-[#ece6dc] bg-[#faf8f4] px-3.5 py-2.5">
                    <div>
                      <span className="block text-[11px] text-stone-500">
                        Monthly Rent
                      </span>
                      <span className="text-lg font-bold text-[#181a1f]">
                        {formatIDR(selectedRoom.monthlyRent)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] text-stone-500">
                        Security Deposit
                      </span>
                      <span className="text-xs font-semibold text-stone-700">
                        {formatIDR(selectedRoom.deposit)}
                      </span>
                    </div>
                  </div>
                ) : property.type === "rented_house" ? (
                  <div className="mt-2 flex items-baseline justify-between rounded-xl border border-[#ece6dc] bg-[#faf8f4] px-3.5 py-2.5">
                    <div>
                      <span className="block text-[11px] text-stone-500">
                        Whole House Rent
                      </span>
                      <span className="text-lg font-bold text-[#181a1f]">
                        {formatIDR(property.wholePropertyRent ?? 0)}
                        <span className="text-xs font-normal text-stone-500">
                          /mo
                        </span>
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] text-stone-500">
                        This Room
                      </span>
                      <span className="text-xs font-semibold text-stone-700">
                        {selectedRoom.bounds.width.toFixed(1)}m ×{" "}
                        {selectedRoom.bounds.depth.toFixed(1)}m
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="mt-1 text-xs font-medium text-[#246a4f]">
                    Shared resident space · Included with every suite
                  </p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {selectedRoom.description}
                </p>

                {/* Dimensions & Facilities */}
                <div className="mt-4">
                  <h3 className="text-[11px] font-bold tracking-wider text-stone-500 uppercase">
                    Features & Dimensions
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                      <Maximize2 className="h-3 w-3 text-stone-500" />
                      {selectedRoom.bounds.width.toFixed(1)}m ×{" "}
                      {selectedRoom.bounds.depth.toFixed(1)}m (
                      {selectedRoom.areaSqm} m²)
                    </span>
                    {selectedRoom.facilities.map((f, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#f3efe8] px-2.5 py-1 text-xs font-medium text-[#181a1f]"
                      >
                        <Check className="h-3 w-3 text-[#246a4f]" />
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#181a1f] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#b8643b]"
                >
                  <DoorOpen className="h-4 w-4" />
                  Step Inside & Walk Around {selectedRoom.code}
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <MessageCircle className="h-4 w-4" />
                  {property.type === "boarding_house" && selectedRoom.rentable
                    ? `Inquire About ${selectedRoom.code} on WhatsApp`
                    : `Inquire About ${property.name} on WhatsApp`}
                </a>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* ===================== FULL ROOM DIRECTORY ===================== */}
      <section className="mt-12">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#b8643b] uppercase">
              Room & Space Directory
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[#181a1f]">
              All Rooms in {property.name}
            </h2>
          </div>
          {property.building.floorCount > 1 && (
            <div className="flex items-center gap-1 rounded-full border border-[#e3ddd2] bg-white p-1">
              <button
                type="button"
                onClick={() => setDirectoryFloor("all")}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  directoryFloor === "all"
                    ? "bg-[#181a1f] text-white"
                    : "text-stone-600 hover:bg-stone-100"
                }`}
              >
                All Floors
              </button>
              {Array.from({ length: property.building.floorCount }).map(
                (_, f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setDirectoryFloor(f)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      directoryFloor === f
                        ? "bg-[#181a1f] text-white"
                        : "text-stone-600 hover:bg-stone-100"
                    }`}
                  >
                    Floor {f + 1}
                  </button>
                )
              )}
            </div>
          )}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {directoryRooms.map((room) => {
            const status = getStatusMeta(room.status);
            const isSelected = selectedRoom?.id === room.id;
            return (
              <div
                key={room.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isSelected
                    ? "border-[#b8643b] bg-[#fffaf6] shadow-sm"
                    : "border-[#e3ddd2] bg-white hover:border-stone-400"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                        Floor {room.floor + 1} · {room.areaSqm} m²
                      </span>
                      <h3 className="text-sm font-bold text-[#181a1f]">
                        {room.name}
                      </h3>
                    </div>
                    {room.rentable ? (
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${status.badgeClass}`}
                      >
                        {status.label}
                      </span>
                    ) : (
                      <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600">
                        {property.type === "boarding_house"
                          ? "Shared"
                          : "Interior"}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-600">
                    {room.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#f0ebe3] pt-3">
                  <span className="text-sm font-bold text-[#181a1f]">
                    {room.rentable
                      ? `${formatIDR(room.monthlyRent)}/mo`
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
                      className="rounded-full border border-[#dfd8cd] px-2.5 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-100"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleWalkIntoRoom(room);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="rounded-full bg-[#181a1f] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#b8643b]"
                    >
                      Walk In
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================== HIGHLIGHTS, RULES & LOCATION MAP ===================== */}
      <section className="mt-12 grid gap-6 pb-14 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-[#e3ddd2] bg-white p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#181a1f]">
              <Sparkles className="h-4 w-4 text-[#b8643b]" />
              Property Highlights
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {property.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-stone-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#246a4f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#e3ddd2] bg-white p-6">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#181a1f]">
              <ShieldAlert className="h-4 w-4 text-[#246a4f]" />
              House Rules & Lease Terms
            </h3>
            <ul className="mt-4 space-y-2">
              {property.rules.map((rule, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-stone-600"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#e3ddd2] bg-white lg:col-span-5">
          <div className="border-b border-[#efeae2] p-5">
            <h3 className="flex items-center gap-2 text-base font-bold text-[#181a1f]">
              <MapPin className="h-4 w-4 text-[#b8643b]" />
              Location & Neighborhood
            </h3>
            <p className="mt-1 text-sm text-stone-600">{property.address}</p>
          </div>
          <div className="h-72 w-full bg-stone-100">
            <iframe
              title={`${property.name} location map`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                property.mapEmbedQuery
              )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
              className="h-full w-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

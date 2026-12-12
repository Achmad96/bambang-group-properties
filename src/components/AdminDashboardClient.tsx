"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  CheckCircle2,
  LayoutList,
  LogOut,
  Pencil,
  Save,
  X,
} from "lucide-react";
import type { Property, RoomSpec, RoomStatus } from "@/types/property";
import { BuildingEditorClient } from "@/components/editor/BuildingEditorClient";
import { useLocale } from "@/components/LocaleProvider";
import {
  formatIDR,
  getPropertyAvailabilitySummary,
  getStatusMeta,
} from "@/lib/format";

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialProperties: Property[];
}

export function AdminDashboardClient({
  initialAuthenticated,
  initialProperties,
}: AdminDashboardClientProps) {
  const { locale, t } = useLocale();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [activePropId, setActivePropId] = useState<string>(
    initialProperties[0]?.id ?? ""
  );
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<"overview" | "editor">(
    "overview"
  );
  const [editorFocusRoomId, setEditorFocusRoomId] = useState<string | null>(
    null
  );

  const [editingRoom, setEditingRoom] = useState<RoomSpec | null>(null);
  const [roomForm, setRoomForm] = useState({
    name: "",
    status: "available" as RoomStatus,
    monthlyRent: 0,
    deposit: 0,
    areaSqm: 0,
    description: "",
    facilitiesText: "",
  });

  const activeProperty = useMemo(
    () => properties.find((p) => p.id === activePropId) ?? properties[0],
    [properties, activePropId]
  );

  const [propDraft, setPropDraft] = useState(() => ({
    whatsappNumber: activeProperty?.whatsappNumber ?? "",
    address: activeProperty?.address ?? "",
    district: activeProperty?.district ?? "",
    wholePropertyRent: activeProperty?.wholePropertyRent ?? 0,
    wholePropertyDeposit: activeProperty?.wholePropertyDeposit ?? 0,
    wholePropertyStatus: (activeProperty?.wholePropertyStatus ??
      "available") as RoomStatus,
  }));

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const selectPropertyTab = (prop: Property) => {
    setActivePropId(prop.id);
    setEditorFocusRoomId(null);
    setPropDraft({
      whatsappNumber: prop.whatsappNumber,
      address: prop.address,
      district: prop.district,
      wholePropertyRent: prop.wholePropertyRent ?? 0,
      wholePropertyDeposit: prop.wholePropertyDeposit ?? 0,
      wholePropertyStatus: prop.wholePropertyStatus ?? "available",
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        setAuthError(t.admin.invalidPasscode);
        return;
      }
      setAuthenticated(true);
      setPasscode("");
    } catch {
      setAuthError(t.admin.signInError);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleQuickRoomStatus = async (
    propertyId: string,
    roomId: string,
    status: RoomStatus
  ) => {
    setSavingId(roomId);
    try {
      const res = await fetch(
        `/api/admin/properties/${propertyId}/rooms/${roomId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );
      if (!res.ok) throw new Error("Failed to save");
      const data = (await res.json()) as { property: Property };
      setProperties((prev) =>
        prev.map((p) => (p.id === data.property.id ? data.property : p))
      );
      showToast(t.admin.toastRoomStatus);
    } catch {
      showToast(t.admin.toastRoomStatusErr);
    } finally {
      setSavingId(null);
    }
  };

  const openRoomEditor = (room: RoomSpec) => {
    setEditingRoom(room);
    setRoomForm({
      name: room.name,
      status: room.status,
      monthlyRent: room.monthlyRent,
      deposit: room.deposit,
      areaSqm: room.areaSqm,
      description: room.description,
      facilitiesText: room.facilities.join(", "),
    });
  };

  const handleSaveRoomDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProperty || !editingRoom) return;
    setSavingId(editingRoom.id);

    try {
      const facilities = roomForm.facilitiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const res = await fetch(
        `/api/admin/properties/${activeProperty.id}/rooms/${editingRoom.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: roomForm.name,
            status: roomForm.status,
            monthlyRent: Number(roomForm.monthlyRent),
            deposit: Number(roomForm.deposit),
            areaSqm: Number(roomForm.areaSqm),
            description: roomForm.description,
            facilities,
          }),
        }
      );
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { property: Property };
      setProperties((prev) =>
        prev.map((p) => (p.id === data.property.id ? data.property : p))
      );
      setEditingRoom(null);
      showToast(t.admin.toastRoomSaved(roomForm.name));
    } catch {
      showToast(t.admin.toastRoomSaveErr);
    } finally {
      setSavingId(null);
    }
  };

  const handleSavePropertySettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProperty) return;
    setSavingId(activeProperty.id);
    try {
      const res = await fetch(`/api/admin/properties/${activeProperty.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          whatsappNumber: propDraft.whatsappNumber,
          address: propDraft.address,
          district: propDraft.district,
          ...(activeProperty.type === "rented_house" && {
            wholePropertyRent: Number(propDraft.wholePropertyRent),
            wholePropertyDeposit: Number(propDraft.wholePropertyDeposit),
            wholePropertyStatus: propDraft.wholePropertyStatus,
          }),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { property: Property };
      setProperties((prev) =>
        prev.map((p) => (p.id === data.property.id ? data.property : p))
      );
      showToast(t.admin.toastPropSaved);
    } catch {
      showToast(t.admin.toastPropSaveErr);
    } finally {
      setSavingId(null);
    }
  };

  const kpis = useMemo(() => {
    let totalUnits = 0;
    let availableUnits = 0;
    for (const p of properties) {
      const s = getPropertyAvailabilitySummary(p);
      totalUnits += s.totalUnits;
      availableUnits += s.availableUnits;
    }
    const occupied = totalUnits - availableUnits;
    const occupancyPct =
      totalUnits > 0 ? Math.round((occupied / totalUnits) * 100) : 0;
    return {
      propertyCount: properties.length,
      totalUnits,
      availableUnits,
      occupancyPct,
    };
  }, [properties]);

  const inputClass =
    "mt-1.5 w-full border border-[#CFC7B9] bg-white px-3 py-2 text-sm text-[#191714] outline-none transition focus:border-[#191714]";

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
        <div className="w-full border border-[#CFC7B9] bg-[#FAF8F4] p-8">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E472A] uppercase">
            Bambang Group · Surabaya
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#191714]">
            {t.admin.loginHeading}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#575148]">
            {t.admin.loginSubtitle}
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="passcode"
                className="block font-mono text-[11px] tracking-wider text-[#4C473F] uppercase"
              >
                {t.admin.passcodeLabel}
              </label>
              <input
                id="passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder={t.admin.passcodePlaceholder}
                className={inputClass}
                required
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-[#8E2F26]">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[#191714] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F4] transition hover:bg-[#9E472A] disabled:opacity-60"
            >
              {authLoading ? t.admin.signingIn : t.admin.signIn}
            </button>
          </form>

          <div className="mt-6 border-t border-[#E5DED2] pt-4 text-xs leading-relaxed text-[#625C53]">
            <span>{t.admin.demoPasscodePrefix}</span>{" "}
            <code className="border border-[#DDD6CA] bg-white px-1.5 py-0.5 font-mono font-medium text-[#191714]">
              bambang2026
            </code>{" "}
            <span>{t.admin.demoPasscodeSuffix}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto px-4 py-8 sm:px-6 lg:px-8 ${
        workspaceMode === "editor" ? "max-w-[1580px]" : "max-w-7xl"
      }`}
    >
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 border border-white/15 bg-[#191714] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#69B890]" />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DDD6CA] pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#234E3C] uppercase">
            {t.admin.consoleEyebrow}
          </span>
          <h1 className="mt-1.5 font-serif text-3xl text-[#191714] sm:text-4xl">
            {t.admin.consoleHeading}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Workspace Switcher: Portfolio vs 3D Building Editor */}
          <div className="inline-flex items-center border border-[#CFC7B9] bg-[#FAF8F4] p-0.5">
            <button
              type="button"
              onClick={() => setWorkspaceMode("overview")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition ${
                workspaceMode === "overview"
                  ? "bg-[#191714] text-[#FAF8F4]"
                  : "text-[#575148] hover:text-[#191714]"
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              {t.editor.workspaceOverview}
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode("editor")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition ${
                workspaceMode === "editor"
                  ? "bg-[#9E472A] text-[#FAF8F4]"
                  : "text-[#575148] hover:text-[#191714]"
              }`}
            >
              <Box className="h-3.5 w-3.5" />
              {t.editor.workspace3DEditor}
            </button>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 border border-[#CFC7B9] bg-[#FAF8F4] px-4 py-2 text-xs font-medium text-[#191714] transition hover:border-[#8E2F26] hover:text-[#8E2F26]"
          >
            <LogOut className="h-3.5 w-3.5" />
            {t.admin.signOut}
          </button>
        </div>
      </div>

      {/* KPI Strip (shown in Overview workspace) */}
      {workspaceMode === "overview" && (
      <div className="mt-6 grid border border-[#DDD6CA] bg-[#FAF8F4] sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: t.admin.kpiProperties, value: kpis.propertyCount },
          { label: t.admin.kpiUnits, value: kpis.totalUnits },
          {
            label: t.admin.kpiAvailable,
            value: kpis.availableUnits,
            accent: "text-[#234E3C]",
          },
          {
            label: t.admin.kpiOccupancy,
            value: `${kpis.occupancyPct}%`,
            accent: "text-[#9E472A]",
          },
        ].map((card, i) => (
          <div
            key={card.label}
            className={`p-5 ${
              i > 0 ? "border-t border-[#E5DED2] sm:border-t-0 sm:border-l" : ""
            }`}
          >
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
              {card.label}
            </span>
            <p
              className={`mt-1.5 font-mono text-3xl font-medium tabular-nums ${card.accent ?? "text-[#191714]"}`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>
      )}

      {/* Property Switcher Tabs */}
      <div className={`${workspaceMode === "editor" ? "mt-5" : "mt-8"} flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD6CA]`}>
        <div className="flex flex-wrap gap-6">
          {properties.map((prop) => {
            const active = activeProperty?.id === prop.id;
            return (
              <button
                key={prop.id}
                type="button"
                onClick={() => selectPropertyTab(prop)}
                className={`relative pb-3 text-xs font-medium transition ${
                  active
                    ? "text-[#191714]"
                    : "text-[#625C53] hover:text-[#191714]"
                }`}
              >
                {prop.name}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#9E472A]" />
                )}
              </button>
            );
          })}
        </div>

        {activeProperty && (
          <Link
            href={`/properties/${activeProperty.slug}`}
            className="mb-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#9E472A] underline-offset-4 hover:underline"
          >
            {t.admin.openLive3D}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {activeProperty && workspaceMode === "editor" && (
        <BuildingEditorClient
          property={activeProperty}
          initialRoomId={editorFocusRoomId}
          onPropertySaved={(updated) => {
            setProperties((prev) =>
              prev.map((p) => (p.id === updated.id ? updated : p))
            );
          }}
          onNotify={showToast}
        />
      )}

      {activeProperty && workspaceMode === "overview" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Property Settings Form */}
          <form
            onSubmit={handleSavePropertySettings}
            className="border border-[#DDD6CA] bg-[#FAF8F4] p-6 lg:col-span-4"
          >
            <h2 className="font-serif text-2xl text-[#191714]">
              {t.admin.settingsHeading}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#625C53]">
              {t.admin.settingsSubtitle}
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.whatsappLabel}
                </label>
                <input
                  type="text"
                  value={propDraft.whatsappNumber}
                  onChange={(e) =>
                    setPropDraft((d) => ({
                      ...d,
                      whatsappNumber: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.districtLabel}
                </label>
                <input
                  type="text"
                  value={propDraft.district}
                  onChange={(e) =>
                    setPropDraft((d) => ({ ...d, district: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.addressLabel}
                </label>
                <input
                  type="text"
                  value={propDraft.address}
                  onChange={(e) =>
                    setPropDraft((d) => ({ ...d, address: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              {activeProperty.type === "rented_house" && (
                <>
                  <div>
                    <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                      {t.admin.leaseStatusLabel}
                    </label>
                    <select
                      value={propDraft.wholePropertyStatus}
                      onChange={(e) =>
                        setPropDraft((d) => ({
                          ...d,
                          wholePropertyStatus: e.target.value as RoomStatus,
                        }))
                      }
                      className={inputClass}
                    >
                      <option value="available">{t.status.available}</option>
                      <option value="occupied">{t.status.occupied}</option>
                      <option value="maintenance">
                        {t.status.maintenance}
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                        {t.admin.monthlyRentIdr}
                      </label>
                      <input
                        type="number"
                        value={propDraft.wholePropertyRent}
                        onChange={(e) =>
                          setPropDraft((d) => ({
                            ...d,
                            wholePropertyRent: Number(e.target.value),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                        {t.admin.depositIdr}
                      </label>
                      <input
                        type="number"
                        value={propDraft.wholePropertyDeposit}
                        onChange={(e) =>
                          setPropDraft((d) => ({
                            ...d,
                            wholePropertyDeposit: Number(e.target.value),
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={savingId === activeProperty.id}
                className="flex w-full items-center justify-center gap-2 bg-[#191714] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#9E472A] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                {savingId === activeProperty.id
                  ? t.admin.saving
                  : t.admin.saveSettings}
              </button>
            </div>
          </form>

          {/* Rooms & Spaces Table */}
          <div className="border border-[#DDD6CA] bg-[#FAF8F4] lg:col-span-8">
            <div className="border-b border-[#E5DED2] p-5">
              <h2 className="font-serif text-2xl text-[#191714]">
                {t.admin.roomsHeading(activeProperty.building.rooms.length)}
              </h2>
              <p className="mt-1 text-xs text-[#625C53]">
                {t.admin.roomsSubtitle}
              </p>
            </div>

            <div className="divide-y divide-[#EAE3D7]">
              {activeProperty.building.rooms.map((room) => {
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
                        <span className="text-sm font-semibold text-[#191714]">
                          {room.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#7A7368]">
                          · {t.explorer.floorLabel(room.floor + 1)} ·{" "}
                          {room.areaSqm} m²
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
                          {(
                            ["available", "occupied", "maintenance"] as const
                          ).map((st) => {
                            const active = room.status === st;
                            const label =
                              st === "available"
                                ? t.status.available
                                : st === "occupied"
                                  ? t.status.occupied
                                  : t.status.maintenanceShort;
                            return (
                              <button
                                key={st}
                                type="button"
                                disabled={savingId === room.id}
                                onClick={() =>
                                  handleQuickRoomStatus(
                                    activeProperty.id,
                                    room.id,
                                    st
                                  )
                                }
                                className={`px-2.5 py-1 text-[11px] font-medium transition ${
                                  active
                                    ? st === "available"
                                      ? "bg-[#234E3C] text-[#FAF8F4]"
                                      : st === "occupied"
                                        ? "bg-[#9E352B] text-[#FAF8F4]"
                                        : "bg-[#9A661B] text-[#FAF8F4]"
                                    : "text-[#575148] hover:text-[#191714]"
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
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
                          onClick={() => {
                            setEditorFocusRoomId(room.id);
                            setWorkspaceMode("editor");
                          }}
                          className="inline-flex items-center gap-1 border border-[#CFC7B9] bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-medium text-[#9E472A] transition hover:border-[#9E472A] hover:bg-[#9E472A] hover:text-[#FAF8F4]"
                        >
                          <Box className="h-3 w-3" />
                          {t.editor.edit3DRoomBtn}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => openRoomEditor(room)}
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
        </div>
      )}

      {/* Room Details Edit Modal */}
      {editingRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#191714]/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg border border-[#CFC7B9] bg-[#FAF8F4] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5DED2] pb-3">
              <div>
                <span className="font-mono text-[10px] tracking-[0.12em] text-[#9E472A] uppercase">
                  {t.admin.editingPrefix(editingRoom.code)}
                </span>
                <h3 className="font-serif text-2xl text-[#191714]">
                  {editingRoom.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingRoom(null)}
                className="border border-transparent p-1.5 text-[#625C53] hover:border-[#CFC7B9] hover:text-[#191714]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRoomDetails} className="mt-4 space-y-3.5">
              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.roomDisplayName}
                </label>
                <input
                  type="text"
                  value={roomForm.name}
                  onChange={(e) =>
                    setRoomForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className={inputClass}
                  required
                />
              </div>

              {editingRoom.rentable && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                      {t.admin.statusLabel}
                    </label>
                    <select
                      value={roomForm.status}
                      onChange={(e) =>
                        setRoomForm((f) => ({
                          ...f,
                          status: e.target.value as RoomStatus,
                        }))
                      }
                      className={inputClass}
                    >
                      <option value="available">{t.status.available}</option>
                      <option value="occupied">{t.status.occupied}</option>
                      <option value="maintenance">
                        {t.status.maintenance}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                      {t.admin.monthlyRentIdr}
                    </label>
                    <input
                      type="number"
                      value={roomForm.monthlyRent}
                      onChange={(e) =>
                        setRoomForm((f) => ({
                          ...f,
                          monthlyRent: Number(e.target.value),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                      {t.admin.depositIdr}
                    </label>
                    <input
                      type="number"
                      value={roomForm.deposit}
                      onChange={(e) =>
                        setRoomForm((f) => ({
                          ...f,
                          deposit: Number(e.target.value),
                        }))
                      }
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.areaLabel}
                </label>
                <input
                  type="number"
                  value={roomForm.areaSqm}
                  onChange={(e) =>
                    setRoomForm((f) => ({
                      ...f,
                      areaSqm: Number(e.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.descriptionLabel}
                </label>
                <textarea
                  rows={3}
                  value={roomForm.description}
                  onChange={(e) =>
                    setRoomForm((f) => ({ ...f, description: e.target.value }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] tracking-wider text-[#575148] uppercase">
                  {t.admin.facilitiesLabel}
                </label>
                <input
                  type="text"
                  value={roomForm.facilitiesText}
                  onChange={(e) =>
                    setRoomForm((f) => ({
                      ...f,
                      facilitiesText: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRoom(null)}
                  className="border border-[#CFC7B9] bg-white px-4 py-2 text-xs font-medium text-[#191714] hover:border-[#191714]"
                >
                  {t.admin.cancel}
                </button>
                <button
                  type="submit"
                  disabled={savingId === editingRoom.id}
                  className="inline-flex items-center gap-1.5 bg-[#191714] px-5 py-2 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#9E472A]"
                >
                  <Save className="h-3.5 w-3.5" />
                  {t.admin.saveChanges}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  KeyRound,
  LogOut,
  Pencil,
  Save,
  ShieldCheck,
  X,
} from "lucide-react";
import type { Property, RoomSpec, RoomStatus } from "@/types/property";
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

  // Room modal edit state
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

  // Property settings form synced with active property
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
        const data = (await res.json()) as { error?: string };
        setAuthError(data.error ?? "Invalid passcode");
        return;
      }
      setAuthenticated(true);
      setPasscode("");
    } catch {
      setAuthError("Could not sign in. Please try again.");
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
      showToast("Room status updated & synced to 3D viewer");
    } catch {
      showToast("Error updating room status");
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
      showToast(`Saved changes for ${roomForm.name}`);
    } catch {
      showToast("Failed to save room details");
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
      showToast("Property details updated");
    } catch {
      showToast("Failed to update property settings");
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

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
        <div className="w-full rounded-3xl border border-[#e3ddd2] bg-white p-8 shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#181a1f] text-[#e5a076]">
            <KeyRound className="h-6 w-6" />
          </div>
          <h1 className="mt-5 font-serif text-3xl text-[#181a1f]">
            Owner Admin Portal
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Update room availability, monthly rents, facilities, and WhatsApp
            contact settings—synced live to the 3D property models.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="passcode"
                className="block text-xs font-semibold text-stone-700"
              >
                Owner Passcode
              </label>
              <input
                id="passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="mt-1.5 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3.5 py-2.5 text-sm text-[#181a1f] outline-none focus:border-[#b8643b] focus:bg-white"
                required
              />
            </div>

            {authError && (
              <p className="text-xs font-medium text-rose-600">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-[#181a1f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b8643b] disabled:opacity-60"
            >
              {authLoading ? "Signing in…" : "Sign In to Dashboard"}
            </button>
          </form>

          <div className="mt-5 rounded-xl border border-amber-200/70 bg-amber-50/70 p-3 text-xs text-amber-900">
            <strong>Prototype demo passcode:</strong>{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold">
              bambang2026
            </code>{" "}
            (change anytime via <code>ADMIN_PASSCODE</code> in{" "}
            <code>.env.local</code>).
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-[#181a1f] px-4 py-2.5 text-xs font-semibold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#e7e2da] pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#246a4f] uppercase">
            <ShieldCheck className="h-4 w-4" />
            Owner Management Console
          </span>
          <h1 className="mt-1 font-serif text-3xl text-[#181a1f] sm:text-4xl">
            Bambang Group Portfolio
          </h1>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#dfd8cd] bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition hover:border-rose-300 hover:text-rose-700 sm:self-auto"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* KPI Row */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Properties", value: kpis.propertyCount },
          { label: "Rentable Units", value: kpis.totalUnits },
          {
            label: "Available Now",
            value: kpis.availableUnits,
            accent: "text-emerald-700",
          },
          {
            label: "Occupancy Rate",
            value: `${kpis.occupancyPct}%`,
            accent: "text-[#b8643b]",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-[#e3ddd2] bg-white p-5 shadow-xs"
          >
            <span className="text-xs font-medium text-stone-500">
              {card.label}
            </span>
            <p
              className={`mt-1 text-3xl font-bold ${card.accent ?? "text-[#181a1f]"}`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Property Switcher Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {properties.map((prop) => (
            <button
              key={prop.id}
              type="button"
              onClick={() => selectPropertyTab(prop)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeProperty?.id === prop.id
                  ? "border-[#181a1f] bg-[#181a1f] text-white"
                  : "border-[#e3ddd2] bg-white text-stone-700 hover:border-stone-400"
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              {prop.name}
            </button>
          ))}
        </div>

        {activeProperty && (
          <Link
            href={`/properties/${activeProperty.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b8643b] hover:underline"
          >
            Open Live 3D View
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {activeProperty && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Property Settings Form */}
          <form
            onSubmit={handleSavePropertySettings}
            className="rounded-2xl border border-[#e3ddd2] bg-white p-6 shadow-xs lg:col-span-4"
          >
            <h2 className="text-base font-bold text-[#181a1f]">
              Property Settings
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              Updates WhatsApp inquiry links and listing metadata immediately.
            </p>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  WhatsApp Number (digits with country code)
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
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  District / Area
                </label>
                <input
                  type="text"
                  value={propDraft.district}
                  onChange={(e) =>
                    setPropDraft((d) => ({ ...d, district: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Full Address
                </label>
                <input
                  type="text"
                  value={propDraft.address}
                  onChange={(e) =>
                    setPropDraft((d) => ({ ...d, address: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                />
              </div>

              {activeProperty.type === "rented_house" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Whole-House Lease Status
                    </label>
                    <select
                      value={propDraft.wholePropertyStatus}
                      onChange={(e) =>
                        setPropDraft((d) => ({
                          ...d,
                          wholePropertyStatus: e.target.value as RoomStatus,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                    >
                      <option value="available">Available</option>
                      <option value="occupied">Occupied</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">
                        Monthly Rent (IDR)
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
                        className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-stone-700">
                        Deposit (IDR)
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
                        className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={savingId === activeProperty.id}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#181a1f] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#b8643b] disabled:opacity-60"
              >
                <Save className="h-3.5 w-3.5" />
                {savingId === activeProperty.id
                  ? "Saving…"
                  : "Save Property Settings"}
              </button>
            </div>
          </form>

          {/* Rooms & Spaces Table */}
          <div className="overflow-hidden rounded-2xl border border-[#e3ddd2] bg-white shadow-xs lg:col-span-8">
            <div className="border-b border-[#efeae2] p-5">
              <h2 className="text-base font-bold text-[#181a1f]">
                Rooms & Availability ({activeProperty.building.rooms.length}{" "}
                spaces)
              </h2>
              <p className="mt-1 text-xs text-stone-500">
                Toggle room status in one click to immediately update 3D
                dollhouse badges and availability highlights.
              </p>
            </div>

            <div className="divide-y divide-[#f1ece4]">
              {activeProperty.building.rooms.map((room) => {
                const statusMeta = getStatusMeta(room.status);
                return (
                  <div
                    key={room.id}
                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] font-bold text-stone-700">
                          {room.code}
                        </span>
                        <span className="text-sm font-bold text-[#181a1f]">
                          {room.name}
                        </span>
                        <span className="text-xs text-stone-400">
                          · Floor {room.floor + 1} · {room.areaSqm} m²
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-stone-500">
                        {room.rentable
                          ? `${formatIDR(room.monthlyRent)} / month · Deposit ${formatIDR(room.deposit)}`
                          : "Shared / interior space"}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {room.rentable ? (
                        <div className="flex items-center rounded-full border border-[#e3ddd2] bg-[#faf8f4] p-0.5">
                          {(
                            ["available", "occupied", "maintenance"] as const
                          ).map((st) => {
                            const active = room.status === st;
                            const label =
                              st === "available"
                                ? "Available"
                                : st === "occupied"
                                  ? "Occupied"
                                  : "Maint.";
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
                                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                                  active
                                    ? st === "available"
                                      ? "bg-emerald-600 text-white"
                                      : st === "occupied"
                                        ? "bg-rose-600 text-white"
                                        : "bg-amber-600 text-white"
                                    : "text-stone-600 hover:text-stone-900"
                                }`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusMeta.badgeClass} opacity-60`}
                        >
                          Space
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => openRoomEditor(room)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#dfd8cd] bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:border-[#181a1f] hover:text-[#181a1f]"
                      >
                        <Pencil className="h-3 w-3" />
                        Edit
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[#e3ddd2] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#efeae2] pb-3">
              <div>
                <span className="text-[11px] font-bold tracking-wider text-stone-400 uppercase">
                  Editing {editingRoom.code}
                </span>
                <h3 className="text-lg font-bold text-[#181a1f]">
                  {editingRoom.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingRoom(null)}
                className="rounded-full p-1.5 text-stone-500 hover:bg-stone-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRoomDetails} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Room Display Name
                </label>
                <input
                  type="text"
                  value={roomForm.name}
                  onChange={(e) =>
                    setRoomForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                  required
                />
              </div>

              {editingRoom.rentable && (
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Status
                    </label>
                    <select
                      value={roomForm.status}
                      onChange={(e) =>
                        setRoomForm((f) => ({
                          ...f,
                          status: e.target.value as RoomStatus,
                        }))
                      }
                      className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-2.5 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                    >
                      <option value="available">Available</option>
                      <option value="occupied">Occupied</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Monthly Rent (IDR)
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
                      className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700">
                      Deposit (IDR)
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
                      className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Area (m²)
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
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={roomForm.description}
                  onChange={(e) =>
                    setRoomForm((f) => ({ ...f, description: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">
                  Facilities (comma-separated)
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
                  className="mt-1 w-full rounded-xl border border-[#dcd5c9] bg-[#faf8f4] px-3 py-2 text-sm outline-none focus:border-[#b8643b] focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRoom(null)}
                  className="rounded-xl border border-[#dcd5c9] px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingId === editingRoom.id}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#181a1f] px-5 py-2 text-xs font-semibold text-white hover:bg-[#b8643b]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

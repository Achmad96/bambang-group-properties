"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Box, CheckCircle2, LayoutList, LogOut } from "lucide-react";
import type { Property, RoomSpec, RoomStatus, RoomUpdatePayload } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { ViewportLoadingState } from "@/components/ui/FormControls";
import { getPropertyAvailabilitySummary } from "@/lib/format";
import { AdminLoginForm } from "./admin/AdminLoginForm";
import { AdminRoomsTable } from "./admin/AdminRoomsTable";
import {
  createPropertyDraft,
  PropertySettingsForm,
  type PropertyDraft,
} from "./admin/PropertySettingsForm";
import { RoomEditModal } from "./admin/RoomEditModal";

function EditorStudioLoading() {
  const { t } = useLocale();
  return (
    <div className="mt-5 h-150">
      <ViewportLoadingState subtitle={t.editor.loadingStudio} />
    </div>
  );
}

const BuildingEditorClient = dynamic(
  () => import("@/components/editor/BuildingEditorClient").then((mod) => mod.BuildingEditorClient),
  { ssr: false, loading: () => <EditorStudioLoading /> }
);

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialProperties: Property[];
}

export function AdminDashboardClient({
  initialAuthenticated,
  initialProperties,
}: AdminDashboardClientProps) {
  const { t } = useLocale();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [activePropId, setActivePropId] = useState<string>(initialProperties[0]?.id ?? "");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<"overview" | "editor">("overview");
  const [editorFocusRoomId, setEditorFocusRoomId] = useState<string | null>(null);
  const [editingRoom, setEditingRoom] = useState<RoomSpec | null>(null);

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const activeProperty = useMemo(
    () => properties.find((p) => p.id === activePropId) ?? properties[0],
    [properties, activePropId]
  );

  const [propDraft, setPropDraft] = useState<PropertyDraft>(() =>
    createPropertyDraft(activeProperty)
  );

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const replaceProperty = useCallback((updated: Property) => {
    setProperties((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  }, []);

  const selectPropertyTab = (prop: Property) => {
    setActivePropId(prop.id);
    setEditorFocusRoomId(null);
    setPropDraft(createPropertyDraft(prop));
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
      const res = await fetch(`/api/admin/properties/${propertyId}/rooms/${roomId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to save");
      const data = (await res.json()) as { property: Property };
      replaceProperty(data.property);
      showToast(t.admin.toastRoomStatus);
    } catch {
      showToast(t.admin.toastRoomStatusErr);
    } finally {
      setSavingId(null);
    }
  };

  const handleSaveRoomDetails = async (payload: RoomUpdatePayload) => {
    if (!activeProperty || !editingRoom) return;
    setSavingId(editingRoom.id);
    try {
      const res = await fetch(
        `/api/admin/properties/${activeProperty.id}/rooms/${editingRoom.id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      if (!res.ok) throw new Error("Failed");
      const data = (await res.json()) as { property: Property };
      replaceProperty(data.property);
      setEditingRoom(null);
      showToast(t.admin.toastRoomSaved(payload.name ?? editingRoom.name));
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
      replaceProperty(data.property);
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
    const occupancyPct =
      totalUnits > 0 ? Math.round(((totalUnits - availableUnits) / totalUnits) * 100) : 0;
    return {
      propertyCount: properties.length,
      totalUnits,
      availableUnits,
      occupancyPct,
    };
  }, [properties]);

  if (!authenticated) {
    return <AdminLoginForm onSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <div
      className={`mx-auto px-4 py-8 sm:px-6 lg:px-8 ${
        workspaceMode === "editor" ? "max-w-[1580px]" : "max-w-7xl"
      }`}
    >
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 border border-white/15 bg-[#191714] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] shadow-lg">
          <CheckCircle2 className="h-4 w-4 text-[#69B890]" />
          {toast}
        </div>
      )}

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

      {workspaceMode === "overview" && (
        <div className="mt-6 grid border border-[#DDD6CA] bg-[#FAF8F4] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: t.admin.kpiProperties, value: kpis.propertyCount },
            { label: t.admin.kpiUnits, value: kpis.totalUnits },
            { label: t.admin.kpiAvailable, value: kpis.availableUnits, accent: "text-[#234E3C]" },
            {
              label: t.admin.kpiOccupancy,
              value: `${kpis.occupancyPct}%`,
              accent: "text-[#9E472A]",
            },
          ].map((card, i) => (
            <div
              key={card.label}
              className={`p-5 ${i > 0 ? "border-t border-[#E5DED2] sm:border-t-0 sm:border-l" : ""}`}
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

      <div
        className={`${workspaceMode === "editor" ? "mt-5" : "mt-8"} flex flex-wrap items-center justify-between gap-4 border-b border-[#DDD6CA]`}
      >
        <div className="flex flex-wrap gap-6">
          {properties.map((prop) => {
            const active = activeProperty?.id === prop.id;
            return (
              <button
                key={prop.id}
                type="button"
                onClick={() => selectPropertyTab(prop)}
                className={`relative pb-3 text-xs font-medium transition ${
                  active ? "text-[#191714]" : "text-[#625C53] hover:text-[#191714]"
                }`}
              >
                {prop.name}
                {active && <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#9E472A]" />}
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
          onPropertySaved={replaceProperty}
          onNotify={showToast}
        />
      )}

      {activeProperty && workspaceMode === "overview" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <PropertySettingsForm
            property={activeProperty}
            draft={propDraft}
            saving={savingId === activeProperty.id}
            onChange={setPropDraft}
            onSubmit={handleSavePropertySettings}
          />
          <AdminRoomsTable
            property={activeProperty}
            savingId={savingId}
            onQuickStatus={handleQuickRoomStatus}
            onEdit3DRoom={(roomId) => {
              setEditorFocusRoomId(roomId);
              setWorkspaceMode("editor");
            }}
            onEditRoomDetails={setEditingRoom}
          />
        </div>
      )}

      {editingRoom && (
        <RoomEditModal
          key={editingRoom.id}
          room={editingRoom}
          saving={savingId === editingRoom.id}
          onClose={() => setEditingRoom(null)}
          onSave={handleSaveRoomDetails}
        />
      )}
    </div>
  );
}

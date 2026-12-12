"use client";

import React, { useState } from "react";
import { Save, X } from "lucide-react";
import type { RoomSpec, RoomStatus, RoomUpdatePayload } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { ADMIN_INPUT_CLASS, ADMIN_LABEL_CLASS, StatusSelect } from "@/components/ui/FormControls";

interface RoomEditModalProps {
  room: RoomSpec;
  saving: boolean;
  onClose: () => void;
  onSave: (payload: RoomUpdatePayload) => Promise<void>;
}

export function RoomEditModal({ room, saving, onClose, onSave }: RoomEditModalProps) {
  const { t } = useLocale();
  const [form, setForm] = useState({
    name: room.name,
    status: room.status as RoomStatus,
    monthlyRent: room.monthlyRent,
    deposit: room.deposit,
    areaSqm: room.areaSqm,
    description: room.description,
    facilitiesText: room.facilities.join(", "),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const facilities = form.facilitiesText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    await onSave({
      name: form.name,
      status: form.status,
      monthlyRent: Number(form.monthlyRent),
      deposit: Number(form.deposit),
      areaSqm: Number(form.areaSqm),
      description: form.description,
      facilities,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#191714]/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg border border-[#CFC7B9] bg-[#FAF8F4] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5DED2] pb-3">
          <div>
            <span className="font-mono text-[10px] tracking-[0.12em] text-[#9E472A] uppercase">
              {t.admin.editingPrefix(room.code)}
            </span>
            <h3 className="font-serif text-2xl text-[#191714]">{room.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="border border-transparent p-1.5 text-[#625C53] hover:border-[#CFC7B9] hover:text-[#191714]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className={ADMIN_LABEL_CLASS}>{t.admin.roomDisplayName}</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className={ADMIN_INPUT_CLASS}
              required
            />
          </div>

          {room.rentable && (
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className={ADMIN_LABEL_CLASS}>{t.admin.statusLabel}</label>
                <StatusSelect
                  value={form.status}
                  onChange={(status) => setForm((f) => ({ ...f, status }))}
                />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>{t.admin.monthlyRentIdr}</label>
                <input
                  type="number"
                  value={form.monthlyRent}
                  onChange={(e) => setForm((f) => ({ ...f, monthlyRent: Number(e.target.value) }))}
                  className={ADMIN_INPUT_CLASS}
                />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>{t.admin.depositIdr}</label>
                <input
                  type="number"
                  value={form.deposit}
                  onChange={(e) => setForm((f) => ({ ...f, deposit: Number(e.target.value) }))}
                  className={ADMIN_INPUT_CLASS}
                />
              </div>
            </div>
          )}

          <div>
            <label className={ADMIN_LABEL_CLASS}>{t.admin.areaLabel}</label>
            <input
              type="number"
              value={form.areaSqm}
              onChange={(e) => setForm((f) => ({ ...f, areaSqm: Number(e.target.value) }))}
              className={ADMIN_INPUT_CLASS}
            />
          </div>

          <div>
            <label className={ADMIN_LABEL_CLASS}>{t.admin.descriptionLabel}</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className={ADMIN_INPUT_CLASS}
            />
          </div>

          <div>
            <label className={ADMIN_LABEL_CLASS}>{t.admin.facilitiesLabel}</label>
            <input
              type="text"
              value={form.facilitiesText}
              onChange={(e) => setForm((f) => ({ ...f, facilitiesText: e.target.value }))}
              className={ADMIN_INPUT_CLASS}
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="border border-[#CFC7B9] bg-white px-4 py-2 text-xs font-medium text-[#191714] hover:border-[#191714]"
            >
              {t.admin.cancel}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 bg-[#191714] px-5 py-2 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#9E472A]"
            >
              <Save className="h-3.5 w-3.5" />
              {t.admin.saveChanges}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { Save } from "lucide-react";
import type { Property, RoomStatus } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { ADMIN_INPUT_CLASS, ADMIN_LABEL_CLASS, StatusSelect } from "@/components/ui/FormControls";

export interface PropertyDraft {
  whatsappNumber: string;
  address: string;
  district: string;
  wholePropertyRent: number;
  wholePropertyDeposit: number;
  wholePropertyStatus: RoomStatus;
}

export function createPropertyDraft(property?: Property): PropertyDraft {
  return {
    whatsappNumber: property?.whatsappNumber ?? "",
    address: property?.address ?? "",
    district: property?.district ?? "",
    wholePropertyRent: property?.wholePropertyRent ?? 0,
    wholePropertyDeposit: property?.wholePropertyDeposit ?? 0,
    wholePropertyStatus: property?.wholePropertyStatus ?? "available",
  };
}

interface PropertySettingsFormProps {
  property: Property;
  draft: PropertyDraft;
  saving: boolean;
  onChange: (updater: (prev: PropertyDraft) => PropertyDraft) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function PropertySettingsForm({
  property,
  draft,
  saving,
  onChange,
  onSubmit,
}: PropertySettingsFormProps) {
  const { t } = useLocale();

  return (
    <form onSubmit={onSubmit} className="border border-[#DDD6CA] bg-[#FAF8F4] p-6 lg:col-span-4">
      <h2 className="font-serif text-2xl text-[#191714]">{t.admin.settingsHeading}</h2>
      <p className="mt-1 text-xs leading-relaxed text-[#625C53]">{t.admin.settingsSubtitle}</p>

      <div className="mt-5 space-y-4">
        <div>
          <label className={ADMIN_LABEL_CLASS}>{t.admin.whatsappLabel}</label>
          <input
            type="text"
            value={draft.whatsappNumber}
            onChange={(e) => onChange((d) => ({ ...d, whatsappNumber: e.target.value }))}
            className={ADMIN_INPUT_CLASS}
          />
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>{t.admin.districtLabel}</label>
          <input
            type="text"
            value={draft.district}
            onChange={(e) => onChange((d) => ({ ...d, district: e.target.value }))}
            className={ADMIN_INPUT_CLASS}
          />
        </div>

        <div>
          <label className={ADMIN_LABEL_CLASS}>{t.admin.addressLabel}</label>
          <input
            type="text"
            value={draft.address}
            onChange={(e) => onChange((d) => ({ ...d, address: e.target.value }))}
            className={ADMIN_INPUT_CLASS}
          />
        </div>

        {property.type === "rented_house" && (
          <>
            <div>
              <label className={ADMIN_LABEL_CLASS}>{t.admin.leaseStatusLabel}</label>
              <StatusSelect
                value={draft.wholePropertyStatus}
                onChange={(wholePropertyStatus) => onChange((d) => ({ ...d, wholePropertyStatus }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={ADMIN_LABEL_CLASS}>{t.admin.monthlyRentIdr}</label>
                <input
                  type="number"
                  value={draft.wholePropertyRent}
                  onChange={(e) =>
                    onChange((d) => ({ ...d, wholePropertyRent: Number(e.target.value) }))
                  }
                  className={ADMIN_INPUT_CLASS}
                />
              </div>
              <div>
                <label className={ADMIN_LABEL_CLASS}>{t.admin.depositIdr}</label>
                <input
                  type="number"
                  value={draft.wholePropertyDeposit}
                  onChange={(e) =>
                    onChange((d) => ({ ...d, wholePropertyDeposit: Number(e.target.value) }))
                  }
                  className={ADMIN_INPUT_CLASS}
                />
              </div>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={saving}
          className="flex w-full items-center justify-center gap-2 bg-[#191714] px-4 py-2.5 text-xs font-medium text-[#FAF8F4] transition hover:bg-[#9E472A] disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? t.admin.saving : t.admin.saveSettings}
        </button>
      </div>
    </form>
  );
}

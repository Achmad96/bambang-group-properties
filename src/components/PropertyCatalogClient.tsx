"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { KostGender, Property } from "@/types/property";
import { useLocale } from "@/components/LocaleProvider";
import { localizeProperty } from "@/lib/i18n/property-copy";
import {
  buildWhatsAppUrl,
  formatIDR,
  getGenderMeta,
  getPropertyAvailabilitySummary,
} from "@/lib/format";

interface PropertyCatalogClientProps {
  properties: Property[];
}

export function PropertyCatalogClient({
  properties,
}: PropertyCatalogClientProps) {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<"all" | KostGender>("all");

  const localizedProperties = useMemo(
    () => properties.map((p) => localizeProperty(p, locale)),
    [properties, locale]
  );

  const filtered = useMemo(() => {
    if (filter === "all") return localizedProperties;
    return localizedProperties.filter((p) => p.genderTag === filter);
  }, [localizedProperties, filter]);

  const filterTabs: { label: string; value: "all" | KostGender }[] = [
    { label: t.catalog.filterAll, value: "all" },
    { label: t.catalog.filterCampur, value: "campur" },
    { label: t.catalog.filterPutri, value: "putri" },
    { label: t.catalog.filterPutra, value: "putra" },
  ];

  return (
    <section
      id="properties"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      {/* Editorial Section Masthead */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#DDD6CA] pb-6 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#9E472A] uppercase">
            <span>{t.catalog.sectionIndex}</span>
            <span className="h-px w-6 bg-[#9E472A]/60" />
            <span>{t.catalog.eyebrow}</span>
          </div>
          <h2 className="mt-2.5 font-serif text-3xl leading-[1.1] tracking-tight text-[#191714] sm:text-4xl">
            {t.catalog.heading}
          </h2>
        </div>

        {/* Clean Architectural Filter Bar */}
        <div className="flex flex-wrap items-center gap-5 border-b border-transparent">
          {filterTabs.map((tab) => {
            const active = filter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setFilter(tab.value)}
                className={`relative pb-1.5 text-xs font-medium tracking-wide transition ${
                  active
                    ? "text-[#191714]"
                    : "text-[#625C53] hover:text-[#191714]"
                }`}
              >
                {tab.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#191714]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Property Dossier Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 border border-[#DDD6CA] bg-[#FAF8F4] px-6 py-12 text-center">
          <p className="text-sm text-[#625C53]">{t.catalog.emptyState}</p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="mt-4 border border-[#191714] px-4 py-2 text-xs font-medium text-[#191714] transition hover:bg-[#191714] hover:text-[#FAF8F4]"
          >
            {t.catalog.resetFilter}
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property, index) => {
            const summary = getPropertyAvailabilitySummary(property);
            const waUrl = buildWhatsAppUrl(property, null, locale);
            const genderMeta = getGenderMeta(property.genderTag, locale);
            const availabilityText =
              property.type === "boarding_house"
                ? t.catalog.unitsOpen(summary.availableUnits, summary.totalUnits)
                : summary.isAvailable
                  ? t.catalog.houseAvailable
                  : t.catalog.houseLeased;

            return (
              <article
                key={property.id}
                className="group flex flex-col border border-[#DDD6CA] bg-[#FAF8F4] transition-colors hover:border-[#B8AFA0]"
              >
                {/* Top Index & Category Strip */}
                <div className="flex items-center justify-between border-b border-[#E8E2D7] px-5 py-3">
                  <span className="font-mono text-[11px] text-[#625C53]">
                    0{index + 1} · {property.district}
                  </span>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide uppercase ${genderMeta.badgeClass}`}
                  >
                    {genderMeta.label}
                  </span>
                </div>

                {/* Unobstructed Site Photography */}
                <Link
                  href={`/properties/${property.slug}`}
                  className="block overflow-hidden bg-[#E5DFD3]"
                >
                  <img
                    src={property.coverImage}
                    alt={property.name}
                    className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                {/* Dossier Content */}
                <div className="flex flex-1 flex-col p-5">
                  <Link href={`/properties/${property.slug}`}>
                    <h3 className="font-serif text-[26px] leading-[1.15] text-[#191714] transition-colors group-hover:text-[#9E472A]">
                      {property.name}
                    </h3>
                  </Link>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#575148]">
                    {property.tagline}
                  </p>

                  {/* Spec Strip: Monthly Rate + Live Status */}
                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#E6DFD3] py-3.5">
                    <div>
                      <span className="block font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                        {t.catalog.monthlyRate}
                      </span>
                      <span className="mt-0.5 block font-mono text-[15px] font-semibold text-[#191714] tabular-nums">
                        {formatIDR(summary.startingRent, locale)}
                        <span className="text-[11px] font-normal text-[#625C53]">
                          {t.catalog.perMonthShort}
                        </span>
                      </span>
                    </div>
                    <div className="border-l border-[#E6DFD3] pl-3">
                      <span className="block font-mono text-[10px] tracking-wider text-[#7A7368] uppercase">
                        {t.catalog.availabilityLabel}
                      </span>
                      <span className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#191714]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            summary.isAvailable
                              ? "bg-[#236B4E]"
                              : "bg-[#B64137]"
                          }`}
                        />
                        {availabilityText}
                      </span>
                    </div>
                  </div>

                  {/* Concise Highlights */}
                  <ul className="mt-4 space-y-2">
                    {property.highlights.slice(0, 3).map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4C473F]"
                      >
                        <span className="mt-2 h-px w-2.5 shrink-0 bg-[#9E472A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Actions */}
                  <div className="mt-auto pt-6">
                    <div className="grid grid-cols-[1fr_auto] gap-2">
                      <Link
                        href={`/properties/${property.slug}`}
                        className="inline-flex items-center justify-center gap-1.5 bg-[#191714] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F4] transition hover:bg-[#9E472A]"
                      >
                        {t.catalog.view3D}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 border border-[#C5D1CC] bg-[#EEF3F0] px-3.5 py-2.5 text-xs font-medium text-[#1F4A39] transition hover:border-[#234E3C] hover:bg-[#E2ECE6]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {t.catalog.whatsapp}
                      </a>
                    </div>

                    {property.mamikosUrl && (
                      <div className="mt-3 flex justify-end">
                        <a
                          href={property.mamikosUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] text-[#625C53] underline-offset-4 transition hover:text-[#234E3C] hover:underline"
                        >
                          {t.catalog.mamikos}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

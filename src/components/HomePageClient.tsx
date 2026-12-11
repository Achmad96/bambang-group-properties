"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { Property } from "@/types/property";
import { Navbar } from "@/components/Navbar";
import { PropertyCatalogClient } from "@/components/PropertyCatalogClient";
import { useLocale } from "@/components/LocaleProvider";
import { localizeProperty } from "@/lib/i18n/property-copy";
import { formatIDR, getPropertyAvailabilitySummary } from "@/lib/format";

interface HomePageClientProps {
  properties: Property[];
}

export function HomePageClient({ properties }: HomePageClientProps) {
  const { locale, t } = useLocale();

  const localizedProperties = useMemo(
    () => properties.map((p) => localizeProperty(p, locale)),
    [properties, locale]
  );

  const totalAvailableUnits = useMemo(
    () =>
      properties.reduce(
        (sum, p) => sum + getPropertyAvailabilitySummary(p).availableUnits,
        0
      ),
    [properties]
  );

  const totalSpaces = useMemo(
    () =>
      properties.reduce(
        (sum, p) => sum + p.building.rooms.filter((r) => !r.isVoid).length,
        0
      ),
    [properties]
  );

  const featuredProperty = localizedProperties[0];
  const secondaryProperties = localizedProperties.slice(1, 3);
  const featuredSummary = featuredProperty
    ? getPropertyAvailabilitySummary(featuredProperty)
    : null;

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#191714]">
      <Navbar activePath="/" />

      {/* Editorial Architectural Masthead */}
      <section className="border-b border-[#DDD6CA]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Metadata Hairline Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DED2] py-3.5 font-mono text-[11px] tracking-[0.12em] text-[#625C53] uppercase">
            <span>{t.hero.eyebrow}</span>
            <span className="inline-flex items-center gap-2 text-[#191714]">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  totalAvailableUnits > 0 ? "bg-[#236B4E]" : "bg-[#B64137]"
                }`}
              />
              {t.hero.availabilityStrip(totalAvailableUnits)}
            </span>
          </div>

          {/* Main Asymmetric Spread */}
          <div className="grid gap-10 py-12 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-16">
            {/* Left Copy & Architectural Index */}
            <div className="flex flex-col lg:col-span-6 lg:pr-4">
              <h1 className="font-serif text-[42px] leading-[1.04] tracking-[-0.015em] text-[#191714] sm:text-[54px] lg:text-[60px]">
                {t.hero.headline}
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-[#524C44]">
                {t.hero.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#properties"
                  className="inline-flex items-center gap-2 bg-[#191714] px-6 py-3 text-xs font-medium tracking-wide text-[#FAF8F4] transition hover:bg-[#9E472A]"
                >
                  {t.hero.primaryCta}
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
                {featuredProperty && (
                  <Link
                    href={`/properties/${featuredProperty.slug}`}
                    className="inline-flex items-center gap-2 border border-[#191714] bg-transparent px-6 py-3 text-xs font-medium tracking-wide text-[#191714] transition hover:bg-[#191714] hover:text-[#FAF8F4]"
                  >
                    {t.hero.secondaryCta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>

              {/* Tabular Architectural Metrics */}
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-[#DDD6CA] pt-6">
                <div>
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
                    {t.hero.statProperties}
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-[#191714] tabular-nums">
                    {String(properties.length).padStart(2, "0")}
                  </dd>
                </div>
                <div className="border-l border-[#E5DED2] pl-5">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
                    {t.hero.statOpenUnits}
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-[#234E3C] tabular-nums">
                    {String(totalAvailableUnits).padStart(2, "0")}
                  </dd>
                </div>
                <div className="border-l border-[#E5DED2] pl-5">
                  <dt className="font-mono text-[10px] tracking-[0.12em] text-[#7A7368] uppercase">
                    {t.hero.statRooms}
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-medium text-[#191714] tabular-nums">
                    {String(totalSpaces).padStart(2, "0")}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Real-Photography Architectural Frame */}
            <div className="lg:col-span-6">
              {featuredProperty && featuredSummary && (
                <div className="border border-[#CFC7B9] bg-[#FAF8F4] p-2.5">
                  <Link
                    href={`/properties/${featuredProperty.slug}`}
                    className="group block overflow-hidden bg-[#E5DFD3]"
                  >
                    <img
                      src={featuredProperty.coverImage}
                      alt={featuredProperty.name}
                      className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD3] px-1 pt-2.5">
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.12em] text-[#9E472A] uppercase">
                        {t.hero.featuredCaptionLabel}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold text-[#191714]">
                        {featuredProperty.name}
                      </p>
                      <p className="text-xs text-[#625C53]">
                        {featuredProperty.address}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-sm font-semibold text-[#191714] tabular-nums">
                        {formatIDR(featuredSummary.startingRent, locale)}
                        <span className="text-[11px] font-normal text-[#625C53]">
                          {" "}
                          {t.hero.featuredRentSuffix}
                        </span>
                      </span>
                      <Link
                        href={`/properties/${featuredProperty.slug}`}
                        className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#9E472A] underline-offset-4 hover:underline"
                      >
                        {t.hero.viewListing}
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Secondary Real Site Thumbnails */}
              {secondaryProperties.length > 0 && (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {secondaryProperties.map((prop) => {
                    const sum = getPropertyAvailabilitySummary(prop);
                    return (
                      <Link
                        key={prop.id}
                        href={`/properties/${prop.slug}`}
                        className="group flex items-center gap-3 border border-[#DDD6CA] bg-[#FAF8F4] p-2 transition hover:border-[#9E472A]"
                      >
                        <img
                          src={prop.coverImage}
                          alt={prop.name}
                          className="h-16 w-20 shrink-0 object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#191714] group-hover:text-[#9E472A]">
                            {prop.name}
                          </p>
                          <p className="mt-0.5 truncate text-[11px] text-[#625C53]">
                            {prop.district}
                          </p>
                          <p className="mt-1 font-mono text-[11px] font-medium text-[#191714] tabular-nums">
                            {formatIDR(sum.startingRent, locale)}
                            {t.catalog.perMonthShort}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Property Dossier Grid */}
      <PropertyCatalogClient properties={properties} />

      {/* Editorial Guide: Before You Visit (No AI-slop icon cards) */}
      <section className="border-t border-[#DDD6CA] bg-[#ECE7DD]/70 py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] text-[#234E3C] uppercase">
              <span>{t.guide.sectionIndex}</span>
              <span className="h-px w-6 bg-[#234E3C]/60" />
              <span>{t.guide.eyebrow}</span>
            </div>
            <h2 className="mt-2.5 font-serif text-3xl leading-[1.12] text-[#191714] sm:text-4xl">
              {t.guide.heading}
            </h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#524C44]">
              {t.guide.lead}
            </p>
            <p className="mt-5 border-l-2 border-[#9E472A] pl-3.5 text-xs leading-relaxed text-[#625C53]">
              {t.guide.districtsNote}
            </p>
          </div>

          <div className="divide-y divide-[#D6CEC0] border-y border-[#D6CEC0] lg:col-span-7">
            {t.guide.steps.map((step) => (
              <div
                key={step.number}
                className="grid gap-3 py-6 sm:grid-cols-[56px_1fr] sm:items-baseline"
              >
                <span className="font-mono text-xs font-medium text-[#9E472A]">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[#191714]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#575148]">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Footer */}
      <footer className="border-t border-[#DDD6CA] bg-[#F4F1EA]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 border-b border-[#E5DED2] pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl text-[#191714]">Bambang Group</p>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#625C53]">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A7368] uppercase">
                {t.footer.propertiesHeading}
              </p>
              <ul className="mt-3 space-y-2 text-xs text-[#4C473F]">
                {localizedProperties.map((prop) => (
                  <li key={prop.id}>
                    <Link
                      href={`/properties/${prop.slug}`}
                      className="transition hover:text-[#9E472A]"
                    >
                      {prop.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[10px] tracking-[0.14em] text-[#7A7368] uppercase">
                {t.footer.managementHeading}
              </p>
              <div className="mt-3 flex flex-col items-start gap-2 text-xs">
                <Link
                  href="/admin"
                  className="text-[#191714] underline-offset-4 transition hover:text-[#9E472A] hover:underline"
                >
                  {t.footer.ownerPortal}
                </Link>
                <span className="text-[#625C53]">
                  Sukolilo · Wonokromo, Surabaya
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 pt-6 font-mono text-[11px] text-[#7A7368] sm:flex-row sm:items-center">
            <p>{t.footer.copyright(new Date().getFullYear())}</p>
            <p>ID / EN</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

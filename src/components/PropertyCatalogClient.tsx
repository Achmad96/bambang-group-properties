"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Home,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import type { Property, PropertyType } from "@/types/property";
import {
  buildWhatsAppUrl,
  formatIDR,
  getPropertyAvailabilitySummary,
} from "@/lib/format";

interface PropertyCatalogClientProps {
  properties: Property[];
}

export function PropertyCatalogClient({
  properties,
}: PropertyCatalogClientProps) {
  const [filter, setFilter] = useState<"all" | PropertyType>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return properties;
    return properties.filter((p) => p.type === filter);
  }, [properties, filter]);

  return (
    <section id="properties" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#e7e2da] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-[#b8643b] uppercase">
            Featured Portfolio
          </p>
          <h2 className="mt-1 font-serif text-3xl text-[#181a1f] sm:text-4xl">
            Inspect Every Room Before You Visit
          </h2>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#e3ddd2] bg-white p-1">
          {[
            { label: "All Properties", value: "all" as const },
            { label: "Boarding Houses", value: "boarding_house" as const },
            { label: "Rented Houses", value: "rented_house" as const },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFilter(tab.value)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === tab.value
                  ? "bg-[#181a1f] text-white"
                  : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Property Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {filtered.map((property) => {
          const summary = getPropertyAvailabilitySummary(property);
          const waUrl = buildWhatsAppUrl(property);
          const roomCount = property.building.rooms.filter(
            (r) => r.category === "bedroom"
          ).length;

          return (
            <article
              key={property.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#e3ddd2] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              {/* Cover Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                <img
                  src={property.coverImage}
                  alt={property.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-[#181a1f] backdrop-blur-md">
                    {property.type === "boarding_house" ? (
                      <>
                        <Users className="h-3.5 w-3.5 text-[#b8643b]" />
                        Boarding House
                      </>
                    ) : (
                      <>
                        <Home className="h-3.5 w-3.5 text-[#246a4f]" />
                        Rented House
                      </>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#181a1f]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    <Box className="h-3.5 w-3.5 text-[#e5a076]" />
                    Interactive 3D
                  </span>
                </div>

                {/* Live Availability Pill */}
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <h3 className="font-serif text-3xl leading-tight">
                      {property.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-stone-200">
                      <MapPin className="h-3.5 w-3.5" />
                      {property.district}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                      summary.isAvailable
                        ? "bg-emerald-500 text-white"
                        : "bg-rose-500 text-white"
                    }`}
                  >
                    {property.type === "boarding_house"
                      ? `${summary.availableUnits} of ${summary.totalUnits} Rooms Available`
                      : summary.isAvailable
                        ? "Available Now"
                        : "Currently Leased"}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-sm font-medium text-[#181a1f]">
                    {property.tagline}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">
                    {property.summary}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {property.highlights.slice(0, 4).map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-stone-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#246a4f]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & Actions */}
                <div className="mt-6 flex flex-col gap-3 border-t border-[#efeae2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="block text-[11px] font-medium tracking-wider text-stone-500 uppercase">
                      {property.type === "boarding_house"
                        ? `Starting from · ${roomCount} suites`
                        : `Whole house · ${roomCount} bedrooms`}
                    </span>
                    <span className="text-xl font-bold text-[#181a1f]">
                      {formatIDR(summary.startingRent)}
                      <span className="text-xs font-normal text-stone-500">
                        {" "}
                        / month
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <Link
                      href={`/properties/${property.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#181a1f] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#b8643b]"
                    >
                      Explore in 3D
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

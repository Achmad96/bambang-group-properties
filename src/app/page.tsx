import Link from "next/link";
import {
  ArrowRight,
  Box,
  Footprints,
  Layers,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PropertyCatalogClient } from "@/components/PropertyCatalogClient";
import { getAllProperties } from "@/lib/property-store";
import { getPropertyAvailabilitySummary } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const properties = await getAllProperties();
  const totalAvailableUnits = properties.reduce(
    (sum, p) => sum + getPropertyAvailabilitySummary(p).availableUnits,
    0
  );
  const totalSpaces = properties.reduce(
    (sum, p) => sum + p.building.rooms.length,
    0
  );

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#181a1f]">
      <Navbar activePath="/" />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#e7e2da] bg-[#181a1f] text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 25%, #b8643b 0%, transparent 45%), radial-gradient(circle at 82% 75%, #246a4f 0%, transparent 45%)",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#f1c3a5] backdrop-blur-sm">
              <Box className="h-3.5 w-3.5" />
              Surabaya Kost Portfolio · Sukolilo & Wonokromo
            </div>
            <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-tight sm:text-6xl">
              Walk through our Surabaya boarding houses—room by room, in 3D.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300">
              Explore Kost Harmoni Tipe Mezzanine in Sukolilo and Kost Achmad
              Raihan (Tipe AC & Non-AC) in Wonokromo. Inspect mezzanine lofts,
              en-suite layouts, live room availability, and walk inside before
              booking.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/properties/kost-harmoni-mezzanine-sukolilo"
                className="inline-flex items-center gap-2 rounded-full bg-[#b8643b] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[#ca7246]"
              >
                Tour Harmoni Mezzanine 3D
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/properties/kost-achmad-raihan-ac-wonokromo"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Tour Achmad Raihan (Wonokromo)
              </Link>
            </div>

            {/* Quick Live Stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6">
              <div>
                <span className="block text-2xl font-bold text-white">
                  {properties.length}
                </span>
                <span className="text-xs text-stone-400">3D Modeled Sites</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-emerald-400">
                  {totalAvailableUnits}
                </span>
                <span className="text-xs text-stone-400">Units Open Now</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-[#f1c3a5]">
                  {totalSpaces}
                </span>
                <span className="text-xs text-stone-400">Walkable Spaces</span>
              </div>
            </div>
          </div>

          {/* Right Preview Collage */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-3 shadow-2xl backdrop-blur-md">
              <img
                src="/images/boarding-exterior.jpg"
                alt="Bambang Residence exterior"
                className="aspect-[16/11] w-full rounded-2xl object-cover"
              />
              <div className="mt-3 grid grid-cols-2 gap-3">
                <img
                  src="/images/boarding-room.jpg"
                  alt="Furnished boarding suite interior"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
                <img
                  src="/images/rented-exterior.jpg"
                  alt="Villa Bambang rented house"
                  className="aspect-[16/10] w-full rounded-xl object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-white/10 px-3.5 py-2.5 text-xs">
                <span className="font-medium text-stone-200">
                  Live sync with Owner Admin availability
                </span>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1 font-semibold text-[#f1c3a5] hover:underline"
                >
                  Manage
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Property Portfolio */}
      <PropertyCatalogClient properties={properties} />

      {/* How the 3D Virtual Experience Works */}
      <section className="border-t border-[#e7e2da] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#246a4f] uppercase">
              Interactive Architecture
            </p>
            <h2 className="mt-1 font-serif text-3xl text-[#181a1f] sm:text-4xl">
              Built for Transparent, Zero-Surprise House Hunting
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#ece6dc] bg-[#faf8f4] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#181a1f] text-[#e5a076]">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#181a1f]">
                1. Floor-by-Floor 3D Cutaway
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Lift the roof or slice between floors to see exact room sizes,
                window orientation, furniture layout, and real-time color-coded
                availability.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ece6dc] bg-[#faf8f4] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#b8643b] text-white">
                <Footprints className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#181a1f]">
                2. Step Inside & Walk Room to Room
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Drop into eye-level walkthrough mode inside any room. Drag to
                look 360°, tap glowing doorway rings or press WASD to walk
                across hallways, balconies, and stairs.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ece6dc] bg-[#faf8f4] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#246a4f] text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#181a1f]">
                3. One-Tap Room Inquiry on WhatsApp
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Found the room you like? Tap WhatsApp directly from the room
                inspector with the exact property, room number, and monthly rate
                pre-filled.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e7e2da] bg-[#f8f6f2] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Bambang Group Properties. Interactive
            3D Residential Showcase.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-medium text-stone-700 hover:text-[#b8643b]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Owner Portal
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

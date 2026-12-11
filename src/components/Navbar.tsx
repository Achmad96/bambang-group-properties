"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useLocale } from "@/components/LocaleProvider";

interface NavbarProps {
  activePath?: string;
}

export function Navbar({ activePath = "/" }: NavbarProps) {
  const { locale, setLocale, t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.allProperties },
    {
      href: "/properties/kost-harmoni-mezzanine-sukolilo",
      label: t.nav.harmoni,
    },
    {
      href: "/properties/kost-achmad-raihan-ac-wonokromo",
      label: t.nav.raihanAc,
    },
    {
      href: "/properties/kost-achmad-raihan-non-ac-wonokromo",
      label: t.nav.raihanNonAc,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD6CA] bg-[#F4F1EA]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Typographic Architectural Wordmark */}
        <Link
          href="/"
          className="group flex items-baseline gap-3 text-[#191714]"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-serif text-[22px] tracking-tight sm:text-2xl">
            Bambang Group
          </span>
          <span className="hidden h-3.5 w-px bg-[#C7BEB0] sm:inline-block" />
          <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#625C53] uppercase sm:inline-block">
            {t.nav.brandSubtitle}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden h-full items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative flex h-full items-center text-[13px] transition ${
                  active
                    ? "font-semibold text-[#191714]"
                    : "font-medium text-[#625C53] hover:text-[#191714]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#9E472A]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Language Switcher + Owner Link */}
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center border border-[#CFC7B9] bg-[#FAF8F4] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`px-2 py-1 tracking-wider transition ${
                locale === "id"
                  ? "bg-[#191714] font-semibold text-[#FAF8F4]"
                  : "text-[#625C53] hover:text-[#191714]"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`px-2 py-1 tracking-wider transition ${
                locale === "en"
                  ? "bg-[#191714] font-semibold text-[#FAF8F4]"
                  : "text-[#625C53] hover:text-[#191714]"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/admin"
            className={`hidden border px-3 py-1.5 text-xs font-medium transition sm:inline-flex ${
              activePath === "/admin"
                ? "border-[#191714] bg-[#191714] text-[#FAF8F4]"
                : "border-[#CFC7B9] bg-transparent text-[#191714] hover:border-[#191714] hover:bg-[#FAF8F4]"
            }`}
          >
            {t.nav.ownerPortal}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#CFC7B9] bg-[#FAF8F4] text-[#191714] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DDD6CA] bg-[#FAF8F4] px-4 py-4 lg:hidden">
          <nav className="flex flex-col divide-y divide-[#EAE3D7]">
            {navItems.map((item) => {
              const active = activePath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm ${
                    active
                      ? "font-semibold text-[#9E472A]"
                      : "font-medium text-[#191714]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm font-medium text-[#625C53]"
            >
              {t.nav.ownerPortal}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

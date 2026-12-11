"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { useLocale } from "@/components/LocaleProvider";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#191714]">
      <Navbar />
      <main className="mx-auto flex max-w-xl flex-col items-start px-4 py-24 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.14em] text-[#9E472A] uppercase">
          {t.notFound.code}
        </p>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-[#191714] sm:text-5xl">
          {t.notFound.heading}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#575148]">
          {t.notFound.body}
        </p>
        <Link
          href="/"
          className="mt-8 bg-[#191714] px-6 py-3 text-xs font-medium tracking-wide text-[#FAF8F4] transition hover:bg-[#9E472A]"
        >
          {t.notFound.cta}
        </Link>
      </main>
    </div>
  );
}

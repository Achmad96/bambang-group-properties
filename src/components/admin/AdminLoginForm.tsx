"use client";

import React, { useState } from "react";
import { useLocale } from "@/components/LocaleProvider";
import { ADMIN_INPUT_CLASS } from "@/components/ui/FormControls";

interface AdminLoginFormProps {
  onSuccess: () => void;
}

export function AdminLoginForm({ onSuccess }: AdminLoginFormProps) {
  const { t } = useLocale();
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        setError(t.admin.invalidPasscode);
        return;
      }
      setPasscode("");
      onSuccess();
    } catch {
      setError(t.admin.signInError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full border border-[#CFC7B9] bg-[#FAF8F4] p-8">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[#9E472A] uppercase">
          Bambang Group · Surabaya
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#191714]">{t.admin.loginHeading}</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#575148]">{t.admin.loginSubtitle}</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="passcode"
              className="block font-mono text-[11px] tracking-wider text-[#4C473F] uppercase"
            >
              {t.admin.passcodeLabel}
            </label>
            <input
              id="passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={t.admin.passcodePlaceholder}
              className={ADMIN_INPUT_CLASS}
              required
            />
          </div>

          {error && <p className="text-xs font-medium text-[#8E2F26]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#191714] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF8F4] transition hover:bg-[#9E472A] disabled:opacity-60"
          >
            {loading ? t.admin.signingIn : t.admin.signIn}
          </button>
        </form>

        <div className="mt-6 border-t border-[#E5DED2] pt-4 text-xs leading-relaxed text-[#625C53]">
          <span>{t.admin.demoPasscodePrefix}</span>{" "}
          <code className="border border-[#DDD6CA] bg-white px-1.5 py-0.5 font-mono font-medium text-[#191714]">
            bambang2026
          </code>{" "}
          <span>{t.admin.demoPasscodeSuffix}</span>
        </div>
      </div>
    </div>
  );
}

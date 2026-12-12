import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const ADMIN_COOKIE = "bg_admin_session";
const EXPECTED_TOKEN = "bg-authenticated-owner";

export function getAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE || "bambang2026";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === EXPECTED_TOKEN;
}

export async function requireAdminAuth(): Promise<NextResponse | null> {
  if (await isAdminAuthenticated()) return null;
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export function getAdminCookieConfig() {
  return {
    name: ADMIN_COOKIE,
    value: EXPECTED_TOKEN,
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}

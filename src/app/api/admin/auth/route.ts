import { NextResponse } from "next/server";
import {
  getAdminCookieConfig,
  getAdminPasscode,
  isAdminAuthenticated,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { passcode?: string };
    const expected = getAdminPasscode();

    if (!body.passcode || body.passcode !== expected) {
      return NextResponse.json(
        { error: "Invalid owner passcode" },
        { status: 401 }
      );
    }

    const response = NextResponse.json({ authenticated: true });
    response.cookies.set(getAdminCookieConfig());
    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set({
    name: getAdminCookieConfig().name,
    value: "",
    path: "/",
    maxAge: 0,
  });
  return response;
}

import { NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/admin-auth";
import { sanitizeBuilding } from "@/lib/building-sanitizer";
import { resetPropertyBuilding, updatePropertyBuilding } from "@/lib/property-store";
import type { BuildingUpdatePayload } from "@/types/property";

export const dynamic = "force-dynamic";

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdminAuth();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const payload = (await request.json()) as BuildingUpdatePayload;
    const sanitized = sanitizeBuilding(payload.building);
    if (!sanitized) {
      return NextResponse.json({ error: "Invalid building specification" }, { status: 400 });
    }

    const updated = await updatePropertyBuilding(id, sanitized);
    if (!updated) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 });
    }
    return NextResponse.json({ property: updated });
  } catch (error) {
    console.error("Failed to save building:", error);
    return NextResponse.json({ error: "Failed to save building" }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdminAuth();
  if (unauthorized) return unauthorized;

  try {
    const { id } = await context.params;
    const body = (await request.json()) as { action?: string };
    if (body.action !== "reset") {
      return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
    }

    const updated = await resetPropertyBuilding(id);
    if (!updated) {
      return NextResponse.json({ error: "Property seed not found" }, { status: 404 });
    }
    return NextResponse.json({ property: updated });
  } catch (error) {
    console.error("Failed to reset building:", error);
    return NextResponse.json({ error: "Failed to reset building" }, { status: 500 });
  }
}

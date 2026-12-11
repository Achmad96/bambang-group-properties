import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { updateRoom } from "@/lib/property-store";
import type { RoomUpdatePayload } from "@/types/property";

export const dynamic = "force-dynamic";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string; roomId: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, roomId } = await context.params;
    const payload = (await request.json()) as RoomUpdatePayload;
    const result = await updateRoom(id, roomId, payload);
    if (!result) {
      return NextResponse.json(
        { error: "Property or room not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to update room:", error);
    return NextResponse.json(
      { error: "Failed to update room" },
      { status: 500 }
    );
  }
}

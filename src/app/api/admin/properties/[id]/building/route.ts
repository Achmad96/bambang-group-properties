import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  resetPropertyBuilding,
  updatePropertyBuilding,
} from "@/lib/property-store";
import type { BuildingSpec, BuildingUpdatePayload, RoomSpec } from "@/types/property";

export const dynamic = "force-dynamic";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

function sanitizeBuilding(raw: BuildingSpec): BuildingSpec | null {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.rooms)) {
    return null;
  }

  const floorCount = Math.round(clamp(Number(raw.floorCount), 1, 4));
  const floorHeight = Number(clamp(Number(raw.floorHeight), 2.2, 5.0).toFixed(2));
  const lotWidth = Number(clamp(Number(raw.lotWidth), 4, 40).toFixed(2));
  const lotDepth = Number(clamp(Number(raw.lotDepth), 4, 40).toFixed(2));

  const rooms: RoomSpec[] = raw.rooms
    .filter((r) => r && typeof r.id === "string" && r.bounds)
    .map((room) => {
      const width = Number(clamp(Number(room.bounds.width), 1.0, 24).toFixed(2));
      const depth = Number(clamp(Number(room.bounds.depth), 1.0, 24).toFixed(2));
      const x = Number(clamp(Number(room.bounds.x), -20, 20).toFixed(2));
      const z = Number(clamp(Number(room.bounds.z), -20, 20).toFixed(2));
      const floor = Math.round(clamp(Number(room.floor), 0, floorCount - 1));

      const furniture = Array.isArray(room.furniture)
        ? room.furniture
            .filter((item) => item && typeof item.kind === "string")
            .map((item) => ({
              kind: item.kind,
              x: Number(clamp(Number(item.x), -15, 15).toFixed(3)),
              z: Number(clamp(Number(item.z), -15, 15).toFixed(3)),
              ...(item.rotationY !== undefined && Number.isFinite(Number(item.rotationY))
                ? { rotationY: Number(Number(item.rotationY).toFixed(4)) }
                : {}),
              ...(typeof item.color === "string" && item.color.trim().length > 0
                ? { color: item.color.trim() }
                : {}),
              ...(item.scale !== undefined && Number.isFinite(Number(item.scale))
                ? { scale: Number(clamp(Number(item.scale), 0.35, 2.5).toFixed(2)) }
                : {}),
            }))
        : [];

      const openings = Array.isArray(room.openings)
        ? room.openings
            .filter((o) => o && typeof o.side === "string" && typeof o.type === "string")
            .map((o) => ({
              ...o,
              offset: Number(clamp(Number(o.offset), -12, 12).toFixed(2)),
              width: Number(clamp(Number(o.width), 0.3, 12).toFixed(2)),
              ...(o.height !== undefined
                ? { height: Number(clamp(Number(o.height), 0.3, floorHeight).toFixed(2)) }
                : {}),
              ...(o.sillHeight !== undefined
                ? { sillHeight: Number(clamp(Number(o.sillHeight), 0, floorHeight - 0.3).toFixed(2)) }
                : {}),
            }))
        : [];

      const walkPoint =
        room.walkPoint &&
        Number.isFinite(Number(room.walkPoint.x)) &&
        Number.isFinite(Number(room.walkPoint.z))
          ? {
              x: Number(room.walkPoint.x),
              z: Number(room.walkPoint.z),
              lookAtX: Number.isFinite(Number(room.walkPoint.lookAtX))
                ? Number(room.walkPoint.lookAtX)
                : x,
              lookAtZ: Number.isFinite(Number(room.walkPoint.lookAtZ))
                ? Number(room.walkPoint.lookAtZ)
                : z - 1,
            }
          : {
              x,
              z: z + Math.min(0.6, depth * 0.25),
              lookAtX: x,
              lookAtZ: z - Math.min(0.8, depth * 0.25),
            };

      return {
        ...room,
        code: String(room.code || "RM").slice(0, 20),
        name: String(room.name || "Ruang Baru").slice(0, 120),
        floor,
        monthlyRent: Math.max(0, Number(room.monthlyRent) || 0),
        deposit: Math.max(0, Number(room.deposit) || 0),
        areaSqm: Math.max(1, Number(room.areaSqm) || Math.round(width * depth)),
        bounds: { x, z, width, depth },
        openings,
        furniture,
        walkPoint,
        facilities: Array.isArray(room.facilities) ? room.facilities : [],
        photos: Array.isArray(room.photos) ? room.photos : [],
        connectedRoomIds: Array.isArray(room.connectedRoomIds)
          ? room.connectedRoomIds
          : [],
      };
    });

  const stairs = Array.isArray(raw.stairs)
    ? raw.stairs
        .filter((s) => s && typeof s.direction === "string")
        .map((s) => ({
          ...s,
          fromFloor: Math.round(clamp(Number(s.fromFloor), 0, Math.max(0, floorCount - 1))),
          toFloor: Math.round(clamp(Number(s.toFloor), 0, Math.max(0, floorCount - 1))),
          x: Number(clamp(Number(s.x), -20, 20).toFixed(2)),
          z: Number(clamp(Number(s.z), -20, 20).toFixed(2)),
          width: Number(clamp(Number(s.width), 0.5, 4).toFixed(2)),
          depth: Number(clamp(Number(s.depth), 0.8, 8).toFixed(2)),
        }))
    : [];

  const roofBounds = raw.roofBounds
    ? {
        x: Number(clamp(Number(raw.roofBounds.x), -20, 20).toFixed(2)),
        z: Number(clamp(Number(raw.roofBounds.z), -20, 20).toFixed(2)),
        width: Number(clamp(Number(raw.roofBounds.width), 2, 36).toFixed(2)),
        depth: Number(clamp(Number(raw.roofBounds.depth), 2, 36).toFixed(2)),
      }
    : { x: 0, z: 0, width: lotWidth * 0.8, depth: lotDepth * 0.7 };

  return {
    ...raw,
    lotWidth,
    lotDepth,
    floorHeight,
    floorCount,
    roofBounds,
    exteriorWallColor: raw.exteriorWallColor || "#eceee9",
    accentWoodColor: raw.accentWoodColor || "#5c3721",
    roofColor: raw.roofColor || "#4b5159",
    stairs,
    exteriorElements: raw.exteriorElements ?? {},
    rooms,
  };
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const payload = (await request.json()) as BuildingUpdatePayload;
    const sanitized = sanitizeBuilding(payload.building);
    if (!sanitized) {
      return NextResponse.json(
        { error: "Invalid building specification" },
        { status: 400 }
      );
    }

    const updated = await updatePropertyBuilding(id, sanitized);
    if (!updated) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 });
    }
    return NextResponse.json({ property: updated });
  } catch (error) {
    console.error("Failed to save building:", error);
    return NextResponse.json(
      { error: "Failed to save building" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as { action?: string };
    if (body.action !== "reset") {
      return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
    }

    const updated = await resetPropertyBuilding(id);
    if (!updated) {
      return NextResponse.json(
        { error: "Property seed not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ property: updated });
  } catch (error) {
    console.error("Failed to reset building:", error);
    return NextResponse.json(
      { error: "Failed to reset building" },
      { status: 500 }
    );
  }
}

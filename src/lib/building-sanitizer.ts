import { clamp, roundTo } from "@/lib/math";
import type { BuildingSpec, RoomSpec } from "@/types/property";

export function sanitizeBuilding(raw: BuildingSpec): BuildingSpec | null {
  if (!raw || typeof raw !== "object" || !Array.isArray(raw.rooms)) {
    return null;
  }

  const floorCount = Math.round(clamp(Number(raw.floorCount), 1, 4));
  const floorHeight = roundTo(clamp(Number(raw.floorHeight), 2.2, 5.0));
  const lotWidth = roundTo(clamp(Number(raw.lotWidth), 4, 40));
  const lotDepth = roundTo(clamp(Number(raw.lotDepth), 4, 40));

  const rooms: RoomSpec[] = raw.rooms
    .filter((r) => r && typeof r.id === "string" && r.bounds)
    .map((room) => sanitizeRoom(room, floorCount, floorHeight));

  const stairs = Array.isArray(raw.stairs)
    ? raw.stairs
        .filter((s) => s && typeof s.direction === "string")
        .map((s) => ({
          ...s,
          fromFloor: Math.round(clamp(Number(s.fromFloor), 0, Math.max(0, floorCount - 1))),
          toFloor: Math.round(clamp(Number(s.toFloor), 0, Math.max(0, floorCount - 1))),
          x: roundTo(clamp(Number(s.x), -20, 20)),
          z: roundTo(clamp(Number(s.z), -20, 20)),
          width: roundTo(clamp(Number(s.width), 0.5, 4)),
          depth: roundTo(clamp(Number(s.depth), 0.8, 8)),
        }))
    : [];

  const roofBounds = raw.roofBounds
    ? {
        x: roundTo(clamp(Number(raw.roofBounds.x), -20, 20)),
        z: roundTo(clamp(Number(raw.roofBounds.z), -20, 20)),
        width: roundTo(clamp(Number(raw.roofBounds.width), 2, 36)),
        depth: roundTo(clamp(Number(raw.roofBounds.depth), 2, 36)),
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

function sanitizeRoom(room: RoomSpec, floorCount: number, floorHeight: number): RoomSpec {
  const width = roundTo(clamp(Number(room.bounds.width), 1.0, 24));
  const depth = roundTo(clamp(Number(room.bounds.depth), 1.0, 24));
  const x = roundTo(clamp(Number(room.bounds.x), -20, 20));
  const z = roundTo(clamp(Number(room.bounds.z), -20, 20));
  const floor = Math.round(clamp(Number(room.floor), 0, floorCount - 1));

  const furniture = Array.isArray(room.furniture)
    ? room.furniture
        .filter((item) => item && typeof item.kind === "string")
        .map((item) => ({
          kind: item.kind,
          x: roundTo(clamp(Number(item.x), -15, 15), 3),
          z: roundTo(clamp(Number(item.z), -15, 15), 3),
          ...(item.rotationY !== undefined && Number.isFinite(Number(item.rotationY))
            ? { rotationY: roundTo(Number(item.rotationY), 4) }
            : {}),
          ...(typeof item.color === "string" && item.color.trim().length > 0
            ? { color: item.color.trim() }
            : {}),
          ...(item.scale !== undefined && Number.isFinite(Number(item.scale))
            ? { scale: roundTo(clamp(Number(item.scale), 0.35, 2.5)) }
            : {}),
        }))
    : [];

  const openings = Array.isArray(room.openings)
    ? room.openings
        .filter((o) => o && typeof o.side === "string" && typeof o.type === "string")
        .map((o) => ({
          ...o,
          offset: roundTo(clamp(Number(o.offset), -12, 12)),
          width: roundTo(clamp(Number(o.width), 0.3, 12)),
          ...(o.height !== undefined
            ? { height: roundTo(clamp(Number(o.height), 0.3, floorHeight)) }
            : {}),
          ...(o.sillHeight !== undefined
            ? { sillHeight: roundTo(clamp(Number(o.sillHeight), 0, floorHeight - 0.3)) }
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
    connectedRoomIds: Array.isArray(room.connectedRoomIds) ? room.connectedRoomIds : [],
  };
}

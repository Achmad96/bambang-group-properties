import { roundTo } from "@/lib/math";
import type { RoomTemplatePreset } from "@/lib/furniture-catalog";
import type { BuildingSpec, RoomSpec } from "@/types/property";

export function cloneBuilding(building: BuildingSpec): BuildingSpec {
  return structuredClone(building);
}

export function createRoomFromTemplate(
  building: BuildingSpec,
  preset: RoomTemplatePreset,
  floor: number
): RoomSpec {
  const floorRooms = building.rooms.filter((r) => r.floor === floor && !r.isVoid);
  let nextX = 0;
  let nextZ = 0;

  if (floorRooms.length > 0) {
    const rightMost = floorRooms.reduce((best, r) =>
      r.bounds.x + r.bounds.width / 2 > best.bounds.x + best.bounds.width / 2 ? r : best
    );
    nextX = roundTo(rightMost.bounds.x + rightMost.bounds.width / 2 + preset.width / 2);
    nextZ = rightMost.bounds.z;

    if (nextX + preset.width / 2 > building.lotWidth / 2 + 2) {
      const frontMost = floorRooms.reduce((best, r) =>
        r.bounds.z + r.bounds.depth / 2 > best.bounds.z + best.bounds.depth / 2 ? r : best
      );
      nextX = 0;
      nextZ = roundTo(frontMost.bounds.z + frontMost.bounds.depth / 2 + preset.depth / 2);
    }
  }

  const roomNum = building.rooms.length + 1;
  const code = `R-${floor + 1}0${floorRooms.length + 1}`;

  return {
    id: `room-${Date.now().toString(36)}-${roomNum}`,
    code,
    name: `${preset.label.id} ${code}`,
    floor,
    category: preset.category,
    rentable: preset.rentable,
    status: "available",
    monthlyRent: preset.rentable ? 900000 : 0,
    deposit: preset.rentable ? 300000 : 0,
    areaSqm: Math.round(preset.width * preset.depth),
    description: `${preset.label.id} (${preset.width}m × ${preset.depth}m)`,
    facilities: [],
    photos: [],
    bounds: { x: nextX, z: nextZ, width: preset.width, depth: preset.depth },
    floorMaterial: preset.floorMaterial,
    wallColor: preset.wallColor,
    openings: structuredClone(preset.openings),
    ...(preset.openSides ? { openSides: [...preset.openSides] } : {}),
    ...(preset.railingSides ? { railingSides: [...preset.railingSides] } : {}),
    ...(preset.openCeiling ? { openCeiling: true } : {}),
    furniture: structuredClone(preset.furniture),
    walkPoint: {
      x: nextX,
      z: roundTo(nextZ + preset.depth * 0.25),
      lookAtX: nextX,
      lookAtZ: roundTo(nextZ - preset.depth * 0.25),
    },
    connectedRoomIds: [],
  };
}

export function duplicateRoomSpec(orig: RoomSpec): RoomSpec {
  const nextX = roundTo(orig.bounds.x + orig.bounds.width);
  return {
    ...structuredClone(orig),
    id: `room-${Date.now().toString(36)}`,
    code: `${orig.code}-B`,
    name: `${orig.name} (Copy)`,
    bounds: { ...orig.bounds, x: nextX },
    walkPoint: {
      x: roundTo(orig.walkPoint.x + orig.bounds.width),
      z: orig.walkPoint.z,
      lookAtX: roundTo(orig.walkPoint.lookAtX + orig.bounds.width),
      lookAtZ: orig.walkPoint.lookAtZ,
    },
  };
}

export function computeAutoFitRoofBounds(building: BuildingSpec): BuildingSpec["roofBounds"] {
  const enclosed = building.rooms.filter(
    (r) => !r.isVoid && r.category !== "terrace" && !r.openCeiling
  );
  const targets = enclosed.length > 0 ? enclosed : building.rooms.filter((r) => !r.isVoid);
  if (targets.length === 0) return building.roofBounds;

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  for (const r of targets) {
    minX = Math.min(minX, r.bounds.x - r.bounds.width / 2);
    maxX = Math.max(maxX, r.bounds.x + r.bounds.width / 2);
    minZ = Math.min(minZ, r.bounds.z - r.bounds.depth / 2);
    maxZ = Math.max(maxZ, r.bounds.z + r.bounds.depth / 2);
  }

  return {
    x: roundTo((minX + maxX) / 2),
    z: roundTo((minZ + maxZ) / 2),
    width: roundTo(Math.max(2, maxX - minX + 0.4)),
    depth: roundTo(Math.max(2, maxZ - minZ + 0.4)),
  };
}

export function createBlankBuilding(): { building: BuildingSpec; starterRoomId: string } {
  const starterRoomId = `room-main-${Date.now().toString(36)}`;
  const building: BuildingSpec = {
    lotWidth: 12,
    lotDepth: 14,
    floorHeight: 3.0,
    floorCount: 1,
    roofStyle: "modern_flat",
    roofBounds: { x: 0, z: 0, width: 6.4, depth: 5.4 },
    exteriorWallColor: "#eceee9",
    accentWoodColor: "#5c3721",
    roofColor: "#4b5159",
    stairs: [],
    exteriorElements: {},
    rooms: [
      {
        id: starterRoomId,
        code: "R-101",
        name: "Ruang Utama",
        floor: 0,
        category: "living",
        rentable: false,
        status: "available",
        monthlyRent: 0,
        deposit: 0,
        areaSqm: 30,
        description: "Ruang utama lantai 1",
        facilities: [],
        photos: [],
        bounds: { x: 0, z: 0, width: 6.0, depth: 5.0 },
        floorMaterial: "tile_cream",
        wallColor: "#f4f1ea",
        openings: [
          { side: "south", type: "door", offset: 0, width: 1.0, height: 2.15, doorColor: "#6d462b" },
          { side: "north", type: "window", offset: 0, width: 1.6, height: 1.3, sillHeight: 0.9 },
        ],
        furniture: [],
        walkPoint: { x: 0, z: 1.2, lookAtX: 0, lookAtZ: -1.2 },
        connectedRoomIds: [],
      },
    ],
  };

  return { building, starterRoomId };
}

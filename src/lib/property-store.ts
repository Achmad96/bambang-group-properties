import { promises as fs } from "fs";
import path from "path";
import { SEED_PROPERTIES } from "@/data/seed-properties";
import type {
  BuildingSpec,
  Property,
  PropertyUpdatePayload,
  RoomSpec,
  RoomUpdatePayload,
} from "@/types/property";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "properties.json");

function isValidPropertiesPayload(data: unknown): data is Property[] {
  return (
    Array.isArray(data) &&
    data.length > 0 &&
    data.every(
      (p) =>
        Boolean(p) &&
        typeof p.id === "string" &&
        typeof p.slug === "string" &&
        Boolean(p.building) &&
        Array.isArray(p.building.rooms)
    )
  );
}

async function saveAllProperties(properties: Property[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(properties, null, 2), "utf-8");
}

export async function getAllProperties(): Promise<Property[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed: unknown = JSON.parse(raw);
    if (isValidPropertiesPayload(parsed)) {
      return parsed;
    }
  } catch {
    // Seed file will be created below when missing or unreadable
  }

  await saveAllProperties(SEED_PROPERTIES);
  return structuredClone(SEED_PROPERTIES);
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const properties = await getAllProperties();
  return properties.find((p) => p.slug === slug) ?? null;
}

async function mutateProperty(
  propertyId: string,
  updater: (existing: Property) => Property | null
): Promise<Property | null> {
  const properties = await getAllProperties();
  const idx = properties.findIndex((p) => p.id === propertyId);
  if (idx === -1) return null;

  const updated = updater(properties[idx]);
  if (!updated) return null;

  properties[idx] = { ...updated, updatedAt: new Date().toISOString() };
  await saveAllProperties(properties);
  return properties[idx];
}

export async function updateProperty(
  propertyId: string,
  payload: PropertyUpdatePayload
): Promise<Property | null> {
  return mutateProperty(propertyId, (existing) => ({
    ...existing,
    ...(payload.name !== undefined && { name: payload.name }),
    ...(payload.tagline !== undefined && { tagline: payload.tagline }),
    ...(payload.summary !== undefined && { summary: payload.summary }),
    ...(payload.address !== undefined && { address: payload.address }),
    ...(payload.district !== undefined && { district: payload.district }),
    ...(payload.whatsappNumber !== undefined && {
      whatsappNumber: payload.whatsappNumber.replace(/[^\d]/g, ""),
    }),
    ...(payload.wholePropertyRent !== undefined && {
      wholePropertyRent: Number(payload.wholePropertyRent),
    }),
    ...(payload.wholePropertyDeposit !== undefined && {
      wholePropertyDeposit: Number(payload.wholePropertyDeposit),
    }),
    ...(payload.wholePropertyStatus !== undefined && {
      wholePropertyStatus: payload.wholePropertyStatus,
    }),
  }));
}

export async function updateRoom(
  propertyId: string,
  roomId: string,
  payload: RoomUpdatePayload
): Promise<{ property: Property; room: RoomSpec } | null> {
  let savedRoom: RoomSpec | null = null;

  const property = await mutateProperty(propertyId, (existing) => {
    const roomIdx = existing.building.rooms.findIndex((r) => r.id === roomId);
    if (roomIdx === -1) return null;

    const existingRoom = existing.building.rooms[roomIdx];
    const updatedRoom: RoomSpec = {
      ...existingRoom,
      ...(payload.name !== undefined && { name: payload.name }),
      ...(payload.status !== undefined && { status: payload.status }),
      ...(payload.monthlyRent !== undefined && { monthlyRent: Number(payload.monthlyRent) }),
      ...(payload.deposit !== undefined && { deposit: Number(payload.deposit) }),
      ...(payload.areaSqm !== undefined && { areaSqm: Number(payload.areaSqm) }),
      ...(payload.description !== undefined && { description: payload.description }),
      ...(payload.facilities !== undefined && { facilities: payload.facilities }),
      ...(payload.photos !== undefined && { photos: payload.photos }),
    };

    savedRoom = updatedRoom;
    const rooms = existing.building.rooms.map((r, i) => (i === roomIdx ? updatedRoom : r));
    return { ...existing, building: { ...existing.building, rooms } };
  });

  if (!property || !savedRoom) return null;
  return { property, room: savedRoom };
}

export async function updatePropertyBuilding(
  propertyId: string,
  building: BuildingSpec
): Promise<Property | null> {
  return mutateProperty(propertyId, (existing) => ({ ...existing, building }));
}

export async function resetPropertyBuilding(propertyId: string): Promise<Property | null> {
  const seed = SEED_PROPERTIES.find((p) => p.id === propertyId);
  if (!seed) return null;

  return mutateProperty(propertyId, (existing) => ({
    ...existing,
    building: structuredClone(seed.building),
  }));
}

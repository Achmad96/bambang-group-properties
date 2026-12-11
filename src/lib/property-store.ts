import { promises as fs } from "fs";
import path from "path";
import { SEED_PROPERTIES } from "@/data/seed-properties";
import type {
  Property,
  PropertyUpdatePayload,
  RoomSpec,
  RoomUpdatePayload,
} from "@/types/property";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "properties.json");

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Property[];
    const hasCurrentSeeds =
      Array.isArray(parsed) &&
      parsed.length === SEED_PROPERTIES.length &&
      SEED_PROPERTIES.every((seed) => {
        const stored = parsed.find((p) => p.id === seed.id);
        if (!stored) return false;
        const storedRoomIds = stored.building.rooms.map((r) => r.id).join(",");
        const seedRoomIds = seed.building.rooms.map((r) => r.id).join(",");
        return storedRoomIds === seedRoomIds;
      });
    if (!hasCurrentSeeds) {
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(SEED_PROPERTIES, null, 2),
        "utf-8"
      );
    }
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      DATA_FILE,
      JSON.stringify(SEED_PROPERTIES, null, 2),
      "utf-8"
    );
  }
}

export async function getAllProperties(): Promise<Property[]> {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(raw) as Property[];
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const properties = await getAllProperties();
  return properties.find((p) => p.slug === slug) ?? null;
}

export async function getPropertyById(id: string): Promise<Property | null> {
  const properties = await getAllProperties();
  return properties.find((p) => p.id === id) ?? null;
}

async function saveAllProperties(properties: Property[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(properties, null, 2), "utf-8");
}

export async function updateProperty(
  propertyId: string,
  payload: PropertyUpdatePayload
): Promise<Property | null> {
  const properties = await getAllProperties();
  const idx = properties.findIndex((p) => p.id === propertyId);
  if (idx === -1) return null;

  const existing = properties[idx];
  const updated: Property = {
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
    updatedAt: new Date().toISOString(),
  };

  properties[idx] = updated;
  await saveAllProperties(properties);
  return updated;
}

export async function updateRoom(
  propertyId: string,
  roomId: string,
  payload: RoomUpdatePayload
): Promise<{ property: Property; room: RoomSpec } | null> {
  const properties = await getAllProperties();
  const propIdx = properties.findIndex((p) => p.id === propertyId);
  if (propIdx === -1) return null;

  const property = properties[propIdx];
  const roomIdx = property.building.rooms.findIndex((r) => r.id === roomId);
  if (roomIdx === -1) return null;

  const existingRoom = property.building.rooms[roomIdx];
  const updatedRoom: RoomSpec = {
    ...existingRoom,
    ...(payload.name !== undefined && { name: payload.name }),
    ...(payload.status !== undefined && { status: payload.status }),
    ...(payload.monthlyRent !== undefined && {
      monthlyRent: Number(payload.monthlyRent),
    }),
    ...(payload.deposit !== undefined && { deposit: Number(payload.deposit) }),
    ...(payload.areaSqm !== undefined && { areaSqm: Number(payload.areaSqm) }),
    ...(payload.description !== undefined && {
      description: payload.description,
    }),
    ...(payload.facilities !== undefined && { facilities: payload.facilities }),
    ...(payload.photos !== undefined && { photos: payload.photos }),
  };

  property.building.rooms[roomIdx] = updatedRoom;
  property.updatedAt = new Date().toISOString();
  properties[propIdx] = property;

  await saveAllProperties(properties);
  return { property, room: updatedRoom };
}

export async function resetSeedData(): Promise<Property[]> {
  await saveAllProperties(SEED_PROPERTIES);
  return SEED_PROPERTIES;
}

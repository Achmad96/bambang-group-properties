import type {
  BuildingSpec,
  RoomCategory,
  StaircaseSpec,
  WallOpening,
  WallSide,
} from "@/types/property";

export const ROOM_CATEGORIES: { value: RoomCategory; label: { id: string; en: string } }[] = [
  { value: "bedroom", label: { id: "Kamar Tidur", en: "Bedroom" } },
  { value: "living", label: { id: "Ruang Tamu", en: "Living Room" } },
  { value: "kitchen", label: { id: "Dapur", en: "Kitchen" } },
  { value: "dining", label: { id: "Ruang Makan", en: "Dining" } },
  { value: "bathroom", label: { id: "Kamar Mandi", en: "Bathroom" } },
  { value: "corridor", label: { id: "Koridor", en: "Corridor" } },
  { value: "balcony", label: { id: "Balkon", en: "Balcony" } },
  { value: "terrace", label: { id: "Teras", en: "Terrace" } },
  { value: "utility", label: { id: "Utilitas / Cuci", en: "Utility / Laundry" } },
];

export const OPENING_TYPES: { value: WallOpening["type"]; label: { id: string; en: string } }[] = [
  { value: "door", label: { id: "Pintu Kayu", en: "Wood Door" } },
  { value: "door_transom", label: { id: "Pintu + Bovenlicht", en: "Transom Door" } },
  { value: "window", label: { id: "Jendela Kaca", en: "Glass Window" } },
  { value: "nako_louver", label: { id: "Jendela Nako + Gorden", en: "Nako Window" } },
  { value: "nako_grille", label: { id: "Jendela Nako Teralis", en: "Nako Grille" } },
  { value: "sliding_glass", label: { id: "Pintu Kaca Geser", en: "Sliding Glass" } },
  { value: "archway", label: { id: "Bukaan / Lengkungan", en: "Open Archway" } },
  { value: "roster", label: { id: "Ventilasi Roster", en: "Terracotta Roster" } },
];

export const WALL_SIDES: { side: WallSide; short: string }[] = [
  { side: "north", short: "N" },
  { side: "east", short: "E" },
  { side: "south", short: "S" },
  { side: "west", short: "W" },
];

export const ROOF_STYLE_OPTIONS: {
  value: BuildingSpec["roofStyle"];
  label: { id: string; en: string };
}[] = [
  { value: "tropical_gable", label: { id: "Pelana Tropis", en: "Tropical Gable" } },
  { value: "modern_flat", label: { id: "Dak Datar Modern", en: "Modern Flat" } },
  { value: "stepped_modern_flat", label: { id: "Dak Bertingkat", en: "Stepped Flat" } },
  { value: "parapet_mono_red", label: { id: "Parapet Monopitch", en: "Parapet Mono-Slope" } },
  { value: "non_ac_stepped_flat", label: { id: "Dak Bertingkat V2", en: "Stepped Flat V2" } },
];

export const STAIR_STYLE_OPTIONS: {
  value: NonNullable<StaircaseSpec["style"]>;
  label: { id: string; en: string };
}[] = [
  { value: "wood", label: { id: "Kayu", en: "Wood" } },
  { value: "white_steel", label: { id: "Besi Putih", en: "White Steel" } },
  { value: "kost_concrete_iron", label: { id: "Beton & Besi", en: "Concrete & Iron" } },
  { value: "l_wrought_iron", label: { id: "Tangga L Besi Tempa", en: "L-Shaped Iron" } },
];

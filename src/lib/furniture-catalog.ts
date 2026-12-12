import type {
  FloorMaterial,
  FurnitureItem,
  FurnitureKind,
  RoomCategory,
  WallOpening,
} from "@/types/property";

export type FurnitureCategoryId =
  | "bedroom"
  | "living"
  | "study"
  | "kitchen_dining"
  | "bathroom_laundry"
  | "cooling_decor";

export interface FurnitureCatalogItem {
  kind: FurnitureKind;
  category: FurnitureCategoryId;
  name: {
    id: string;
    en: string;
  };
  footprint: {
    width: number;
    depth: number;
    height: number;
  };
  supportsColor?: boolean;
  defaultColor?: string;
  wallMounted?: boolean;
}

export const FURNITURE_CATEGORIES: {
  id: FurnitureCategoryId;
  label: { id: string; en: string };
}[] = [
  { id: "bedroom", label: { id: "Kamar Tidur", en: "Bedroom" } },
  { id: "living", label: { id: "Ruang Tamu", en: "Living Room" } },
  { id: "study", label: { id: "Belajar & Kerja", en: "Study & Desk" } },
  { id: "kitchen_dining", label: { id: "Dapur & Makan", en: "Kitchen & Dining" } },
  { id: "bathroom_laundry", label: { id: "Kamar Mandi & Cuci", en: "Bath & Laundry" } },
  { id: "cooling_decor", label: { id: "Pendingin & Dekor", en: "Cooling & Decor" } },
];

export const FURNITURE_COLOR_SWATCHES: string[] = [
  "#c49a76",
  "#8d5e3c",
  "#d7cbb8",
  "#e8e1d5",
  "#6f4e3c",
  "#9E472A",
  "#234E3C",
  "#3b5978",
  "#769db8",
  "#d65b73",
  "#dfd06a",
  "#343840",
];

export const WALL_COLOR_SWATCHES: string[] = [
  "#f0f2ef",
  "#f4f1ea",
  "#eceee9",
  "#e6dfd4",
  "#d5d8d5",
  "#cfd5d0",
  "#e5dcd0",
  "#c9d3dc",
  "#d8c6b8",
  "#2f333a",
];

export const FLOOR_MATERIAL_OPTIONS: {
  value: FloorMaterial;
  label: { id: string; en: string };
  swatch: string;
}[] = [
  { value: "tile_cream", label: { id: "Keramik Krem", en: "Cream Tile" }, swatch: "#e0d7c4" },
  { value: "tile_white", label: { id: "Keramik Putih", en: "White Tile" }, swatch: "#ecebe7" },
  { value: "tile_maroon", label: { id: "Keramik Marun", en: "Maroon Tile" }, swatch: "#7b342b" },
  { value: "tile_slate", label: { id: "Keramik Abu", en: "Slate Tile" }, swatch: "#767e88" },
  { value: "oak", label: { id: "Parket Oak", en: "Oak Wood" }, swatch: "#c49a6c" },
  { value: "deck_wood", label: { id: "Kayu Dek", en: "Wood Deck" }, swatch: "#9c6b43" },
  { value: "terrazzo", label: { id: "Teraso", en: "Terrazzo" }, swatch: "#e4ddd1" },
  { value: "concrete_warm", label: { id: "Beton Hangat", en: "Warm Concrete" }, swatch: "#cfc8bc" },
  { value: "concrete_paver", label: { id: "Paving Beton", en: "Concrete Paver" }, swatch: "#d4d2cc" },
];

/**
 * Curated household furniture catalog available to place in the 3D Building Editor.
 * Strictly household furniture, home fixtures, appliances, and interior decor.
 */
export const HOUSEHOLD_FURNITURE_CATALOG: FurnitureCatalogItem[] = [
  // BEDROOM
  {
    kind: "bed_queen",
    category: "bedroom",
    name: { id: "Kasur Queen", en: "Queen Bed" },
    footprint: { width: 1.65, depth: 2.1, height: 1.0 },
    supportsColor: true,
    defaultColor: "#c49a76",
  },
  {
    kind: "bed_single",
    category: "bedroom",
    name: { id: "Kasur Single Kayu", en: "Single Wood Bed" },
    footprint: { width: 1.16, depth: 2.1, height: 1.0 },
    supportsColor: true,
    defaultColor: "#c49a76",
  },
  {
    kind: "bed_single_white",
    category: "bedroom",
    name: { id: "Kasur Single Putih", en: "White Single Bed" },
    footprint: { width: 1.08, depth: 2.02, height: 0.9 },
    supportsColor: true,
    defaultColor: "#e14f6c",
  },
  {
    kind: "bed_single_floral",
    category: "bedroom",
    name: { id: "Kasur Single Kost", en: "Single Floral Bed" },
    footprint: { width: 1.08, depth: 2.0, height: 0.9 },
    supportsColor: true,
    defaultColor: "#769db8",
  },
  {
    kind: "bed_non_ac_floral",
    category: "bedroom",
    name: { id: "Spring Bed Sandaran", en: "Tufted Single Bed" },
    footprint: { width: 1.06, depth: 1.98, height: 1.05 },
    supportsColor: true,
    defaultColor: "#dfd06a",
  },
  {
    kind: "floor_mattress",
    category: "bedroom",
    name: { id: "Kasur Lantai & Tikar", en: "Floor Mattress" },
    footprint: { width: 1.65, depth: 2.04, height: 0.35 },
    supportsColor: true,
    defaultColor: "#6e9db5",
  },
  {
    kind: "mezzanine_loft",
    category: "bedroom",
    name: { id: "Ranjang Loft Mezzanine", en: "Mezzanine Loft Bed" },
    footprint: { width: 2.4, depth: 2.1, height: 2.55 },
    supportsColor: true,
    defaultColor: "#b8643b",
  },
  {
    kind: "nightstand",
    category: "bedroom",
    name: { id: "Nakas & Lampu Tidur", en: "Nightstand & Lamp" },
    footprint: { width: 0.54, depth: 0.46, height: 0.85 },
    supportsColor: true,
    defaultColor: "#9c6d48",
  },
  {
    kind: "wardrobe",
    category: "bedroom",
    name: { id: "Lemari Pakaian 2 Pintu", en: "2-Door Wardrobe" },
    footprint: { width: 1.18, depth: 0.6, height: 2.05 },
    supportsColor: true,
    defaultColor: "#e8e1d5",
  },
  {
    kind: "wood_wardrobe_mirror",
    category: "bedroom",
    name: { id: "Lemari Kayu Cermin", en: "Wood Mirror Wardrobe" },
    footprint: { width: 0.96, depth: 0.54, height: 1.85 },
  },
  {
    kind: "wardrobe_non_ac_mirror",
    category: "bedroom",
    name: { id: "Lemari Cermin Madu", en: "Honey Mirror Wardrobe" },
    footprint: { width: 0.96, depth: 0.54, height: 1.85 },
  },
  {
    kind: "builtin_wood_closet",
    category: "bedroom",
    name: { id: "Lemari Tanam Kayu", en: "Built-In Wood Closet" },
    footprint: { width: 1.18, depth: 0.58, height: 2.2 },
  },
  {
    kind: "garment_rack_white",
    category: "bedroom",
    name: { id: "Gantungan Baju Putih", en: "Garment Rack" },
    footprint: { width: 1.05, depth: 0.48, height: 1.65 },
  },

  // LIVING ROOM
  {
    kind: "sofa",
    category: "living",
    name: { id: "Sofa 3 Dudukan", en: "3-Seater Sofa" },
    footprint: { width: 2.12, depth: 0.92, height: 0.85 },
    supportsColor: true,
    defaultColor: "#d7cbb8",
  },
  {
    kind: "sofa_futon",
    category: "living",
    name: { id: "Sofa Futon 2 Dudukan", en: "Futon Sofa" },
    footprint: { width: 1.58, depth: 0.82, height: 0.8 },
    supportsColor: true,
    defaultColor: "#6f4e3c",
  },
  {
    kind: "armchair",
    category: "living",
    name: { id: "Kursi Santai", en: "Lounge Armchair" },
    footprint: { width: 0.84, depth: 0.82, height: 0.9 },
    supportsColor: true,
    defaultColor: "#8a6d56",
  },
  {
    kind: "coffee_table",
    category: "living",
    name: { id: "Meja Tamu", en: "Coffee Table" },
    footprint: { width: 0.98, depth: 0.6, height: 0.42 },
    supportsColor: true,
    defaultColor: "#9e6d47",
  },
  {
    kind: "tv_console",
    category: "living",
    name: { id: "Meja & TV", en: "TV Console" },
    footprint: { width: 1.64, depth: 0.46, height: 1.35 },
    supportsColor: true,
    defaultColor: "#8d5e3c",
  },
  {
    kind: "bookshelf",
    category: "living",
    name: { id: "Rak Buku Kayu", en: "Wooden Bookshelf" },
    footprint: { width: 0.92, depth: 0.38, height: 1.86 },
    supportsColor: true,
    defaultColor: "#8c5f3d",
  },
  {
    kind: "woven_table",
    category: "living",
    name: { id: "Meja Samping Anyaman", en: "Woven Side Table" },
    footprint: { width: 0.72, depth: 0.56, height: 0.58 },
  },
  {
    kind: "bistro_set_black",
    category: "living",
    name: { id: "Set Meja Kursi Bistro", en: "Black Bistro Set" },
    footprint: { width: 1.6, depth: 0.6, height: 0.8 },
  },
  {
    kind: "rug",
    category: "living",
    name: { id: "Karpet Lantai", en: "Area Rug" },
    footprint: { width: 1.68, depth: 2.18, height: 0.04 },
    supportsColor: true,
    defaultColor: "#e2d7c5",
  },
  {
    kind: "floor_lamp",
    category: "living",
    name: { id: "Lampu Berdiri", en: "Floor Lamp" },
    footprint: { width: 0.46, depth: 0.46, height: 1.72 },
    supportsColor: true,
    defaultColor: "#f2e7d3",
  },
  {
    kind: "wall_art_trio",
    category: "living",
    name: { id: "Hiasan Dinding 3 Bingkai", en: "Wall Art Trio" },
    footprint: { width: 1.15, depth: 0.12, height: 0.55 },
    wallMounted: true,
  },

  // STUDY & WORKSPACE
  {
    kind: "desk_set",
    category: "study",
    name: { id: "Meja Kerja & Kursi", en: "Study Desk & Chair" },
    footprint: { width: 1.22, depth: 1.15, height: 1.15 },
    supportsColor: true,
    defaultColor: "#b07c52",
  },
  {
    kind: "study_desk_compact",
    category: "study",
    name: { id: "Meja Belajar Ringkas", en: "Compact Study Desk" },
    footprint: { width: 0.92, depth: 0.52, height: 0.8 },
  },
  {
    kind: "desk_batik_swivel",
    category: "study",
    name: { id: "Meja Belajar & Kursi Putar", en: "Study Desk & Swivel Chair" },
    footprint: { width: 1.05, depth: 1.0, height: 0.95 },
  },
  {
    kind: "folding_table_batik",
    category: "study",
    name: { id: "Meja Lipat Taplak", en: "Folding Cloth Table" },
    footprint: { width: 0.92, depth: 0.58, height: 0.74 },
    supportsColor: true,
    defaultColor: "#263d36",
  },
  {
    kind: "table_teal_orange",
    category: "study",
    name: { id: "Meja Samping Kecil", en: "Compact Side Table" },
    footprint: { width: 0.68, depth: 0.52, height: 0.66 },
  },
  {
    kind: "wall_shelf",
    category: "study",
    name: { id: "Rak Ambalan Dinding", en: "Floating Wall Shelf" },
    footprint: { width: 0.95, depth: 0.24, height: 0.22 },
    wallMounted: true,
  },
  {
    kind: "metal_shelf_rack",
    category: "study",
    name: { id: "Rak Besi Susun", en: "Metal Storage Shelf" },
    footprint: { width: 0.86, depth: 0.4, height: 1.4 },
  },

  // KITCHEN & DINING
  {
    kind: "dining_set",
    category: "kitchen_dining",
    name: { id: "Meja Makan 4 Kursi", en: "4-Seat Dining Set" },
    footprint: { width: 1.48, depth: 1.56, height: 0.95 },
    supportsColor: true,
    defaultColor: "#a67249",
  },
  {
    kind: "dining_set_floral",
    category: "kitchen_dining",
    name: { id: "Meja Makan Taplak Floral", en: "Floral Dining Set" },
    footprint: { width: 1.52, depth: 1.58, height: 0.95 },
  },
  {
    kind: "dining_non_ac_floral",
    category: "kitchen_dining",
    name: { id: "Meja Makan Kayu Kaca", en: "Glass-Top Dining Set" },
    footprint: { width: 1.56, depth: 1.58, height: 0.95 },
  },
  {
    kind: "kitchen_counter",
    category: "kitchen_dining",
    name: { id: "Kitchen Set Lengkap", en: "Full Kitchen Counter" },
    footprint: { width: 2.36, depth: 0.7, height: 2.15 },
    supportsColor: true,
    defaultColor: "#ebe5da",
  },
  {
    kind: "kitchen_plaid_sink",
    category: "kitchen_dining",
    name: { id: "Meja Dapur & Bak Cuci", en: "Kitchenette & Sink" },
    footprint: { width: 1.62, depth: 0.62, height: 1.2 },
  },
  {
    kind: "kitchen_non_ac_tiled",
    category: "kitchen_dining",
    name: { id: "Dapur Keramik Kompor", en: "Tiled Gas Kitchen" },
    footprint: { width: 2.2, depth: 0.7, height: 1.8 },
  },
  {
    kind: "understair_kitchenette",
    category: "kitchen_dining",
    name: { id: "Dapur Ringkas Kompor", en: "Compact Kitchenette" },
    footprint: { width: 1.82, depth: 0.64, height: 1.3 },
  },
  {
    kind: "kost_kitchen_lpg",
    category: "kitchen_dining",
    name: { id: "Meja Kompor Gas Ganda", en: "Dual-Stove Kitchen" },
    footprint: { width: 2.2, depth: 0.68, height: 1.6 },
  },
  {
    kind: "fridge",
    category: "kitchen_dining",
    name: { id: "Kulkas 2 Pintu", en: "Refrigerator" },
    footprint: { width: 0.72, depth: 0.72, height: 1.86 },
    supportsColor: true,
    defaultColor: "#d7dce2",
  },

  // BATHROOM & LAUNDRY
  {
    kind: "toilet",
    category: "bathroom_laundry",
    name: { id: "Kloset Duduk", en: "Toilet" },
    footprint: { width: 0.44, depth: 0.64, height: 0.8 },
  },
  {
    kind: "vanity_sink",
    category: "bathroom_laundry",
    name: { id: "Wastafel Kabinet & Cermin", en: "Vanity Sink & Mirror" },
    footprint: { width: 0.76, depth: 0.48, height: 1.85 },
  },
  {
    kind: "wastafel_wall",
    category: "bathroom_laundry",
    name: { id: "Wastafel Dinding", en: "Wall-Mount Sink" },
    footprint: { width: 0.56, depth: 0.46, height: 1.5 },
    wallMounted: true,
  },
  {
    kind: "shower",
    category: "bathroom_laundry",
    name: { id: "Area Shower Kaca", en: "Glass Shower" },
    footprint: { width: 1.0, depth: 1.0, height: 2.15 },
  },
  {
    kind: "washing_machine",
    category: "bathroom_laundry",
    name: { id: "Mesin Cuci", en: "Washing Machine" },
    footprint: { width: 0.66, depth: 0.66, height: 0.88 },
  },
  {
    kind: "drying_rack",
    category: "bathroom_laundry",
    name: { id: "Jemuran Lipat", en: "Clothes Drying Rack" },
    footprint: { width: 1.42, depth: 0.66, height: 1.24 },
  },

  // COOLING, ENTRY & DECOR
  {
    kind: "ac_unit",
    category: "cooling_decor",
    name: { id: "AC Split Dinding", en: "Split AC Unit" },
    footprint: { width: 0.96, depth: 0.28, height: 0.35 },
    wallMounted: true,
  },
  {
    kind: "ceiling_fan_white",
    category: "cooling_decor",
    name: { id: "Kipas Angin Plafon", en: "Ceiling Fan" },
    footprint: { width: 1.05, depth: 1.05, height: 0.4 },
    wallMounted: true,
  },
  {
    kind: "wall_fan",
    category: "cooling_decor",
    name: { id: "Kipas Angin Dinding", en: "Wall Fan" },
    footprint: { width: 0.52, depth: 0.28, height: 0.52 },
    wallMounted: true,
  },
  {
    kind: "plant",
    category: "cooling_decor",
    name: { id: "Tanaman Pot", en: "Potted Plant" },
    footprint: { width: 0.56, depth: 0.56, height: 0.9 },
  },
  {
    kind: "patio_set",
    category: "cooling_decor",
    name: { id: "Set Kursi Teras", en: "Patio Table & Chairs" },
    footprint: { width: 1.66, depth: 0.82, height: 0.88 },
  },
  {
    kind: "shoe_rack",
    category: "cooling_decor",
    name: { id: "Rak Sepatu Kayu", en: "Wooden Shoe Rack" },
    footprint: { width: 1.08, depth: 0.38, height: 0.78 },
    supportsColor: true,
    defaultColor: "#966541",
  },
  {
    kind: "shoe_rack_white",
    category: "cooling_decor",
    name: { id: "Rak Sepatu Putih", en: "White Shoe Rack" },
    footprint: { width: 0.82, depth: 0.32, height: 0.72 },
  },
  {
    kind: "doormat_striped",
    category: "cooling_decor",
    name: { id: "Keset Pintu", en: "Entry Doormat" },
    footprint: { width: 0.6, depth: 0.4, height: 0.04 },
    supportsColor: true,
    defaultColor: "#2b8274",
  },
];

const LEGACY_NON_CATALOG_META: Partial<
  Record<
    FurnitureKind,
    {
      name: { id: string; en: string };
      footprint: { width: number; depth: number; height: number };
    }
  >
> = {
  motorbike: {
    name: { id: "Sepeda Motor (Bawaan)", en: "Motorbike (Existing)" },
    footprint: { width: 0.7, depth: 1.65, height: 1.1 },
  },
  outdoor_toilet_shed: {
    name: { id: "Kamar Mandi Luar (Bawaan)", en: "Outdoor Bath Shed (Existing)" },
    footprint: { width: 1.3, depth: 1.3, height: 2.2 },
  },
  kwh_meters: {
    name: { id: "Panel kWh (Bawaan)", en: "kWh Meters (Existing)" },
    footprint: { width: 0.5, depth: 0.16, height: 0.7 },
  },
  kwh_meters_non_ac: {
    name: { id: "Panel kWh (Bawaan)", en: "kWh Meters (Existing)" },
    footprint: { width: 0.5, depth: 0.16, height: 0.7 },
  },
};

const CATALOG_MAP = new Map<FurnitureKind, FurnitureCatalogItem>(
  HOUSEHOLD_FURNITURE_CATALOG.map((item) => [item.kind, item])
);

export function getFurnitureMeta(kind: FurnitureKind): {
  name: { id: string; en: string };
  footprint: { width: number; depth: number; height: number };
  supportsColor: boolean;
  wallMounted: boolean;
  defaultColor?: string;
  category?: FurnitureCategoryId;
} {
  const catalog = CATALOG_MAP.get(kind);
  if (catalog) {
    return {
      name: catalog.name,
      footprint: catalog.footprint,
      supportsColor: Boolean(catalog.supportsColor),
      wallMounted: Boolean(catalog.wallMounted),
      defaultColor: catalog.defaultColor,
      category: catalog.category,
    };
  }
  const legacy = LEGACY_NON_CATALOG_META[kind];
  if (legacy) {
    return {
      ...legacy,
      supportsColor: false,
      wallMounted: kind === "kwh_meters" || kind === "kwh_meters_non_ac",
    };
  }
  return {
    name: { id: kind, en: kind },
    footprint: { width: 0.9, depth: 0.9, height: 0.9 },
    supportsColor: false,
    wallMounted: false,
  };
}

export interface RoomTemplatePreset {
  id: string;
  label: { id: string; en: string };
  category: RoomCategory;
  width: number;
  depth: number;
  floorMaterial: FloorMaterial;
  wallColor: string;
  rentable: boolean;
  openSides?: ("north" | "south" | "east" | "west")[];
  railingSides?: ("north" | "south" | "east" | "west")[];
  openCeiling?: boolean;
  openings: WallOpening[];
  furniture: FurnitureItem[];
}

export const ROOM_TEMPLATE_PRESETS: RoomTemplatePreset[] = [
  {
    id: "empty",
    label: { id: "Ruang Kosong", en: "Blank Room" },
    category: "bedroom",
    width: 3.4,
    depth: 3.6,
    floorMaterial: "tile_cream",
    wallColor: "#f0f2ef",
    rentable: true,
    openings: [
      {
        side: "south",
        type: "door",
        offset: 0,
        width: 0.9,
        height: 2.1,
        doorColor: "#6d462b",
      },
      {
        side: "north",
        type: "window",
        offset: 0,
        width: 1.2,
        height: 1.25,
        sillHeight: 0.9,
      },
    ],
    furniture: [],
  },
  {
    id: "bedroom_furnished",
    label: { id: "Kamar Tidur Lengkap", en: "Furnished Bedroom" },
    category: "bedroom",
    width: 3.4,
    depth: 3.8,
    floorMaterial: "oak",
    wallColor: "#f4f1ea",
    rentable: true,
    openings: [
      {
        side: "south",
        type: "door",
        offset: -0.9,
        width: 0.9,
        height: 2.1,
        doorColor: "#6d462b",
      },
      {
        side: "north",
        type: "window",
        offset: 0.2,
        width: 1.3,
        height: 1.3,
        sillHeight: 0.9,
      },
    ],
    furniture: [
      { kind: "bed_single", x: -0.95, z: -0.65, rotationY: 0, color: "#c49a76" },
      { kind: "nightstand", x: -0.05, z: -1.45, rotationY: 0 },
      { kind: "wardrobe", x: 1.0, z: -1.45, rotationY: 0 },
      { kind: "desk_set", x: 0.9, z: 0.55, rotationY: -Math.PI / 2 },
      { kind: "ac_unit", x: 0, z: -1.78, rotationY: 0 },
    ],
  },
  {
    id: "living_room",
    label: { id: "Ruang Tamu", en: "Living Room" },
    category: "living",
    width: 4.4,
    depth: 4.2,
    floorMaterial: "tile_cream",
    wallColor: "#f4f1ea",
    rentable: false,
    openings: [
      {
        side: "south",
        type: "door",
        offset: -1.2,
        width: 1.0,
        height: 2.15,
        doorColor: "#5c3721",
      },
      {
        side: "south",
        type: "window",
        offset: 0.8,
        width: 1.5,
        height: 1.35,
        sillHeight: 0.85,
      },
    ],
    furniture: [
      { kind: "rug", x: 0, z: 0, rotationY: Math.PI / 2, color: "#e2d7c5" },
      { kind: "sofa", x: 0, z: -1.35, rotationY: 0, color: "#d7cbb8" },
      { kind: "coffee_table", x: 0, z: -0.2, rotationY: 0 },
      { kind: "tv_console", x: 0, z: 1.55, rotationY: Math.PI },
      { kind: "plant", x: -1.75, z: -1.55, rotationY: 0 },
      { kind: "floor_lamp", x: 1.65, z: -1.45, rotationY: 0 },
    ],
  },
  {
    id: "kitchen_dining",
    label: { id: "Dapur & Makan", en: "Kitchen & Dining" },
    category: "kitchen",
    width: 4.0,
    depth: 3.6,
    floorMaterial: "tile_white",
    wallColor: "#f0f2ef",
    rentable: false,
    openings: [
      {
        side: "south",
        type: "archway",
        offset: 0,
        width: 1.2,
        height: 2.25,
      },
      {
        side: "north",
        type: "window",
        offset: 0,
        width: 1.2,
        height: 1.1,
        sillHeight: 1.05,
      },
    ],
    furniture: [
      { kind: "kitchen_counter", x: -0.45, z: -1.4, rotationY: 0 },
      { kind: "fridge", x: 1.45, z: -1.35, rotationY: 0 },
      { kind: "dining_set", x: -0.2, z: 0.5, rotationY: 0 },
    ],
  },
  {
    id: "bathroom",
    label: { id: "Kamar Mandi", en: "Bathroom" },
    category: "bathroom",
    width: 2.2,
    depth: 2.4,
    floorMaterial: "tile_slate",
    wallColor: "#eceee9",
    rentable: false,
    openings: [
      {
        side: "south",
        type: "door",
        offset: 0,
        width: 0.78,
        height: 2.05,
        doorColor: "#d8d4cc",
      },
    ],
    furniture: [
      { kind: "shower", x: -0.55, z: -0.62, rotationY: 0 },
      { kind: "toilet", x: 0.62, z: -0.75, rotationY: 0 },
      { kind: "vanity_sink", x: 0.65, z: 0.35, rotationY: -Math.PI / 2 },
    ],
  },
  {
    id: "balcony",
    label: { id: "Balkon / Teras", en: "Balcony / Terrace" },
    category: "balcony",
    width: 3.8,
    depth: 1.8,
    floorMaterial: "deck_wood",
    wallColor: "#f0f2ef",
    rentable: false,
    openSides: ["south", "east", "west"],
    railingSides: ["south", "east", "west"],
    openCeiling: true,
    openings: [
      {
        side: "north",
        type: "sliding_glass",
        offset: 0,
        width: 1.8,
        height: 2.15,
      },
    ],
    furniture: [
      { kind: "patio_set", x: 0, z: 0.05, rotationY: 0 },
      { kind: "plant", x: -1.45, z: 0.35, rotationY: 0 },
    ],
  },
];

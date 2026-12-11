export type RoomStatus = "available" | "occupied" | "maintenance";

export type PropertyType = "boarding_house" | "rented_house";

export type KostGender = "campur" | "putri" | "putra";

export type RoomCategory =
  | "bedroom"
  | "living"
  | "kitchen"
  | "bathroom"
  | "corridor"
  | "balcony"
  | "terrace"
  | "dining"
  | "utility";

export type WallSide = "north" | "south" | "east" | "west";

export type FloorMaterial =
  | "oak"
  | "tile_cream"
  | "tile_slate"
  | "terrazzo"
  | "deck_wood"
  | "concrete_warm";

export interface WallOpening {
  side: WallSide;
  type: "door" | "window" | "archway" | "sliding_glass";
  /** Offset along the wall from its center in meters */
  offset: number;
  width: number;
  height?: number;
  sillHeight?: number;
}

export type FurnitureKind =
  | "bed_single"
  | "bed_queen"
  | "wardrobe"
  | "desk_set"
  | "ac_unit"
  | "sofa"
  | "coffee_table"
  | "tv_console"
  | "dining_set"
  | "kitchen_counter"
  | "fridge"
  | "toilet"
  | "vanity_sink"
  | "shower"
  | "plant"
  | "rug"
  | "patio_set"
  | "shoe_rack"
  | "washing_machine"
  | "mezzanine_loft"
  | "wall_fan"
  | "drying_rack"
  | "motorbike";

export interface FurnitureItem {
  kind: FurnitureKind;
  /** X position relative to room center (meters) */
  x: number;
  /** Z position relative to room center (meters) */
  z: number;
  /** Y rotation in radians */
  rotationY?: number;
  color?: string;
  scale?: number;
}

export interface RoomSpec {
  id: string;
  code: string;
  name: string;
  floor: number;
  category: RoomCategory;
  rentable: boolean;
  status: RoomStatus;
  monthlyRent: number;
  deposit: number;
  areaSqm: number;
  description: string;
  facilities: string[];
  photos: string[];
  bounds: {
    x: number;
    z: number;
    width: number;
    depth: number;
  };
  floorMaterial: FloorMaterial;
  wallColor?: string;
  openings: WallOpening[];
  openSides?: WallSide[];
  railingSides?: WallSide[];
  furniture: FurnitureItem[];
  walkPoint: {
    x: number;
    z: number;
    lookAtX: number;
    lookAtZ: number;
  };
  connectedRoomIds: string[];
}

export interface StaircaseSpec {
  fromFloor: number;
  toFloor: number;
  x: number;
  z: number;
  width: number;
  depth: number;
  direction: WallSide;
}

export interface BuildingSpec {
  lotWidth: number;
  lotDepth: number;
  floorHeight: number;
  floorCount: number;
  roofStyle: "tropical_gable" | "modern_flat";
  roofBounds: {
    x: number;
    z: number;
    width: number;
    depth: number;
  };
  exteriorWallColor: string;
  accentWoodColor: string;
  roofColor: string;
  stairs: StaircaseSpec[];
  exteriorElements: {
    carportPos?: { x: number; z: number; width: number; depth: number };
    trees?: { x: number; z: number; scale?: number }[];
    paths?: { x: number; z: number; width: number; depth: number }[];
  };
  rooms: RoomSpec[];
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  type: PropertyType;
  tagline: string;
  summary: string;
  address: string;
  district: string;
  mapEmbedQuery: string;
  whatsappNumber: string;
  mamikosUrl?: string;
  genderTag?: KostGender;
  currency: "IDR";
  wholePropertyRent?: number;
  wholePropertyDeposit?: number;
  wholePropertyStatus?: RoomStatus;
  coverImage: string;
  gallery: string[];
  highlights: string[];
  rules: string[];
  building: BuildingSpec;
  updatedAt: string;
}

export interface PropertyUpdatePayload {
  name?: string;
  tagline?: string;
  summary?: string;
  address?: string;
  district?: string;
  whatsappNumber?: string;
  wholePropertyRent?: number;
  wholePropertyDeposit?: number;
  wholePropertyStatus?: RoomStatus;
}

export interface RoomUpdatePayload {
  name?: string;
  status?: RoomStatus;
  monthlyRent?: number;
  deposit?: number;
  areaSqm?: number;
  description?: string;
  facilities?: string[];
  photos?: string[];
}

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
  | "tile_white"
  | "tile_maroon"
  | "terrazzo"
  | "deck_wood"
  | "concrete_warm"
  | "concrete_paver";

export interface WallOpening {
  side: WallSide;
  type:
    | "door"
    | "door_transom"
    | "window"
    | "nako_grille"
    | "nako_louver"
    | "green_screen_window"
    | "archway"
    | "sliding_glass"
    | "roster"
    | "stair_gap";
  /** Offset along the wall from its center in meters */
  offset: number;
  width: number;
  height?: number;
  sillHeight?: number;
  frameColor?: string;
  doorColor?: string;
  rosterColor?: string;
  hasMeshTransom?: boolean;
  curtainColor?: string;
}

export type FurnitureKind =
  | "bed_single"
  | "bed_queen"
  | "bed_single_white"
  | "floor_mattress"
  | "wardrobe"
  | "desk_set"
  | "study_desk_compact"
  | "ac_unit"
  | "sofa"
  | "sofa_futon"
  | "coffee_table"
  | "bistro_set_black"
  | "woven_table"
  | "folding_table_batik"
  | "tv_console"
  | "dining_set"
  | "kitchen_counter"
  | "kitchen_plaid_sink"
  | "fridge"
  | "toilet"
  | "vanity_sink"
  | "wastafel_wall"
  | "shower"
  | "plant"
  | "rug"
  | "patio_set"
  | "shoe_rack"
  | "shoe_rack_white"
  | "garment_rack_white"
  | "metal_shelf_rack"
  | "wall_shelf"
  | "wall_art_trio"
  | "outdoor_toilet_shed"
  | "washing_machine"
  | "mezzanine_loft"
  | "wall_fan"
  | "drying_rack"
  | "motorbike"
  | "bed_single_floral"
  | "table_teal_orange"
  | "builtin_wood_closet"
  | "ceiling_fan_white"
  | "dining_set_floral"
  | "understair_kitchenette"
  | "kost_kitchen_lpg"
  | "wood_wardrobe_mirror"
  | "kwh_meters"
  | "doormat_striped"
  | "bed_non_ac_floral"
  | "wardrobe_non_ac_mirror"
  | "desk_batik_swivel"
  | "dining_non_ac_floral"
  | "kitchen_non_ac_tiled"
  | "kwh_meters_non_ac"
  | "bookshelf"
  | "nightstand"
  | "armchair"
  | "floor_lamp";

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
  railingStyle?: "glass" | "white_bars" | "horizontal_bars";
  /** Skip floor slab & badge (used for upper double-height atrium/void wrappers) */
  isVoid?: boolean;
  /** Skip ceiling slab (used for lower double-height rooms & open courtyards) */
  openCeiling?: boolean;
  /** Render a ceiling skylight cutout and hanging pendant bulb */
  hasSkylight?: boolean;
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
  style?: "wood" | "white_steel" | "kost_concrete_iron" | "l_wrought_iron";
  railingSide?: "left" | "right" | "both" | "none";
}

export interface BuildingSpec {
  lotWidth: number;
  lotDepth: number;
  floorHeight: number;
  floorCount: number;
  roofStyle:
    | "tropical_gable"
    | "modern_flat"
    | "parapet_mono_red"
    | "stepped_modern_flat"
    | "non_ac_stepped_flat";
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
    mezzanineCompound?: boolean;
    kostAchmadRaihanCompound?: boolean;
    /** @deprecated Use kostAchmadRaihanCompound */
    kostAcCompound?: boolean;
    /** @deprecated Use kostAchmadRaihanCompound */
    kostNonAcCompound?: boolean;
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

export interface BuildingUpdatePayload {
  building: BuildingSpec;
}

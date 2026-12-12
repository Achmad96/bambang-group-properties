import type { FurnitureKind } from "@/types/property";
import type { FurnitureComponent } from "./primitives";
import { BATH_UTILITY_FURNITURE } from "./bath-utility";
import { BEDROOM_FURNITURE } from "./bedroom";
import { DECOR_FURNITURE } from "./decor";
import { KITCHEN_FURNITURE } from "./kitchen";
import { LIVING_FURNITURE } from "./living";
import { STUDY_FURNITURE } from "./study";

export const FURNITURE_REGISTRY: Record<FurnitureKind, FurnitureComponent> = {
  ...BEDROOM_FURNITURE,
  ...LIVING_FURNITURE,
  ...STUDY_FURNITURE,
  ...KITCHEN_FURNITURE,
  ...BATH_UTILITY_FURNITURE,
  ...DECOR_FURNITURE,
};

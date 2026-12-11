import type { KostGender, Property, RoomSpec, RoomStatus } from "@/types/property";
import type { Locale } from "@/lib/i18n/config";
import { TRANSLATIONS } from "@/lib/i18n/translations";

export function getGenderMeta(
  gender?: KostGender,
  locale: Locale = "id"
): {
  label: string;
  badgeClass: string;
} {
  const t = TRANSLATIONS[locale].gender;
  switch (gender) {
    case "putri":
      return {
        label: t.putri,
        badgeClass: "border-[#D8C7BF] bg-[#F7F1ED] text-[#7D3A24]",
      };
    case "putra":
      return {
        label: t.putra,
        badgeClass: "border-[#C5D1CC] bg-[#EEF3F0] text-[#234E3C]",
      };
    case "campur":
    default:
      return {
        label: t.campur,
        badgeClass: "border-[#D5CEC2] bg-[#F3EFE7] text-[#3E3A34]",
      };
  }
}

export function formatIDR(amount: number, locale: Locale = "id"): string {
  if (!amount || amount <= 0) return TRANSLATIONS[locale].status.included;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusMeta(
  status: RoomStatus,
  locale: Locale = "id"
): {
  label: string;
  badgeClass: string;
  dotClass: string;
  hex: string;
} {
  const t = TRANSLATIONS[locale].status;
  switch (status) {
    case "available":
      return {
        label: t.available,
        badgeClass: "border-[#BBD2C6] bg-[#EDF5F0] text-[#1E4B39]",
        dotClass: "bg-[#236B4E]",
        hex: "#236B4E",
      };
    case "occupied":
      return {
        label: t.occupied,
        badgeClass: "border-[#E3C7C3] bg-[#F9EFED] text-[#8E2F26]",
        dotClass: "bg-[#B64137]",
        hex: "#B64137",
      };
    case "maintenance":
      return {
        label: t.maintenance,
        badgeClass: "border-[#E3D1B0] bg-[#FAF4E8] text-[#7F5215]",
        dotClass: "bg-[#B87A24]",
        hex: "#B87A24",
      };
  }
}

export function getPropertyAvailabilitySummary(property: Property): {
  totalUnits: number;
  availableUnits: number;
  startingRent: number;
  isAvailable: boolean;
} {
  if (property.type === "rented_house") {
    const isAvailable = property.wholePropertyStatus === "available";
    return {
      totalUnits: 1,
      availableUnits: isAvailable ? 1 : 0,
      startingRent: property.wholePropertyRent ?? 0,
      isAvailable,
    };
  }

  const rentableRooms = property.building.rooms.filter((r) => r.rentable);
  const availableRooms = rentableRooms.filter((r) => r.status === "available");
  const rents = rentableRooms
    .map((r) => r.monthlyRent)
    .filter((v) => v > 0);
  const startingRent = rents.length > 0 ? Math.min(...rents) : 0;

  return {
    totalUnits: rentableRooms.length,
    availableUnits: availableRooms.length,
    startingRent,
    isAvailable: availableRooms.length > 0,
  };
}

export function buildWhatsAppUrl(
  property: Property,
  room?: RoomSpec | null,
  locale: Locale = "id"
): string {
  const cleanNumber = property.whatsappNumber.replace(/[^\d]/g, "");
  const wa = TRANSLATIONS[locale].whatsapp;
  let text: string;

  if (property.type === "boarding_house" && room && room.rentable) {
    text = wa.boardingRoom(
      property.name,
      room.name,
      formatIDR(room.monthlyRent, locale)
    );
  } else if (property.type === "rented_house") {
    const pricePart = property.wholePropertyRent
      ? ` (${formatIDR(property.wholePropertyRent, locale)}${locale === "id" ? "/bulan" : "/month"})`
      : "";
    text = wa.rentedHouse(property.name, pricePart);
  } else {
    text = wa.general(property.name);
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

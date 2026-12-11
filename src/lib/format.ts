import type { KostGender, Property, RoomSpec, RoomStatus } from "@/types/property";

export function getGenderMeta(gender?: KostGender): {
  label: string;
  badgeClass: string;
} {
  switch (gender) {
    case "putri":
      return {
        label: "Kost Putri Eksklusif",
        badgeClass: "bg-pink-50 text-pink-800 border-pink-200",
      };
    case "putra":
      return {
        label: "Kost Putra",
        badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
      };
    case "campur":
    default:
      return {
        label: "Kost Campur Eksklusif",
        badgeClass: "bg-amber-50 text-amber-900 border-amber-200",
      };
  }
}

export function formatIDR(amount: number): string {
  if (!amount || amount <= 0) return "Included";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getStatusMeta(status: RoomStatus): {
  label: string;
  badgeClass: string;
  dotClass: string;
  hex: string;
} {
  switch (status) {
    case "available":
      return {
        label: "Available",
        badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
        dotClass: "bg-emerald-500",
        hex: "#22a06b",
      };
    case "occupied":
      return {
        label: "Occupied",
        badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
        dotClass: "bg-rose-500",
        hex: "#d9534f",
      };
    case "maintenance":
      return {
        label: "Maintenance",
        badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
        dotClass: "bg-amber-500",
        hex: "#d9822b",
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
  room?: RoomSpec | null
): string {
  const cleanNumber = property.whatsappNumber.replace(/[^\d]/g, "");
  let text: string;

  if (property.type === "boarding_house" && room && room.rentable) {
    text = `Hello Bambang Group Properties! I just explored ${property.name} in 3D and I'm interested in ${room.name} (${formatIDR(room.monthlyRent)}/month). Is it still available for a visit?`;
  } else if (property.type === "rented_house") {
    const pricePart = property.wholePropertyRent
      ? ` (${formatIDR(property.wholePropertyRent)}/month)`
      : "";
    text = `Hello Bambang Group Properties! I just toured ${property.name}${pricePart} in 3D. Could we schedule a viewing?`;
  } else {
    text = `Hello Bambang Group Properties! I'd like to inquire about available units at ${property.name}.`;
  }

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

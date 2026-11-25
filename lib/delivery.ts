// Placeholder fees: replace with the brand's real delivery prices.
export const DELIVERY_ZONES = [
  { id: "lekki-phase-1", label: "Lekki Phase 1", fee: 1500 },
  { id: "lekki-ajah", label: "Lekki to Ajah", fee: 2500 },
  { id: "victoria-island", label: "Victoria Island", fee: 2000 },
  { id: "ikoyi", label: "Ikoyi", fee: 2000 },
  { id: "yaba-surulere", label: "Yaba and Surulere", fee: 3500 },
  { id: "ikeja", label: "Ikeja", fee: 4000 },
  { id: "pickup", label: "Pick up from the store", fee: 0 },
] as const;

export type DeliveryZoneId = (typeof DELIVERY_ZONES)[number]["id"];

export const getZone = (id: string) => DELIVERY_ZONES.find((z) => z.id === id);

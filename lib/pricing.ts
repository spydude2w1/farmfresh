export const RATES = {
  alphonso: 200,  // ₹ per kg
  rumani:   170,
  totapuri: 130,
} as const;

export const FIXED_BOXES = {
  alphonso_box: { alphonso: 5, rumani: 0, totapuri: 0, price: 1000, label: "Alphonso Harvest Box" },
  rumani_box:   { alphonso: 0, rumani: 5, totapuri: 0, price: 850,  label: "Apple Mango Box" },
  totapuri_box: { alphonso: 0, rumani: 0, totapuri: 5, price: 650,  label: "Totapuri Juice Box" },
} as const;

export interface OrderQuantities {
  alphonso_kg: number;
  totapuri_kg: number;
  rumani_kg: number;
}

export function calculatePrice(qty: OrderQuantities): number {
  return (
    qty.alphonso_kg * RATES.alphonso +
    qty.rumani_kg   * RATES.rumani   +
    qty.totapuri_kg * RATES.totapuri
  );
}

export function getTotalKg(qty: OrderQuantities): number {
  return qty.alphonso_kg + qty.rumani_kg + qty.totapuri_kg;
}

export function getEffectiveRate(qty: OrderQuantities): number {
  const total = getTotalKg(qty);
  if (total === 0) return 0;
  return Math.round(calculatePrice(qty) / total);
}

export interface OrderQuantities {
  alphonso_kg: number;
  totapuri_kg: number;
  rumani_kg: number;
}

export interface InventoryData {
  alphonso_total_kg: number;
  totapuri_total_kg: number;
  rumani_total_kg: number;
  alphonso_reserved_kg: number;
  totapuri_reserved_kg: number;
  rumani_reserved_kg: number;
}

export interface InventoryRemaining {
  alphonso: { total: number; reserved: number; remaining: number };
  totapuri: { total: number; reserved: number; remaining: number };
  rumani:   { total: number; reserved: number; remaining: number };
}

export type OrderStatus = 'reserved' | 'confirmed' | 'dispatched' | 'delivered';
export type BoxType = 'alphonso_box' | 'rumani_box' | 'totapuri_box' | 'custom';

export type DeliveryArea =
  | 'Whitefield' | 'Indiranagar' | 'HSR Layout' | 'Sarjapur'
  | 'Koramangala' | 'JP Nagar' | 'Marathahalli' | 'Electronic City'
  | 'Hebbal' | 'Yelahanka' | 'Other';

export interface Order {
  id: string;
  name: string;
  phone: string;
  area: DeliveryArea;
  alphonso_kg: number;
  totapuri_kg: number;
  rumani_kg: number;
  total_kg: number;
  estimated_price: number;
  box_type: BoxType;
  status: OrderStatus;
  created_at: string;
}

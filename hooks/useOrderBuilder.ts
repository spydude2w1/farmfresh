import { useState } from 'react';
import { OrderQuantities, BoxType } from '@/types';
import { calculatePrice, getTotalKg, FIXED_BOXES } from '@/lib/pricing';
import { MIN_ORDER_KG } from '@/lib/constants';

export function useOrderBuilder() {
  const [quantities, setQuantities] = useState<OrderQuantities>({
    alphonso_kg: 0,
    totapuri_kg: 0,
    rumani_kg: 0,
  });
  const [boxType, setBoxType] = useState<BoxType>('custom');
  const [mode, setMode] = useState<'fixed' | 'custom'>('fixed');

  const totalKg = getTotalKg(quantities);
  const price = calculatePrice(quantities);
  const isValid = totalKg >= MIN_ORDER_KG;

  function selectFixedBox(type: Exclude<BoxType, 'custom'>) {
    setBoxType(type);
    const box = FIXED_BOXES[type as keyof typeof FIXED_BOXES];
    if (box) {
      setQuantities({
        alphonso_kg: box.alphonso,
        rumani_kg: box.rumani,
        totapuri_kg: box.totapuri,
      });
    }
  }

  function updateQuantity(variety: keyof OrderQuantities, value: number) {
    setBoxType('custom');
    setQuantities((prev) => ({ ...prev, [variety]: value }));
  }

  function handleTabSwitch(newMode: 'fixed' | 'custom') {
    setMode(newMode);
    if (newMode === 'custom' && boxType !== 'custom') {
      setBoxType('custom');
    }
  }

  function reset() {
    setMode('fixed');
    setBoxType('custom');
    setQuantities({ alphonso_kg: 0, totapuri_kg: 0, rumani_kg: 0 });
  }

  return {
    quantities,
    boxType,
    mode,
    setMode: handleTabSwitch,
    totalKg,
    price,
    isValid,
    selectFixedBox,
    updateQuantity,
    reset,
  };
}

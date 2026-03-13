"use client";

import { NumberTicker } from "@/components/ui/number-ticker";
import { capitalize } from "@/lib/utils";
import { OrderQuantities } from "@/types";
import { RATES } from "@/lib/pricing";

interface OrderSummaryProps {
  quantities: OrderQuantities;
  totalKg: number;
  price: number;
}

export function OrderSummary({ quantities, totalKg, price }: OrderSummaryProps) {
  const items = Object.entries(quantities)
    .filter(([_, kg]) => kg > 0)
    .map(([key, kg]) => {
      const variety = key.replace("_kg", "");
      const pricePerKg = RATES[variety as keyof typeof RATES];
      const lineTotal = kg * pricePerKg;
      return {
        variety,
        kg,
        lineTotal,
      };
    });

  return (
    <div className="w-full rounded-[14px] border-[0.5px] border-white/10 bg-white/5 p-5 backdrop-blur-[10px]">
      <h3 className="mb-4 text-[14px] font-medium tracking-[0.04em] text-white/50 uppercase">
        Pre-order Summary
      </h3>

      {items.length === 0 ? (
        <div className="flex items-center text-[13px] font-normal leading-[1.5] text-white/40">
          No mangoes selected yet.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <div key={i} className="flex w-full items-center justify-between text-[13px] font-normal text-white/60">
              <div className="flex items-center gap-1.5">
                <span className="text-white/80">{capitalize(item.variety)}</span>
                <span>×</span>
                <span>{item.kg} kg</span>
              </div>
              <div className="font-medium text-white/80">₹{item.lineTotal}</div>
            </div>
          ))}

          <div className="mt-2 flex w-full flex-col gap-3 border-t border-white/10 pt-4">
            <div className="flex w-full items-center justify-between">
              <div className="text-[16px] font-medium text-white">Total Weight</div>
              <div className="text-[16px] font-semibold text-white">{totalKg} kg</div>
            </div>
            <div className="flex w-full items-center justify-between">
              <div className="text-[16px] font-medium text-white">Estimated Price</div>
              <div className="text-[18px] font-semibold text-amber-light">
                ₹<NumberTicker value={price} delay={0} />
              </div>
            </div>
          </div>
          {totalKg > 20 && (
            <p className="text-[12px] text-amber-light/80 mt-2 text-center">
              Bulk order — our team will confirm final pricing on WhatsApp
            </p>
          )}
        </div>
      )}
    </div>
  );
}

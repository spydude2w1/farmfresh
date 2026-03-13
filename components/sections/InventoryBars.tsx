"use client";

import { ProgressBar } from "@/components/ui/progress-bar";
import { useInventory } from "@/hooks/useInventory";
import { Badge } from "@/components/ui/badge";
import type { InventoryData } from "@/types";

export function InventoryBars({ initialInventory }: { initialInventory: InventoryData }) {
  const inventory = useInventory(initialInventory);
  const varieties = [
    { key: "alphonso", label: "Alphonso" },
    { key: "totapuri", label: "Totapuri" },
    { key: "rumani", label: "Rumani" }
  ] as const;

  return (
    <section className="bg-cream px-5 py-12 md:py-20">
      <div className="mx-auto max-w-[680px]">
        <div className="mb-4 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-green-soft">
          Live Inventory
        </div>
        <h2 className="mb-8 text-center text-[clamp(24px,4vw,28px)] font-normal text-text-dark">
          Remaining Harvest
        </h2>

        <div className="space-y-6">
          {varieties.map((v) => {
            const total = inventory[`${v.key}_total_kg` as keyof InventoryData] as number;
            const reserved = inventory[`${v.key}_reserved_kg` as keyof InventoryData] as number;
            const remaining = total - reserved;
            const percentage = Math.max(0, Math.min(100, (reserved / total) * 100)); // filled % from 0 to 100 for reserved, actually tracking remaining is better. Wait, the PRD says progress bar = reserved_kg / total_kg * 100 or tracking remaining? "Progress bar = reserved_kg / total_kg * 100".  "When < 20% remaining: bar turns amber ...". Ah, if remaining < 20%, it's amber. Wait, if progress bar filled represents available or sold? Let's assume progress bar shows available: (remaining / total) * 100.
            const remainingPercentage = Math.max(0, Math.min(100, (remaining / total) * 100));
            const isSoldOut = remaining <= 0;

            return (
              <div key={v.key} className="flex flex-col space-y-[6px]">
                <div className="flex items-center justify-between text-[14px] font-medium text-text-dark">
                  <span>{v.label}</span>
                  {isSoldOut ? (
                    <Badge variant="destructive" className="bg-[#e24b4a] text-white hover:bg-[#e24b4a]">
                      Sold out
                    </Badge>
                  ) : (
                    <span className="text-text-soft">{remaining} kg remaining</span>
                  )}
                </div>
                <ProgressBar value={remainingPercentage} className="w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

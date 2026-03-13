"use client";

import { ScrollFloat } from "@/components/ui/scroll-float";
import { VARIETY_COLORS, VARIETY_NOTES, VARIETY_LONG_DESCRIPTIONS } from "@/lib/constants";
import { RATES } from "@/lib/pricing";
import { capitalize } from "@/lib/utils";
import type { InventoryData } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export function VarietyList({ inventory }: { inventory: InventoryData | null }) {
  const varieties = ["alphonso", "totapuri", "rumani"] as const;
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="varieties" className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-[680px]">
        
        <div className="mb-8 text-center">
          <h2 className="text-[28px] font-normal tracking-[-0.025em] text-text-dark md:text-[32px]">
            The Harvest
          </h2>
          <p className="mt-2 text-[15px] font-light text-text-mid">
            Three distinct varieties, all organically grown.
          </p>
        </div>

        <div className="space-y-[1px] bg-black/5">
          {varieties.map((variety, index) => {
            const color = VARIETY_COLORS[variety];
            const note = VARIETY_NOTES[variety];
            const price = RATES[variety];
            const name = variety.charAt(0).toUpperCase() + variety.slice(1);
            
            // Calculate remaining
            let remaining = 0;
            if (inventory) {
              const total = inventory[`${variety}_total_kg`];
              const reserved = inventory[`${variety}_reserved_kg`];
              remaining = total - reserved;
            }

            const longDesc = VARIETY_LONG_DESCRIPTIONS[variety];

            return (
              <ScrollFloat key={variety} delay={index * 0.1} className="w-full bg-white flex flex-col cursor-pointer border-b border-black/[0.04]">
                <button 
                  onClick={() => setExpanded(expanded === variety ? null : variety)}
                  className="flex w-full items-center justify-between p-5 transition-colors duration-150 hover:bg-[#f8f6f0] md:p-6 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative w-[36px] h-[36px] md:w-[48px] md:h-[48px] rounded-lg overflow-hidden flex-shrink-0 border border-black/5 mt-0.5">
                      <Image
                        src={`/images/${variety}.png`}
                        alt={`${name} mango`}
                        fill
                        className="object-cover"
                        sizes="60px"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <div 
                          className="h-[8px] w-[8px] flex-shrink-0 rounded-full" 
                          style={{ backgroundColor: color }}
                        />
                        <h3 className="text-[16px] font-medium leading-tight text-text-dark">
                          {name}
                        </h3>
                      </div>
                      <p className="mt-1 max-w-[280px] text-[13px] font-normal leading-[1.5] text-text-soft md:text-[14px]">
                        {note}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[15px] font-medium text-green-deep md:text-[16px]">
                      ₹{price}/kg
                    </div>
                    <div className="mt-1 text-[12px] font-normal text-text-soft">
                      {inventory ? `~${remaining} kg remaining` : '-'}
                    </div>
                  </div>
                </button>

                <AnimatePresence>
                  {expanded === variety && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 md:px-6 md:pb-6 flex gap-5 items-start bg-[#f8f6f0]/30 pt-2 border-t border-black/[0.02]">
                        <div className="relative w-[80px] h-[80px] md:w-[100px] md:h-[100px] rounded-xl overflow-hidden flex-shrink-0 border border-black/5 shadow-sm">
                          <Image src={`/images/${variety}.png`} alt={name} fill className="object-cover" sizes="100px" />
                        </div>
                        <p className="text-[13px] md:text-[14px] text-text-mid leading-relaxed font-light mt-1">
                          {longDesc}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </ScrollFloat>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useOrderBuilder } from "@/hooks/useOrderBuilder";
import { BoxCard } from "./BoxCard";
import { SliderRow } from "./SliderRow";
import { OrderSummary } from "./OrderSummary";
import { OrderForm } from "./OrderForm";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { FIXED_BOXES } from "@/lib/pricing";
import { AnimatePresence, motion } from "framer-motion";
import type { InventoryData } from "@/types";

export function OrderBuilder({ inventory }: { inventory: InventoryData | null }) {
  const {
    quantities,
    boxType,
    mode,
    setMode,
    totalKg,
    price,
    isValid,
    selectFixedBox,
    updateQuantity,
  } = useOrderBuilder();

  const getRemaining = (variety: string) => {
    if (!inventory) return 0;
    const total = inventory[`${variety}_total_kg` as keyof InventoryData] as number;
    const reserved = inventory[`${variety}_reserved_kg` as keyof InventoryData] as number;
    const hardLimit = variety === "rumani" ? 30 : 50;
    return Math.min(hardLimit, Math.max(0, total - reserved));
  };

  return (
    <section id="order" className="bg-green-deep px-5 py-16 text-white md:py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="mx-auto flex w-full max-w-[560px] flex-col"
      >
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-[28px] font-normal leading-tight md:text-[32px]">
            Pre-book your harvest
          </h2>
          <p className="text-[15px] font-normal text-white/70">
            Select a box or build a custom mix. No payment now.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="relative mx-auto mb-10 flex w-[280px] items-center rounded-pill border border-white/10 bg-white/5 p-1 shadow-sm backdrop-blur-[10px]">
          <button
            onClick={() => setMode("fixed")}
            className="relative z-10 w-1/2 rounded-pill py-[7px] text-[13px] font-medium transition-colors md:text-[14px]"
            style={{ color: mode === "fixed" ? "#fff" : "rgba(255,255,255,0.6)" }}
          >
            Fixed boxes
          </button>
          <button
            onClick={() => setMode("custom")}
            className="relative z-10 w-1/2 rounded-pill py-[7px] text-[13px] font-medium transition-colors md:text-[14px]"
            style={{ color: mode === "custom" ? "#fff" : "rgba(255,255,255,0.6)" }}
          >
            Build custom
          </button>

          <AnimatePresence>
            <motion.div
              layoutId="tab-indicator"
              className="absolute bottom-1 top-1 w-[134px] rounded-pill bg-white/10"
              initial={false}
              animate={{
                left: mode === "fixed" ? 4 : 142,
              }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          </AnimatePresence>
        </div>

        {/* Tab Content */}
        <div className="mb-12">
          <AnimatePresence mode="popLayout">
            {mode === "fixed" ? (
              <motion.div
                key="fixed"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col gap-4"
              >
                {Object.entries(FIXED_BOXES).map(([key, box]) => (
                  <BoxCard
                    key={key}
                    title={box.label}
                    description={`100% ${Object.keys(box).find((k) => (box as any)[k] > 0) || ""}.`}
                    price={box.price}
                    weight={5}
                    isFeatured={key === "alphonso_box"}
                    isSelected={boxType === key}
                    onSelect={() => selectFixedBox(key as any)}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="custom"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex flex-col gap-8 rounded-xl border-[0.5px] border-white/10 bg-white/5 p-6 backdrop-blur-[8px]"
              >
                <div className="mx-auto -mt-2 mb-2 w-full text-center text-[13px] font-medium text-amber-light opacity-80 backdrop-blur-[2px]">
                  Custom mix — {totalKg} kg total
                </div>
                {(["alphonso", "totapuri", "rumani"] as const).map((variety) => (
                  <SliderRow
                    key={variety}
                    variety={variety}
                    maxKg={getRemaining(variety)}
                    value={quantities[`${variety}_kg` as keyof typeof quantities]}
                    onChange={(val) => updateQuantity(`${variety}_kg` as any, val)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="mb-10 w-full">
          <OrderSummary quantities={quantities} totalKg={totalKg} price={price} />
        </div>

        {/* Form */}
        <div className="w-full">
          <OrderForm
            quantities={quantities}
            boxType={boxType}
            isValidOrder={isValid}
          />
        </div>
      </motion.div>
    </section>
  );
}

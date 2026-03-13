"use client";

import { motion } from "framer-motion";
import AnimatedGradientText from "@/components/ui/animated-gradient-text";
import { SplitText } from "@/components/ui/split-text";
import { useEffect, useState } from "react";
import { ArrowDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import type { InventoryData } from "@/types";

export function Hero({ inventory }: { inventory: InventoryData | null }) {
  const [scrolled, setScrolled] = useState(false);

  const alphaRemaining = inventory ? inventory.alphonso_total_kg - inventory.alphonso_reserved_kg : 0;
  const totaRemaining = inventory ? inventory.totapuri_total_kg - inventory.totapuri_reserved_kg : 0;
  const rumaRemaining = inventory ? inventory.rumani_total_kg - inventory.rumani_reserved_kg : 0;


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) setScrolled(true);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-gradient-to-br from-green-deep via-green-mid to-green-soft px-5 py-24 pb-32 md:pb-32 lg:flex-row lg:items-center lg:justify-start lg:px-20 lg:py-0">
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero_orchard.png"
          alt="Mango farm — Farm-Fresh Mangoes"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-green-deep/80 via-green-deep/60 to-green-deep/85" />
      </div>
      {/* Background Orbs */}
      <div className="absolute -right-10 -top-16 h-[340px] w-[340px] rounded-[50%] bg-amber-light opacity-[0.22] blur-[60px] [animation:drift_8s_ease-in-out_infinite]" />
      <div className="absolute -left-16 bottom-[80px] h-[220px] w-[220px] rounded-[50%] bg-green-soft opacity-[0.22] blur-[60px] [animation:drift-reverse_11s_ease-in-out_infinite]" />

      <div className="relative z-10 w-full max-w-xl text-left lg:w-1/2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <AnimatedGradientText className="mb-6 -ml-1">
            <span className="text-amber-light tracking-wide">
              Bangalore · Pre-booking open · 2026 harvest
            </span>
          </AnimatedGradientText>

          <h1
            className={[
              'mb-5',
              'text-[clamp(36px,8vw,64px)]',
              'font-light',
              'tracking-[-0.03em]',
              'leading-[1.08]',
              'text-white',
              '[text-shadow:0_2px_24px_rgba(0,0,0,0.45),_0_1px_4px_rgba(0,0,0,0.3)]',
            ].join(' ')}
          >
            Farm-Fresh{' '}
            <em className="not-italic text-amber-light [text-shadow:0_2px_24px_rgba(0,0,0,0.3)]">
              Mangoes
            </em>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-10 max-w-md text-lg font-normal leading-[1.3] tracking-[-0.02em] text-white/80"
          >
            Harvested in the morning, delivered fresh to Bangalore. Organically grown on our family farm, naturally ripened, and hand-packed.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-12 flex flex-col gap-4 sm:flex-row"
        >
          <button
            onClick={() => scrollToSection("order")}
            className="group flex items-center justify-center gap-2 rounded-pill bg-amber-light px-7 py-[13px] text-sm font-medium tracking-[-0.01em] text-green-deep transition-all hover:bg-amber-light/90"
          >
            Pre-book now
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => scrollToSection("farm-story")}
            className="rounded-pill border-[0.5px] border-white/25 bg-white/10 px-7 py-[13px] text-sm font-medium tracking-[-0.01em] text-white/85 backdrop-blur-[8px] transition-all hover:bg-white/15"
          >
            See the farm
          </button>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.8 } },
          }}
          className="flex flex-wrap items-center gap-2"
        >
          {["Organically grown", "Naturally ripened", "Limited seasonal harvest", "No middlemen"].map(
            (chip, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0, transition: { ease: [0.25, 0.1, 0.25, 1] } },
                }}
                className="rounded-pill border-[0.5px] border-white/20 bg-white/5 px-3 py-[5px] text-[11px] font-medium tracking-[0.04em] text-white/60"
              >
                {chip}
              </motion.div>
            )
          )}
        </motion.div>
      </div>

      {!scrolled && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5, duration: 1 }}
           className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:bottom-12 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex h-10 w-6 items-center justify-center rounded-full border border-white/30"
          >
            <ArrowDown className="h-3 w-3 text-white/50" />
          </motion.div>
        </motion.div>
      )}



      {inventory && (
        <div className="absolute bottom-8 right-6 lg:right-12 z-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-3 hidden sm:block">
          <p className="text-[11px] text-white/60 uppercase tracking-widest mb-1">
            Available this season
          </p>
          <p className="text-[22px] font-light text-white tabular-nums">
            {Math.round(alphaRemaining + totaRemaining + rumaRemaining)} kg
          </p>
          <p className="text-[11px] text-amber-light/80">across 3 varieties</p>
        </div>
      )}
    </section>
  );
}

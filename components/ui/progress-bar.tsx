"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0 to 100
  className?: string;
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const isCritical = value < 10;
  const isWarning = value >= 10 && value < 30;

  let fillClass = "bg-green-soft";
  if (isWarning) fillClass = "bg-amber-warm";
  if (isCritical) fillClass = "bg-[#e24b4a]";
  
  const trackClass = "bg-black/10 dark:bg-white/10";

  return (
    <div className={cn("w-full h-[6px] rounded-[3px] overflow-hidden", trackClass, className)}>
      <motion.div
        className={cn("h-full rounded-[3px]", fillClass)}
        initial={{ width: 0 }}
        animate={{ 
          width: `${value}%`,
          opacity: value < 20 ? [1, 0.6, 1] : 1
        }}
        transition={{
          width: { duration: 0.8, ease: "easeOut" },
          opacity: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
        }}
      />
    </div>
  );
}

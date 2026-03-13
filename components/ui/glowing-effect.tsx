"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

export function GlowingEffect({
  children,
  className,
  active = true,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <div className={cn("relative group", className)}>
      <motion.div
        animate={{ opacity: active ? [0.4, 0.8, 0.4] : 0 }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute -inset-[2px] rounded-full bg-amber-light pointer-events-none blur-sm opacity-0 transition-opacity"
        style={{ opacity: active ? 0.4 : 0 }}
      />
      {children}
    </div>
  );
}

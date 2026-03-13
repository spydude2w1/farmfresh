"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "up" | "down" | "left" | "right";
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
}

export function BlurFade({
  children,
  className,
  variant,
  duration = 0.5,
  delay = 0,
  yOffset = 24,
  inView = false,
}: BlurFadeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const isEnabled = inView ? isInView : true;

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isEnabled ? "visible" : "hidden"}
        exit="hidden"
        variants={{
          hidden: { y: yOffset, opacity: 0, filter: "blur(6px)" },
          visible: { y: -yOffset, opacity: 1, filter: "blur(0px)" },
        }}
        transition={{
          delay: delay,
          duration,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

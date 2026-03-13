"use client";

import { motion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedNumber({ value }: { value: number }) {
  const springValue = useSpring(value, { stiffness: 120, damping: 20 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    springValue.set(value);
  }, [value, springValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplay(Number(latest.toFixed(1)));
    });
  }, [springValue]);

  return <span>{display}</span>;
}

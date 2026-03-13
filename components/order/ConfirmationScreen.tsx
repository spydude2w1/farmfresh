"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface OrderData {
  id: string;
  name: string;
  phone: string;
  total_kg: number;
}

export function ConfirmationScreen({ order }: { order: OrderData | null }) {
  if (!order) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-5 py-24">
        <div className="text-center text-[16px] text-text-dark">Order not found.</div>
      </div>
    );
  }

  const handleShare = async () => {
    const text = `I just pre-booked fresh mangoes from Farm-Fresh Mangoes! You can too:`;
    const url = window.location.origin;

    if (navigator.share) {
      try {
        await navigator.share({ title: "Farm-fresh Mangoes", text, url });
      } catch (err) {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`);
      }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`);
    }
  };

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 py-24 text-center">
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-pale/50 shadow-inner">
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-green-deep"
        >
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            d="M20 6 9 17l-5-5"
          />
        </motion.svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="mx-auto flex max-w-[400px] flex-col items-center"
      >
        <h1 className="mb-4 text-[28px] font-normal leading-tight text-text-dark md:text-[32px]">
          Pre-order Confirmed
        </h1>
        
        <p className="mb-8 text-[15px] font-normal leading-[1.6] text-text-mid">
          Thank you, {order.name.split(" ")[0]}. We have reserved{" "}
          <span className="font-medium text-text-dark">{order.total_kg} kg</span> of mangoes for you.
          <br />
          <br />
          We'll WhatsApp you on <span className="font-medium text-text-dark">{order.phone}</span> when the harvest begins to arrange delivery.
        </p>

        <button
          onClick={handleShare}
          className="rounded-pill bg-amber-light px-7 py-[13px] text-[14px] font-medium tracking-[-0.01em] text-green-deep transition-all hover:bg-amber-light/90 shadow-sm"
        >
          Tell a friend
        </button>
      </motion.div>
    </div>
  );
}

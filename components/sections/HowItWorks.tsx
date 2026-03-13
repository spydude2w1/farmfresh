"use client";

import { BlurFade } from "@/components/ui/blur-fade";

export function HowItWorks() {
  const steps = [
    {
      title: "Reserve online",
      description: "Select your mangoes and delivery area. No payment required right now.",
    },
    {
      title: "We harvest & WhatsApp you",
      description: "When the fruit is perfectly mature, we pick it and text you to confirm delivery and payment.",
    },
    {
      title: "Delivered to Bangalore",
      description: "Fresh from the farm to your door within 12 hours of harvesting, naturally ripened en route.",
    },
  ];

  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-[900px]">
        <div className="mb-12 text-center text-[28px] font-normal tracking-[-0.025em] text-text-dark md:text-[32px]">
          How Pre-booking Works
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <BlurFade key={index} delay={0.1 + index * 0.1} inView={true}>
              <div className="relative overflow-hidden rounded-lg border border-black/[0.07] bg-white p-6 shadow-sm flex flex-col justify-start h-[200px] md:h-full">
                <div className="absolute -right-4 -top-6 text-[120px] font-light leading-none text-green-pale opacity-50 pointer-events-none select-none">
                  {index + 1}
                </div>
                <div className="relative z-10 w-full pt-4">
                  <h3 className="mb-2 text-[18px] font-medium leading-tight text-text-dark">
                    {step.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[1.6] text-text-mid">
                    {step.description}
                  </p>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}

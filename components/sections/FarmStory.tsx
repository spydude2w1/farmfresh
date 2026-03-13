"use client";

import { BlurFade } from "@/components/ui/blur-fade";
import { NumberTicker } from "@/components/ui/number-ticker";
import Image from "next/image";

export function FarmStory() {
  return (
    <section id="farm-story" className="bg-cream px-5 py-14 md:py-24">
      <div className="mx-auto max-w-[720px]">
        <BlurFade delay={0.1} inView={true} yOffset={24}>
          <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.12em] text-green-soft">
            Our Farm
          </div>
          
          <h2 className="mb-6 text-[clamp(24px,5vw,32px)] font-normal leading-[1.2] tracking-[-0.025em] text-text-dark">
            Three generations of mango farming, done the slow way.
          </h2>
          
          <div className="mb-12 space-y-4 text-[15px] font-light leading-[1.75] text-text-mid md:text-[16px]">
            <p>
              These trees were a part of a uniform mango orchard spanning over 30 acres, which were later divided among us, it has over 4 different varieties of mangoes, namely Sindhura, Alphonso, Rumani and Totapuri.
            </p>
            <p>
              As it's our own personal farm, we do not use any sort of medicines or chemical ripening agents in the process of growing the mangoes. There is no interference with the natural growing process. We don't use chemical ripening agents like carbide. We don't artificially force early flowering. The mangoes stay on the tree until they are ready, and we harvest them by hand in the cool morning air. By the Evening, they are on their way to Bangalore.
            </p>
          </div>

          <div className="grid grid-cols-3 divide-x divide-black/[0.06] rounded-xl border border-black/[0.06] bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center justify-center space-y-1">
              <div className="text-2xl font-normal text-green-deep md:text-3xl">
                <NumberTicker value={33} delay={0.2} />
              </div>
              <div className="text-[12px] font-normal tracking-[0.02em] text-text-soft">
                Trees
              </div>
            </div>
            
            <div className="flex flex-col items-center justify-center space-y-1">
              <div className="text-2xl font-normal text-green-deep md:text-3xl">
                <NumberTicker value={13} delay={0.3} />
              </div>
              <div className="text-[12px] font-normal tracking-[0.02em] text-text-soft">
                Years Old
              </div>
            </div>

            <div className="flex flex-col items-center justify-center space-y-1">
              <div className="text-2xl font-normal text-green-deep md:text-3xl">
                ~<NumberTicker value={3} delay={0.4} />T
              </div>
              <div className="text-[12px] font-normal tracking-[0.02em] text-text-soft">
                Harvest
              </div>
            </div>
          </div>

          <div className="relative mt-10 h-[280px] md:h-[400px] rounded-xl overflow-hidden">
            <Image
              src="/images/farm_wide.png"
              alt="Our mango orchard — 13-year-old trees in full season"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 1100px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream/60 to-transparent" />
          </div>
        </BlurFade>
      </div>
    </section>
  );
}

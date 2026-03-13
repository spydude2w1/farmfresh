import { createServerSupabaseClient } from '@/lib/supabase/server';
import { Hero } from '@/components/sections/Hero';
import { FarmStory } from '@/components/sections/FarmStory';
import { VarietyList } from '@/components/sections/VarietyList';
import { InventoryBars } from '@/components/sections/InventoryBars';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { OrderBuilder } from '@/components/order/OrderBuilder';
import { Toaster } from 'sonner';
import Image from 'next/image';
import type { InventoryData } from '@/types';

export default async function HomePage() {
  const supabase = await createServerSupabaseClient();
  const { data: inventory, error } = await supabase.from('inventory').select('*').single();

  const safeInventory: InventoryData = inventory ?? {
    alphonso_total_kg:    150,
    totapuri_total_kg:    150,
    rumani_total_kg:      65,
    alphonso_reserved_kg: 0,
    totapuri_reserved_kg: 0,
    rumani_reserved_kg:   0,
  };

  if (error) {
    console.error('[page.tsx] Inventory fetch error:', error.message);
  }

  return (
    <main className="min-h-screen">
      <Hero inventory={safeInventory} />
      <FarmStory />
      <VarietyList inventory={safeInventory} />
      
      <div className="relative h-[140px] overflow-hidden">
        <Image
          src="/images/farm_wide.png"
          alt=""
          fill
          className="object-cover object-[center_40%] scale-[1.02]"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-green-deep/40" />
      </div>

      <InventoryBars initialInventory={safeInventory} />
      <HowItWorks />

      {/* Second image band before Order */}
      <div className="relative h-[80px] w-full overflow-hidden">
        <Image
          src="/images/farm_wide.png"
          alt=""
          fill
          className="object-cover object-[center_60%]"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-green-deep/20" />
      </div>

      <OrderBuilder inventory={safeInventory} />

      <footer className="bg-green-deep pb-12 pt-8 text-center text-[13px] font-normal text-white/40">
        <p>Farm-Fresh Mangoes · Harvested in the morning, delivered fresh to Bangalore.</p>
        <p className="mt-2 text-white/30">Harvest 2026</p>
      </footer>
      <Toaster position="bottom-center" theme="dark" className="rounded-xl border-[0.5px] border-white/10" />
    </main>
  );
}

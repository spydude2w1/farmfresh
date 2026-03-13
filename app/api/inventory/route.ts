import { createServerSupabaseClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function GET() {
  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from('inventory')
    .select('*')
    .eq('id', 1)
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Could not fetch inventory' }, { status: 500 });
  }

  return NextResponse.json({
    alphonso: {
      total:     data.alphonso_total_kg,
      reserved:  data.alphonso_reserved_kg,
      remaining: data.alphonso_total_kg - data.alphonso_reserved_kg,
    },
    totapuri: {
      total:     data.totapuri_total_kg,
      reserved:  data.totapuri_reserved_kg,
      remaining: data.totapuri_total_kg - data.totapuri_reserved_kg,
    },
    rumani: {
      total:     data.rumani_total_kg,
      reserved:  data.rumani_reserved_kg,
      remaining: data.rumani_total_kg - data.rumani_reserved_kg,
    },
  });
}

// Revalidate every 30 seconds — balances freshness with performance
export const revalidate = 30;

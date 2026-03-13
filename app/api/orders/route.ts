import { createServerSupabaseClient } from '@/lib/supabase/server';
import { orderSchema } from '@/lib/validation';
import { calculatePrice } from '@/lib/pricing';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = orderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const supabase = await createServerSupabaseClient();
  const d = parsed.data;

  // Check live inventory
  const { data: inv, error: invErr } = await supabase
    .from('inventory')
    .select('*')
    .eq('id', 1)
    .single();

  if (invErr || !inv) {
    return NextResponse.json({ error: 'Could not verify inventory' }, { status: 500 });
  }

  const alphaRemaining  = inv.alphonso_total_kg - inv.alphonso_reserved_kg;
  const totaRemaining   = inv.totapuri_total_kg - inv.totapuri_reserved_kg;
  const rumaRemaining   = inv.rumani_total_kg   - inv.rumani_reserved_kg;

  if (d.alphonso_kg > alphaRemaining ||
      d.totapuri_kg  > totaRemaining  ||
      d.rumani_kg    > rumaRemaining) {
    return NextResponse.json(
      { error: 'One or more varieties no longer have sufficient inventory for this quantity.' },
      { status: 409 }
    );
  }

  const estimated_price = calculatePrice({
    alphonso_kg: d.alphonso_kg,
    totapuri_kg: d.totapuri_kg,
    rumani_kg:   d.rumani_kg,
  });

  const { data: order, error: insertErr } = await supabase
    .from('orders')
    .insert({
      name:            d.name,
      phone:           d.phone,
      area:            d.area,
      alphonso_kg:     d.alphonso_kg,
      totapuri_kg:     d.totapuri_kg,
      rumani_kg:       d.rumani_kg,
      estimated_price,
      box_type:        d.box_type,
      status:          'reserved',
    })
    .select('id')
    .single();

  if (insertErr || !order) {
    console.error('Order insert error:', insertErr);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }

  return NextResponse.json(
    { orderId: order.id, estimatedPrice: estimated_price },
    { status: 201 }
  );
}

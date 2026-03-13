import { createServerSupabaseClient } from '@/lib/supabase/server';
import { ConfirmationScreen } from '@/components/order/ConfirmationScreen';

export default async function ConfirmPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const id = resolvedParams?.id as string | undefined;

  let order = null;

  if (id) {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from('orders')
      .select('id, name, phone, total_kg')
      .eq('id', id)
      .single();

    order = data;
  }

  return (
    <main className="min-h-[80vh] bg-cream">
      <ConfirmationScreen order={order} />
    </main>
  );
}

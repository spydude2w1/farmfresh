import { useEffect, useState } from 'react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { InventoryData } from '@/types';

export function useInventory(initial: InventoryData) {
  const [inventory, setInventory] = useState(initial);

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    const channel = supabase
      .channel('inventory-changes')
      .on('postgres_changes', {
        event: 'UPDATE',
        schema: 'public',
        table: 'inventory'
      }, payload => {
        console.log('[Realtime] Inventory updated:', payload.new);
        setInventory(payload.new as InventoryData);
      })
      .subscribe((status) => {
        console.log('[Realtime] Connection status:', status);
      });

    return () => { supabase.removeChannel(channel); };
  }, []);

  return inventory;
}

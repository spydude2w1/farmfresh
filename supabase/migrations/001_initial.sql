-- Enable pgcrypto for UUID generation if needed
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE inventory (
  id                     INTEGER PRIMARY KEY DEFAULT 1,
  alphonso_total_kg      NUMERIC(6,1) NOT NULL DEFAULT 150,
  totapuri_total_kg      NUMERIC(6,1) NOT NULL DEFAULT 150,
  rumani_total_kg        NUMERIC(6,1) NOT NULL DEFAULT 65,
  alphonso_reserved_kg   NUMERIC(6,1) NOT NULL DEFAULT 0,
  totapuri_reserved_kg   NUMERIC(6,1) NOT NULL DEFAULT 0,
  rumani_reserved_kg     NUMERIC(6,1) NOT NULL DEFAULT 0,
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed single row
INSERT INTO inventory (id) VALUES (1);

CREATE TABLE orders (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  name               TEXT NOT NULL,
  phone              TEXT NOT NULL,               -- WhatsApp, stored as +91XXXXXXXXXX
  area               TEXT NOT NULL,               -- Bangalore locality
  alphonso_kg        NUMERIC(5,1) NOT NULL DEFAULT 0,
  totapuri_kg        NUMERIC(5,1) NOT NULL DEFAULT 0,
  rumani_kg          NUMERIC(5,1) NOT NULL DEFAULT 0,
  total_kg           NUMERIC(5,1) GENERATED ALWAYS AS
                       (alphonso_kg + totapuri_kg + rumani_kg) STORED,
  estimated_price    INTEGER NOT NULL,             -- in rupees, calculated at submit
  box_type           TEXT NOT NULL,               -- 'alphonso_box' | 'rumani_box' | 'totapuri_box' | 'custom'
  status             TEXT NOT NULL DEFAULT 'reserved',
  notes              TEXT,                        -- internal farmer notes
  whatsapp_sent      BOOLEAN NOT NULL DEFAULT false,
  CHECK (status IN ('reserved', 'confirmed', 'dispatched', 'delivered'))
);

CREATE OR REPLACE FUNCTION update_inventory_on_order()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE inventory SET
    alphonso_reserved_kg = alphonso_reserved_kg + NEW.alphonso_kg,
    totapuri_reserved_kg  = totapuri_reserved_kg  + NEW.totapuri_kg,
    rumani_reserved_kg    = rumani_reserved_kg    + NEW.rumani_kg,
    updated_at            = now()
  WHERE id = 1;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER after_order_insert
  AFTER INSERT ON orders
  FOR EACH ROW EXECUTE FUNCTION update_inventory_on_order();

-- Enable RLS on both tables
ALTER TABLE orders    ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory ENABLE ROW LEVEL SECURITY;

-- Public can read inventory (for live bars)
CREATE POLICY "Public read inventory"
  ON inventory FOR SELECT TO anon USING (true);

-- Public can insert orders (customers pre-booking)
CREATE POLICY "Public insert orders"
  ON orders FOR INSERT TO anon WITH CHECK (true);

-- Authenticated farmer can read and update all orders
CREATE POLICY "Farmer read orders"
  ON orders FOR SELECT TO authenticated USING (true);

CREATE POLICY "Farmer update orders"
  ON orders FOR UPDATE TO authenticated USING (true);

-- Authenticated farmer can update inventory totals
CREATE POLICY "Farmer update inventory"
  ON inventory FOR UPDATE TO authenticated USING (true);

-- Realtime Setup
ALTER PUBLICATION supabase_realtime ADD TABLE inventory;

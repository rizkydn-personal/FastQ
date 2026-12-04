ALTER TABLE products
  ADD COLUMN IF NOT EXISTS barcode text;

CREATE UNIQUE INDEX IF NOT EXISTS products_barcode_unique
  ON products(outlet_id, barcode) WHERE barcode IS NOT NULL AND deleted_at IS NULL;

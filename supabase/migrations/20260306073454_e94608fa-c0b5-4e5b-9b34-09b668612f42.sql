-- Shoe Rack Categories
INSERT INTO categories (id, name, slug, description) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Double Decker Racks', 'double-decker', 'High capacity double decker shoe racks'),
  ('a1000000-0000-0000-0000-000000000002', 'Standard Shoe Racks', 'standard-racks', 'Multi-layer shoe racks for home and shops'),
  ('a1000000-0000-0000-0000-000000000003', 'Premium Models', 'premium-models', 'Premium quality heavy-duty shoe racks'),
  ('a1000000-0000-0000-0000-000000000004', 'Compact Racks', 'compact-racks', 'Space-saving small shoe racks'),
  ('a1000000-0000-0000-0000-000000000005', 'Bulk & Shop Use', 'bulk-shop', 'High capacity racks for shops and showrooms');
-- Seed categories

-- Seed products
INSERT INTO products (name, slug, description, price, compare_at_price, category_id, stock_quantity, is_active, tags) VALUES

-- 5 Layer (30 Pairs)
('Double Decker Shoe Rack - 5 Layer (Coffee Brown)', 'dd-5-layer-coffee', 
'Heavy-duty double decker shoe rack with 5 layers, holding up to 30 pairs. Ideal for shops and homes.', 
6500, 7500, 'a1000000-0000-0000-0000-000000000001', 25, true, ARRAY['shoe rack','double decker','30 pairs','bestseller']),

-- 4 Layer (24 Pairs)
('Double Decker Shoe Rack - 4 Layer (Coffee Brown)', 'dd-4-layer-coffee', 
'Strong and durable 4-layer shoe rack with 24 pair capacity. Space-saving and perfect for daily use.', 
5200, 6000, 'a1000000-0000-0000-0000-000000000001', 30, true, ARRAY['shoe rack','double decker','24 pairs']),

-- 3 Layer (18 Pairs)
('Double Decker Shoe Rack - 3 Layer (Coffee Brown)', 'dd-3-layer-coffee', 
'Compact 3-layer rack designed for 18 pairs. Suitable for small spaces and homes.', 
4200, 4800, 'a1000000-0000-0000-0000-000000000002', 35, true, ARRAY['shoe rack','18 pairs','compact']),

-- 2 Layer (12 Pairs)
('Double Decker Shoe Rack - 2 Layer (Coffee Brown)', 'dd-2-layer-coffee', 
'2-layer shoe rack with 12 pair capacity. Ideal for minimal storage needs.', 
3200, 3800, 'a1000000-0000-0000-0000-000000000004', 40, true, ARRAY['shoe rack','12 pairs','small']),

-- Premium Model
('Premium Heavy Duty Shoe Rack (5 Layer)', 'premium-5-layer', 
'Premium quality steel rack with extra strength and durability for heavy usage.', 
8500, 9500, 'a1000000-0000-0000-0000-000000000003', 15, true, ARRAY['premium','heavy duty','shop use']),

-- Shop Bulk Model
('Showroom Shoe Rack - Bulk Storage (6 Layer)', 'bulk-6-layer', 
'High capacity 6-layer rack designed for shops and showrooms with maximum storage.', 
10500, 12000, 'a1000000-0000-0000-0000-000000000005', 10, true, ARRAY['bulk','shop','high capacity']);
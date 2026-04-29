-- ============================================
-- SUPABASE SCHEMA FOR 5-STORE E-COMMERCE PLATFORM
-- Run this in your Supabase SQL editor
-- ============================================

-- Users table (shared across all stores)
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  mobile VARCHAR(15) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name VARCHAR(100),
  email VARCHAR(150),
  address TEXT,
  city VARCHAR(80),
  state VARCHAR(80),
  pincode VARCHAR(10),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products (shared across all stores)
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL,
  compare_price NUMERIC(10,2),
  category_id UUID REFERENCES categories(id),
  images TEXT[] DEFAULT '{}',
  stock INTEGER DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  tags TEXT[] DEFAULT '{}',
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  store_id VARCHAR(20) NOT NULL,  -- which store placed the order
  status VARCHAR(30) DEFAULT 'pending',
  subtotal NUMERIC(10,2) NOT NULL,
  shipping_charge NUMERIC(10,2) DEFAULT 0,
  discount NUMERIC(10,2) DEFAULT 0,
  total NUMERIC(10,2) NOT NULL,
  shipping_address JSONB NOT NULL,
  payment_method VARCHAR(50) DEFAULT 'cod',
  payment_status VARCHAR(30) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Order items
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_name VARCHAR(200) NOT NULL,
  product_image TEXT,
  quantity INTEGER NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  total NUMERIC(10,2) NOT NULL
);

-- Cart (persisted server-side)
CREATE TABLE IF NOT EXISTS cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  store_id VARCHAR(20) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id, store_id)
);

-- ============================================
-- SEED: Categories
-- ============================================
INSERT INTO categories (name, slug) VALUES
  ('Electronics', 'electronics'),
  ('Fashion', 'fashion'),
  ('Home & Kitchen', 'home-kitchen'),
  ('Sports', 'sports'),
  ('Books', 'books')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- SEED: Sample Products (25 products)
-- ============================================
INSERT INTO products (name, slug, description, price, compare_price, images, stock, sku, tags, is_featured)
SELECT
  p.name, p.slug, p.description, p.price, p.compare_price,
  ARRAY[p.image], p.stock, p.sku, p.tags::TEXT[], p.is_featured
FROM (VALUES
  ('Wireless Noise-Cancelling Headphones', 'wireless-nc-headphones', 'Premium audio with 40hr battery, foldable design, and deep bass.', 3499, 5999, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', 50, 'ELEC-001', '["electronics","audio","featured"]', true),
  ('Smart Watch Pro', 'smart-watch-pro', 'Health tracking, GPS, 5ATM water resistant, AMOLED display.', 8999, 12999, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', 30, 'ELEC-002', '["electronics","wearable"]', true),
  ('Portable Bluetooth Speaker', 'bluetooth-speaker', '360° surround sound, IPX7 waterproof, 24hr playback.', 1999, 3499, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600', 75, 'ELEC-003', '["electronics","audio"]', false),
  ('USB-C 65W Fast Charger', 'usb-c-fast-charger', 'GaN technology, charges laptop + phone simultaneously.', 799, 1299, 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600', 120, 'ELEC-004', '["electronics","accessories"]', false),
  ('Mechanical Keyboard RGB', 'mechanical-keyboard-rgb', 'TKL layout, Cherry MX switches, customizable backlighting.', 4499, 6999, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600', 40, 'ELEC-005', '["electronics","computer"]', true),
  ('Men''s Slim Fit Chinos', 'mens-slim-chinos', 'Premium cotton blend, stretch waistband, 5 colours available.', 899, 1499, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600', 200, 'FASH-001', '["fashion","men"]', false),
  ('Women''s Floral Kurta', 'womens-floral-kurta', 'Rayon fabric, regular fit, festive and casual wear.', 599, 999, 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600', 150, 'FASH-002', '["fashion","women","kurta"]', true),
  ('Unisex Running Shoes', 'running-shoes', 'EVA midsole, mesh upper, anti-slip outsole.', 2299, 3999, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', 80, 'FASH-003', '["fashion","shoes","sports"]', true),
  ('Leather Handbag', 'leather-handbag', 'Genuine leather, spacious compartments, gold-tone hardware.', 3499, 5999, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600', 35, 'FASH-004', '["fashion","women","bags"]', false),
  ('Stainless Steel Water Bottle', 'steel-water-bottle', 'Double-wall insulated, keeps cold 24hr / hot 12hr, 1L.', 599, 999, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600', 200, 'HOME-001', '["home","kitchen","fitness"]', false),
  ('Non-Stick Cookware Set', 'nonstick-cookware-set', '5-piece set, granite coating, induction compatible.', 2799, 4999, 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=600', 45, 'HOME-002', '["home","kitchen"]', true),
  ('LED Desk Lamp', 'led-desk-lamp', 'Touch dimmer, USB charging port, 5 colour temperatures.', 1299, 2199, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600', 60, 'HOME-003', '["home","lighting"]', false),
  ('Bamboo Chopping Board Set', 'bamboo-chopping-board', 'Set of 3, eco-friendly, juice groove, anti-slip feet.', 699, 1199, 'https://images.unsplash.com/photo-1606166325683-e6deb697d301?w=600', 90, 'HOME-004', '["home","kitchen"]', false),
  ('Cotton Bedsheet Set', 'cotton-bedsheet-set', '300 TC pure cotton, king size with 2 pillow covers.', 1499, 2499, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600', 70, 'HOME-005', '["home","bedroom"]', false),
  ('Yoga Mat Pro', 'yoga-mat-pro', '6mm thick, non-slip surface, eco-friendly TPE material.', 1199, 1999, 'https://images.unsplash.com/photo-1601925228008-58e31e5baefb?w=600', 100, 'SPRT-001', '["sports","yoga","fitness"]', true),
  ('Dumbbell Set Adjustable', 'adjustable-dumbbells', '5-30 kg adjustable, rubberised grip, space-saving design.', 4999, 7999, 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600', 25, 'SPRT-002', '["sports","fitness","gym"]', true),
  ('Badminton Racket Pro', 'badminton-racket', 'Carbon fibre frame, light 85g, intermediate-advanced level.', 1799, 2999, 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=600', 55, 'SPRT-003', '["sports","badminton"]', false),
  ('Football Official Size 5', 'football-size-5', 'FIFA quality pro, thermal bonding, durable PU leather.', 999, 1799, 'https://images.unsplash.com/photo-1614632537190-23e4146777db?w=600', 60, 'SPRT-004', '["sports","football"]', false),
  ('Resistance Bands Set', 'resistance-bands', 'Set of 5, natural latex, 10–50lb resistance levels.', 599, 999, 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600', 150, 'SPRT-005', '["sports","fitness"]', false),
  ('Atomic Habits – James Clear', 'atomic-habits', 'The #1 bestselling self-improvement book. Paperback edition.', 349, 499, 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600', 200, 'BOOK-001', '["books","self-help"]', true),
  ('The Alchemist – Paulo Coelho', 'the-alchemist', 'Timeless tale of following your dreams. Special edition.', 199, 299, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600', 180, 'BOOK-002', '["books","fiction"]', false),
  ('Rich Dad Poor Dad', 'rich-dad-poor-dad', 'Personal finance classic by Robert Kiyosaki. Paperback.', 249, 399, 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600', 160, 'BOOK-003', '["books","finance"]', false),
  ('Think and Grow Rich', 'think-and-grow-rich', 'Napoleon Hill''s masterpiece on success mindset.', 199, 299, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600', 140, 'BOOK-004', '["books","self-help"]', false),
  ('The Psychology of Money', 'psychology-of-money', 'Morgan Housel on timeless lessons on wealth. Bestseller.', 349, 499, 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600', 120, 'BOOK-005', '["books","finance"]', true),
  ('Wireless Gaming Mouse', 'gaming-mouse', '25600 DPI, 70hr battery, 8 programmable buttons, RGB.', 2999, 4999, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600', 65, 'ELEC-006', '["electronics","gaming","featured"]', true)
) AS p(name, slug, description, price, compare_price, image, stock, sku, tags, is_featured)
ON CONFLICT (slug) DO NOTHING;

-- Update category_id for products
UPDATE products SET category_id = (SELECT id FROM categories WHERE slug = 'electronics')
WHERE sku LIKE 'ELEC-%';
UPDATE products SET category_id = (SELECT id FROM categories WHERE slug = 'fashion')
WHERE sku LIKE 'FASH-%';
UPDATE products SET category_id = (SELECT id FROM categories WHERE slug = 'home-kitchen')
WHERE sku LIKE 'HOME-%';
UPDATE products SET category_id = (SELECT id FROM categories WHERE slug = 'sports')
WHERE sku LIKE 'SPRT-%';
UPDATE products SET category_id = (SELECT id FROM categories WHERE slug = 'books')
WHERE sku LIKE 'BOOK-%';

-- Enable RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

-- Allow service role to bypass RLS (backend uses service key)
-- Products and categories are public read
CREATE POLICY "Products are public" ON products FOR SELECT USING (true);
CREATE POLICY "Categories are public" ON categories FOR SELECT USING (true);

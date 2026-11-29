-- ============================================
-- PVEnergyPlus Database Schema
-- Run this in your Neon SQL Editor
-- ============================================

-- Users (admin only)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100),
  role VARCHAR(20) DEFAULT 'admin',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Solar Packages
CREATE TABLE IF NOT EXISTS packages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  tagline VARCHAR(255),
  price BIGINT NOT NULL, -- in Naira (kobo would be too small, store full naira)
  badge VARCHAR(50), -- e.g. "Most Popular", "Best Value"
  badge_color VARCHAR(30), -- e.g. "orange", "blue"
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Package Items (equipment list)
CREATE TABLE IF NOT EXISTS package_items (
  id SERIAL PRIMARY KEY,
  package_id INTEGER REFERENCES packages(id) ON DELETE CASCADE,
  item_name VARCHAR(255) NOT NULL,
  quantity INTEGER DEFAULT 1,
  sort_order INTEGER DEFAULT 0
);

-- Package Features (bullet points shown on card)
CREATE TABLE IF NOT EXISTS package_features (
  id SERIAL PRIMARY KEY,
  package_id INTEGER REFERENCES packages(id) ON DELETE CASCADE,
  feature TEXT NOT NULL,
  is_included BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0
);

-- Enquiries / Quote Requests
CREATE TABLE IF NOT EXISTS enquiries (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  location VARCHAR(150), -- e.g. "Lekki, Lagos"
  package_interest VARCHAR(100), -- package name or "Not sure yet"
  current_power_spend TEXT, -- monthly generator fuel cost
  property_type VARCHAR(50), -- Apartment / House / Office / Shop
  message TEXT,
  status VARCHAR(30) DEFAULT 'new', -- new, contacted, converted, closed
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Blog Posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image_url TEXT,
  author_name VARCHAR(100) DEFAULT 'PVEnergyPlus Team',
  tags TEXT[], -- array of tags
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  location VARCHAR(100),
  rating INTEGER DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  review TEXT NOT NULL,
  package_purchased VARCHAR(100),
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Gallery Items
CREATE TABLE IF NOT EXISTS gallery_items (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  image_url TEXT NOT NULL,
  location VARCHAR(150),
  installation_date DATE,
  package_name VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Seed Data: Default Packages
-- ============================================

INSERT INTO packages (name, slug, tagline, price, badge, badge_color, is_featured, sort_order) VALUES
(
  'Starter Solar',
  'starter-solar',
  'Perfect for small apartments & studios',
  900000,
  NULL,
  NULL,
  FALSE,
  1
),
(
  'Home Comfort',
  'home-comfort',
  'Ideal for 2–3 bedroom homes',
  1750000,
  'Most Popular',
  'orange',
  TRUE,
  2
),
(
  'Power Premium',
  'power-premium',
  'For large homes & heavy appliances',
  3200000,
  'Best Value',
  'blue',
  FALSE,
  3
),
(
  'Enterprise Max',
  'enterprise-max',
  'Commercial & industrial installations',
  6500000,
  'Custom',
  'green',
  FALSE,
  4
);

-- Starter Package Items
INSERT INTO package_items (package_id, item_name, quantity, sort_order) VALUES
(1, '2KVA Hybrid Solar Inverter by Deye', 1, 1),
(1, '550W Mono-PERC Solar Panel (Jinko/Risen)', 2, 2),
(1, '2.4kWh Lithium Iron Phosphate Battery by Cworth Energy', 1, 3),
(1, '25mm² DC Solar Cable (10m)', 1, 4),
(1, 'MC4 Connectors & Cable Ties', 1, 5),
(1, '20A PWM Solar Charge Controller', 1, 6),
(1, 'Wall-mount Bracket & Hardware', 1, 7),
(1, 'Professional Installation (Lagos)', 1, 8);

-- Home Comfort Package Items
INSERT INTO package_items (package_id, item_name, quantity, sort_order) VALUES
(2, '5KVA Hybrid Solar Inverter by Deye', 1, 1),
(2, '550W Mono-PERC Solar Panel (Jinko/Risen)', 6, 2),
(2, '5.1kWh Lithium Iron Phosphate Battery by Cworth Energy', 1, 3),
(2, '50A MPPT Solar Charge Controller', 1, 4),
(2, 'DC Isolator Switch & Surge Protector', 1, 5),
(2, 'Professional-grade Cabling & Conduit', 1, 6),
(2, 'Wall-mount Bracket & Hardware', 1, 7),
(2, 'Professional Installation (Lagos) + 1-Year Support', 1, 8);

-- Power Premium Package Items
INSERT INTO package_items (package_id, item_name, quantity, sort_order) VALUES
(3, '8KVA Hybrid Solar Inverter by Deye', 1, 1),
(3, '550W Mono-PERC Solar Panel (Jinko/Risen)', 10, 2),
(3, '10.2kWh Lithium Iron Phosphate Battery by Cworth Energy', 2, 3),
(3, '80A MPPT Solar Charge Controller', 1, 4),
(3, 'DC & AC Isolator Switches', 1, 5),
(3, 'Smart Energy Monitor (Wi-Fi enabled)', 1, 6),
(3, 'Professional-grade Cabling & Conduit', 1, 7),
(3, 'Professional Installation (Lagos) + 2-Year Support', 1, 8);

-- Enterprise Max Package Items
INSERT INTO package_items (package_id, item_name, quantity, sort_order) VALUES
(4, '10KVA Hybrid Solar Inverter by Deye', 2, 1),
(4, '550W Mono-PERC Solar Panel (Jinko/Risen)', 20, 2),
(4, '15.3kWh Lithium Iron Phosphate Battery by Cworth Energy', 4, 3),
(4, '100A MPPT Solar Charge Controller', 2, 4),
(4, 'Complete Protection & Monitoring System', 1, 5),
(4, 'Smart Energy Management Dashboard', 1, 6),
(4, 'Professional-grade Cabling & Full Conduit', 1, 7),
(4, 'Professional Installation + 3-Year Support & Maintenance', 1, 8);

-- Package Features
INSERT INTO package_features (package_id, feature, is_included, sort_order) VALUES
-- Starter
(1, 'Powers fans, lights, TV & phone charging', TRUE, 1),
(1, 'Runs up to 8 hours without sun', TRUE, 2),
(1, 'Mobile app monitoring', FALSE, 3),
(1, 'Smart energy management', FALSE, 4),
(1, '1-year warranty on all components', TRUE, 5),
-- Home Comfort
(2, 'Powers fans, lights, TV, fridge & AC (1HP)', TRUE, 1),
(2, 'Runs up to 10 hours without sun', TRUE, 2),
(2, 'Mobile app monitoring via Deye app', TRUE, 3),
(2, 'Smart energy management', FALSE, 4),
(2, '2-year warranty on all components', TRUE, 5),
-- Power Premium
(3, 'Powers full home including 1.5HP AC & deep freezer', TRUE, 1),
(3, 'Runs up to 12 hours without sun', TRUE, 2),
(3, 'Mobile app monitoring via Deye app', TRUE, 3),
(3, 'Smart energy management', TRUE, 4),
(3, '3-year warranty + bi-annual maintenance', TRUE, 5),
-- Enterprise
(4, 'Full commercial/industrial load coverage', TRUE, 1),
(4, 'Expandable battery storage', TRUE, 2),
(4, 'Advanced SCADA monitoring system', TRUE, 3),
(4, 'Smart load management & automation', TRUE, 4),
(4, '3-year warranty + quarterly maintenance visits', TRUE, 5);

-- Sample Testimonials
INSERT INTO testimonials (customer_name, location, rating, review, package_purchased, is_active, sort_order) VALUES
('Chukwuemeka Obi', 'Lekki, Lagos', 5, 'I used to spend over ₦80,000 every month on fuel for my generator. PVEnergyPlus installed the Home Comfort package and now I spend almost nothing. Best investment I''ve made in years!', 'Home Comfort', TRUE, 1),
('Adaeze Nwosu', 'Ajah, Lagos', 5, 'The installation was professional and fast. My whole family is amazed at how quiet and reliable solar power is compared to our old Mikano. Highly recommend!', 'Starter Solar', TRUE, 2),
('Babatunde Fashola', 'Victoria Island, Lagos', 5, 'The Power Premium package was perfect for my 4-bedroom home. No more NEPA wahala, no more generator noise for my neighbours. I wish I did this earlier.', 'Power Premium', TRUE, 3);

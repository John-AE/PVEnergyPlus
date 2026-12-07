import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let _sql: NeonQueryFunction<false, false> | null = null;

function getClient(): NeonQueryFunction<false, false> {
  if (_sql) return _sql;
  const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }
  _sql = neon(connectionString);
  return _sql;
}

/**
 * Lazy-initialized Neon SQL client so importing `@/lib/db` during `next build`
 * does not fail when DATABASE_URL is only injected at runtime.
 */
export const sql = ((...args: Parameters<NeonQueryFunction<false, false>>) =>
  getClient()(...args)) as NeonQueryFunction<false, false>;

/**
 * Fetch packages with their equipment items and features ordered by sort_order.
 */
export async function fetchPackages(activeOnly = false): Promise<Package[]> {
  const whereClause = activeOnly ? "WHERE p.is_active = TRUE" : "";
  const rows = await sql(
    `SELECT p.*,
      COALESCE(
        (SELECT json_agg(json_build_object(
          'id', pi.id, 'item_name', pi.item_name,
          'quantity', pi.quantity, 'sort_order', pi.sort_order
        ) ORDER BY pi.sort_order ASC, pi.id ASC)
         FROM package_items pi WHERE pi.package_id = p.id),
        '[]'::json
      ) AS items,
      COALESCE(
        (SELECT json_agg(json_build_object(
          'id', pf.id, 'feature', pf.feature,
          'is_included', pf.is_included, 'sort_order', pf.sort_order
        ) ORDER BY pf.sort_order ASC, pf.id ASC)
         FROM package_features pf WHERE pf.package_id = p.id),
        '[]'::json
      ) AS features
     FROM packages p
     ${whereClause}
     ORDER BY p.sort_order ASC`
  );
  return rows as Package[];
}

export type Package = {
  id: number;
  name: string;
  slug: string;
  tagline: string;
  price: number;
  badge: string | null;
  badge_color: string | null;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  items?: PackageItem[];
  features?: PackageFeature[];
};

export type PackageItem = {
  id: number;
  package_id: number;
  item_name: string;
  quantity: number;
  sort_order: number;
};

export type PackageFeature = {
  id: number;
  package_id: number;
  feature: string;
  is_included: boolean;
  sort_order: number;
};

export type Enquiry = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  location: string;
  package_interest: string;
  current_power_spend: string;
  property_type: string;
  message: string;
  status: string;
  created_at: string;
};

export type BlogPost = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image_url: string;
  author_name: string;
  tags: string[];
  is_published: boolean;
  published_at: string;
  created_at: string;
};

export type Testimonial = {
  id: number;
  customer_name: string;
  location: string;
  rating: number;
  review: string;
  package_purchased: string;
  avatar_url: string | null;
  is_active: boolean;
  sort_order: number;
};

export type GalleryItem = {
  id: number;
  title: string;
  description: string;
  image_url: string;
  location: string;
  installation_date: string;
  package_name: string;
  is_active: boolean;
  sort_order: number;
};

import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

export const sql = neon(process.env.DATABASE_URL);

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

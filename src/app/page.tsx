import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import HeroSection from "@/components/sections/HeroSection";
import SolarProductsSection from "@/components/sections/SolarProductsSection";
import AboutSection from "@/components/sections/AboutSection";
import WhySolarSection from "@/components/sections/WhySolarSection";
import PackagesSection from "@/components/sections/PackagesSection";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import BlogPreviewSection from "@/components/sections/BlogPreviewSection";
import ContactSection from "@/components/sections/ContactSection";
import { sql } from "@/lib/db";
import type { Package, Testimonial, BlogPost, GalleryItem } from "@/lib/db";

async function getPackages(): Promise<Package[]> {
  try {
    const packages = await sql(
      `SELECT p.*, 
        json_agg(DISTINCT jsonb_build_object(
          'id', pi.id, 'item_name', pi.item_name, 
          'quantity', pi.quantity, 'sort_order', pi.sort_order
        ) ORDER BY (jsonb_build_object('sort_order', pi.sort_order))) 
        FILTER (WHERE pi.id IS NOT NULL) AS items,
        json_agg(DISTINCT jsonb_build_object(
          'id', pf.id, 'feature', pf.feature, 
          'is_included', pf.is_included, 'sort_order', pf.sort_order
        ) ORDER BY (jsonb_build_object('sort_order', pf.sort_order))) 
        FILTER (WHERE pf.id IS NOT NULL) AS features
       FROM packages p
       LEFT JOIN package_items pi ON pi.package_id = p.id
       LEFT JOIN package_features pf ON pf.package_id = p.id
       WHERE p.is_active = TRUE
       GROUP BY p.id
       ORDER BY p.sort_order ASC`
    );
    return packages as Package[];
  } catch {
    return [];
  }
}

async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const rows = await sql(
      "SELECT * FROM testimonials WHERE is_active = TRUE ORDER BY sort_order ASC LIMIT 6"
    );
    return rows as Testimonial[];
  } catch {
    return [];
  }
}

async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const rows = await sql(
      "SELECT id, title, slug, excerpt, cover_image_url, author_name, tags, published_at FROM blog_posts WHERE is_published = TRUE ORDER BY published_at DESC LIMIT 3"
    );
    return rows as BlogPost[];
  } catch {
    return [];
  }
}

async function getGalleryItems(): Promise<GalleryItem[]> {
  try {
    const rows = await sql(
      "SELECT * FROM gallery_items WHERE is_active = TRUE ORDER BY sort_order ASC LIMIT 8"
    );
    return rows as GalleryItem[];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [packages, testimonials, blogPosts, galleryItems] = await Promise.all([
    getPackages(),
    getTestimonials(),
    getBlogPosts(),
    getGalleryItems(),
  ]);

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <SolarProductsSection />
      <AboutSection />
      <WhySolarSection />
      <PackagesSection packages={packages} />
      <GallerySection items={galleryItems} />
      <TestimonialsSection testimonials={testimonials} />
      <FAQSection />
      <BlogPreviewSection posts={blogPosts} />
      <ContactSection />
      <Footer />
    </main>
  );
}

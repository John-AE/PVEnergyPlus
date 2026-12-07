import Link from "next/link";
import { sql } from "@/lib/db";
import type { BlogPost } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Calendar, ArrowRight, Sun } from "lucide-react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export const dynamic = "force-dynamic";

async function getPosts(): Promise<BlogPost[]> {
  try {
    const rows = await sql(
      "SELECT id, title, slug, excerpt, cover_image_url, author_name, tags, published_at FROM blog_posts WHERE is_published = TRUE ORDER BY published_at DESC"
    );
    return rows as BlogPost[];
  } catch {
    return [];
  }
}

export default async function BlogIndexPage() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen bg-navy">
      <Navbar />
      <div className="container-custom section-padding pt-32">
        <div className="text-center mb-12">
          <div className="badge badge-orange mb-4">Solar Blog</div>
          <h1 className="section-title mb-4">Solar <span className="gradient-text">Insights</span></h1>
          <p className="section-subtitle mx-auto">Expert guides on going solar in Nigeria — costs, savings, equipment, and more.</p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <Sun className="w-12 h-12 text-solar-orange mx-auto mb-4" />
            <div className="text-slate-400">Blog posts coming soon! Check back shortly.</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="card group flex flex-col hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-[16/9] bg-navy-light rounded-t-2xl overflow-hidden">
                  {post.cover_image_url ? (
                    <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-solar-orange/10 to-sky-blue/10">
                      <span className="text-4xl">☀️</span>
                    </div>
                  )}
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.published_at)}
                  </div>
                  <h2 className="font-display font-bold text-white mb-2 group-hover:text-solar-orange transition-colors leading-snug">{post.title}</h2>
                  {post.excerpt && <p className="text-slate-400 text-sm flex-1">{post.excerpt}</p>}
                  <div className="mt-4 text-solar-orange text-sm font-medium flex items-center gap-1">
                    Read article <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}

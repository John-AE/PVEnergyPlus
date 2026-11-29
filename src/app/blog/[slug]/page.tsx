import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import type { BlogPost } from "@/lib/db";
import { formatDate } from "@/lib/utils";
import { Calendar, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

async function getPost(slug: string): Promise<BlogPost | null> {
  try {
    const [post] = await sql("SELECT * FROM blog_posts WHERE slug = $1 AND is_published = TRUE", [slug]);
    return post as BlogPost || null;
  } catch {
    return null;
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <main className="min-h-screen bg-navy">
      <Navbar />
      <article className="container-custom section-padding pt-32">
        <Link href="/blog" className="inline-flex items-center gap-2 text-slate-400 hover:text-solar-orange mb-8 transition-colors text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        {post.cover_image_url && (
          <div className="aspect-[16/6] rounded-2xl overflow-hidden mb-8">
            <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover" />
          </div>
        )}

        <div className="max-w-3xl mx-auto">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white mb-4 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-slate-500 text-sm mb-8">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {formatDate(post.published_at)}</span>
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author_name}</span>
          </div>
          <div className="prose prose-invert prose-solar max-w-none text-slate-300 leading-relaxed"
               dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>
      <Footer />
    </main>
  );
}

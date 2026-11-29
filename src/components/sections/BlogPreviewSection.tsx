import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/db";
import { formatDate } from "@/lib/utils";

const placeholderPosts: Partial<BlogPost>[] = [
  {
    id: 1,
    title: "How Much Can You Really Save by Going Solar in Lagos?",
    slug: "solar-savings-lagos-nigeria",
    excerpt: "We did the maths. If you spend ₦60,000/month on fuel, here's exactly how much a solar system will save you over 5, 10, and 20 years.",
    cover_image_url: "",
    published_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Top 5 Signs Your Home is Ready for Solar",
    slug: "signs-home-ready-for-solar",
    excerpt: "Not sure if solar is right for your Lagos home or apartment? Here are 5 clear signs it's time to make the switch from generator to solar.",
    cover_image_url: "",
    published_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Lithium vs Lead-Acid: Which Battery is Best for Nigeria?",
    slug: "lithium-vs-lead-acid-battery-nigeria",
    excerpt: "A straight comparison of the two most popular solar battery types — which one offers better value for the Nigerian climate and power situation?",
    cover_image_url: "",
    published_at: new Date().toISOString(),
  },
];

interface BlogPreviewSectionProps {
  posts: BlogPost[];
}

export default function BlogPreviewSection({ posts }: BlogPreviewSectionProps) {
  const displayPosts = posts.length > 0 ? posts : (placeholderPosts as BlogPost[]);

  return (
    <section id="blog" className="py-20 lg:py-28 bg-navy">
      <div className="container-custom section-padding py-0">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="badge badge-orange mb-4">Solar Blog</div>
            <h2 className="section-title">
              Solar <span className="gradient-text">Insights</span>
            </h2>
          </div>
          <Link href="/blog" className="text-solar-orange hover:text-solar-orange-dark font-medium flex items-center gap-1 transition-colors shrink-0">
            View all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="card group flex flex-col hover:-translate-y-1 transition-all duration-300"
            >
              {/* Cover image */}
              <div className="aspect-[16/9] bg-navy-light rounded-t-2xl overflow-hidden relative">
                {post.cover_image_url ? (
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-solar-orange/10 to-sky-blue/10">
                    <span className="text-4xl">☀️</span>
                  </div>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                {post.published_at && (
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(post.published_at)}
                  </div>
                )}
                <h3 className="font-display font-bold text-white text-base mb-2 group-hover:text-solar-orange transition-colors leading-snug">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="text-slate-400 text-sm leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                )}
                <div className="mt-4 text-solar-orange text-sm font-medium flex items-center gap-1">
                  Read more <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

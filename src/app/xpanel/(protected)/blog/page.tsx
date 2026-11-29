"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/lib/db";

export default function BlogAdminPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);

  const fetchPosts = async () => {
    const data = await fetch("/api/blog").then((r) => r.json());
    setPosts(data);
  };

  useEffect(() => { fetchPosts(); }, []);

  const deletePost = async (slug: string) => {
    if (!confirm("Delete this blog post? This cannot be undone.")) return;
    await fetch(`/api/blog/${slug}`, { method: "DELETE" });
    toast.success("Post deleted");
    fetchPosts();
  };

  const togglePublish = async (post: BlogPost) => {
    await fetch(`/api/blog/${post.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...post, is_published: !post.is_published }),
    });
    toast.success(post.is_published ? "Post unpublished" : "Post published!");
    fetchPosts();
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Blog Posts</h1>
          <p className="text-slate-400 text-sm mt-1">Create and manage solar blog content</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5 flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Post
        </button>
      </div>

      <div className="space-y-3">
        {posts.map((post) => (
          <div key={post.id} className="bg-navy-light border border-slate-800 rounded-xl p-4 flex items-center justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`w-2 h-2 rounded-full flex-shrink-0 ${post.is_published ? "bg-energy-green" : "bg-slate-600"}`} />
                <h3 className="font-semibold text-white text-sm truncate">{post.title}</h3>
              </div>
              <div className="text-slate-500 text-xs">{post.is_published ? `Published ${formatDate(post.published_at)}` : "Draft"}</div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => togglePublish(post)} className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-energy-green transition-all" title={post.is_published ? "Unpublish" : "Publish"}>
                {post.is_published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              </button>
              <button onClick={() => { setEditing(post); setShowForm(true); }} className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-solar-orange transition-all">
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => deletePost(post.slug)} className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-red-400 transition-all">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
        {posts.length === 0 && (
          <div className="text-center text-slate-500 py-16">
            <div className="text-4xl mb-3">📝</div>
            <div>No blog posts yet. Create your first post!</div>
          </div>
        )}
      </div>

      {showForm && (
        <BlogFormModal
          post={editing}
          onClose={() => setShowForm(false)}
          onSaved={fetchPosts}
        />
      )}
    </div>
  );
}

function BlogFormModal({ post, onClose, onSaved }: { post: BlogPost | null; onClose: () => void; onSaved: () => void; }) {
  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [content, setContent] = useState(post?.content || "");
  const [coverUrl, setCoverUrl] = useState(post?.cover_image_url || "");
  const [isPublished, setIsPublished] = useState(post?.is_published || false);
  const [saving, setSaving] = useState(false);

  const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      title, slug: post?.slug || slugify(title), excerpt, content,
      cover_image_url: coverUrl, author_name: "PVEnergyPlus Team",
      tags: [], is_published: isPublished,
    };

    if (post) {
      await fetch(`/api/blog/${post.slug}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      toast.success("Post updated!");
    } else {
      await fetch("/api/blog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      toast.success("Post created!");
    }
    setSaving(false);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-navy-light border border-slate-700 rounded-2xl w-full max-w-2xl p-6 shadow-2xl my-4">
        <h2 className="font-display font-bold text-xl text-white mb-5">{post ? "Edit Post" : "New Blog Post"}</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" placeholder="e.g. How Much Can You Save Going Solar in Lagos?" />
          </div>
          <div>
            <label className="label">Excerpt (shown in previews)</label>
            <textarea value={excerpt} onChange={(e) => setExcerpt(e.target.value)} rows={2} className="input-field resize-none" placeholder="Short summary..." />
          </div>
          <div>
            <label className="label">Cover Image URL</label>
            <input value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} className="input-field" placeholder="https://..." />
          </div>
          <div>
            <label className="label">Content (HTML or Markdown)</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={10} className="input-field resize-none font-mono text-sm" placeholder="Write your article here..." />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="accent-solar-orange" />
            <span className="text-slate-300 text-sm">Publish immediately (visible on website)</span>
          </label>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : post ? "Update Post" : "Create Post"}</button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2, Eye, EyeOff, Image } from "lucide-react";
import type { GalleryItem } from "@/lib/db";

export default function GalleryAdminPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [showForm, setShowForm] = useState(false);

  const fetchItems = async () => {
    const data = await fetch("/api/gallery").then((r) => r.json());
    setItems(data);
  };

  useEffect(() => { fetchItems(); }, []);

  const deleteItem = async (id: number) => {
    if (!confirm("Delete this gallery item?")) return;
    await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    toast.success("Item deleted");
    fetchItems();
  };

  const toggleActive = async (item: GalleryItem) => {
    await fetch(`/api/gallery/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...item, is_active: !item.is_active }),
    });
    fetchItems();
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Gallery</h1>
          <p className="text-slate-400 text-sm mt-1">Manage installation photos shown on the website</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary text-sm py-2.5 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className={`bg-navy-light border rounded-xl overflow-hidden transition-all ${item.is_active ? "border-slate-800" : "border-slate-800 opacity-50"}`}>
            <div className="aspect-[4/3] bg-navy relative">
              {item.image_url ? (
                <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Image className="w-8 h-8 text-slate-700" />
                </div>
              )}
            </div>
            <div className="p-3">
              <div className="font-medium text-white text-xs mb-1 truncate">{item.title || "Untitled"}</div>
              <div className="text-slate-500 text-xs truncate">{item.location}</div>
              <div className="flex gap-1.5 mt-2">
                <button onClick={() => toggleActive(item)} className="flex-1 py-1 rounded-lg border border-slate-700 text-xs text-slate-400 hover:text-white transition-all">
                  {item.is_active ? <EyeOff className="w-3 h-3 mx-auto" /> : <Eye className="w-3 h-3 mx-auto" />}
                </button>
                <button onClick={() => deleteItem(item.id)} className="flex-1 py-1 rounded-lg border border-slate-700 text-xs text-red-400 hover:bg-red-900/20 transition-all">
                  <Trash2 className="w-3 h-3 mx-auto" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && !showForm && (
        <div className="text-center text-slate-500 py-16">
          <div className="text-4xl mb-3">🖼️</div>
          <div>No gallery items yet. Add your first installation photo!</div>
        </div>
      )}

      {showForm && (
        <GalleryFormModal onClose={() => setShowForm(false)} onSaved={fetchItems} />
      )}
    </div>
  );
}

function GalleryFormModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void; }) {
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [location, setLocation] = useState("");
  const [packageName, setPackageName] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, image_url: imageUrl, location, package_name: packageName, is_active: true, sort_order: 99 }),
    });
    toast.success("Gallery item added!");
    setSaving(false);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm">
      <div className="bg-navy-light border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <h2 className="font-display font-bold text-xl text-white mb-5">Add Gallery Item</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="input-field" placeholder="e.g. Residential Installation, Lekki" />
          </div>
          <div>
            <label className="label">Image URL</label>
            <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="input-field" placeholder="https://..." />
            <p className="text-slate-500 text-xs mt-1">Upload image to Cloudinary or Vercel Blob, then paste URL here</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className="input-field" placeholder="e.g. Lekki, Lagos" />
            </div>
            <div>
              <label className="label">Package</label>
              <input value={packageName} onChange={(e) => setPackageName(e.target.value)} className="input-field" placeholder="e.g. Home Comfort" />
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : "Add Item"}</button>
        </div>
      </div>
    </div>
  );
}

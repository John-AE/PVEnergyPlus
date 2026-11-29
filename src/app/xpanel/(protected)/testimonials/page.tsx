"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import type { Testimonial } from "@/lib/db";

export default function TestimonialsAdminPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);

  const fetchTestimonials = async () => {
    const data = await fetch("/api/testimonials").then((r) => r.json());
    setTestimonials(data);
  };

  useEffect(() => { fetchTestimonials(); }, []);

  const deleteTestimonial = async (id: number) => {
    if (!confirm("Delete this testimonial?")) return;
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    toast.success("Testimonial deleted");
    fetchTestimonials();
  };

  const toggleActive = async (t: Testimonial) => {
    await fetch(`/api/testimonials/${t.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...t, is_active: !t.is_active }),
    });
    fetchTestimonials();
  };

  return (
    <div className="p-6 sm:p-8 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Testimonials</h1>
          <p className="text-slate-400 text-sm mt-1">Manage customer reviews shown on the website</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5 flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {testimonials.map((t) => (
          <div key={t.id} className={`bg-navy-light border rounded-xl p-4 transition-all ${t.is_active ? "border-slate-800" : "border-slate-800 opacity-50"}`}>
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <div className="font-semibold text-white">{t.customer_name}</div>
                <div className="text-slate-500 text-xs">{t.location} · {t.package_purchased}</div>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-4 line-clamp-2">{t.review}</p>
            <div className="flex gap-2">
              <button onClick={() => toggleActive(t)} className="flex-1 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-400 hover:text-white transition-all">
                {t.is_active ? "Hide" : "Show"}
              </button>
              <button onClick={() => { setEditing(t); setShowForm(true); }} className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-solar-orange transition-all">
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => deleteTestimonial(t.id)} className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-red-400 transition-all">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <TestimonialFormModal
          testimonial={editing}
          onClose={() => setShowForm(false)}
          onSaved={fetchTestimonials}
        />
      )}
    </div>
  );
}

function TestimonialFormModal({ testimonial, onClose, onSaved }: { testimonial: Testimonial | null; onClose: () => void; onSaved: () => void; }) {
  const [name, setName] = useState(testimonial?.customer_name || "");
  const [location, setLocation] = useState(testimonial?.location || "");
  const [rating, setRating] = useState(testimonial?.rating || 5);
  const [review, setReview] = useState(testimonial?.review || "");
  const [pkg, setPkg] = useState(testimonial?.package_purchased || "");
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    const payload = { customer_name: name, location, rating, review, package_purchased: pkg, is_active: true, sort_order: 99 };
    if (testimonial) {
      await fetch(`/api/testimonials/${testimonial.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      await fetch("/api/testimonials", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    }
    toast.success(testimonial ? "Testimonial updated!" : "Testimonial added!");
    setSaving(false);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm">
      <div className="bg-navy-light border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <h2 className="font-display font-bold text-xl text-white mb-5">{testimonial ? "Edit Testimonial" : "Add Testimonial"}</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Customer Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="e.g. Chukwuemeka Obi" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} className="input-field" placeholder="e.g. Lekki, Lagos" />
            </div>
            <div>
              <label className="label">Rating (1–5)</label>
              <select value={rating} onChange={(e) => setRating(parseInt(e.target.value))} className="input-field">
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Package Purchased</label>
            <input value={pkg} onChange={(e) => setPkg(e.target.value)} className="input-field" placeholder="e.g. Home Comfort" />
          </div>
          <div>
            <label className="label">Review</label>
            <textarea value={review} onChange={(e) => setReview(e.target.value)} rows={4} className="input-field resize-none" placeholder="Customer review text..." />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">{saving ? "Saving..." : testimonial ? "Update" : "Add"}</button>
        </div>
      </div>
    </div>
  );
}

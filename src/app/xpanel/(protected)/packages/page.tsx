"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Package } from "@/lib/db";

export default function PackagesAdminPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Package | null>(null);
  const [showForm, setShowForm] = useState(false);

  const fetchPackages = async () => {
    setLoading(true);
    const data = await fetch("/api/packages").then((r) => r.json());
    setPackages(data);
    setLoading(false);
  };

  useEffect(() => { fetchPackages(); }, []);

  const toggleActive = async (pkg: Package) => {
    await fetch(`/api/packages/${pkg.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...pkg, is_active: !pkg.is_active }),
    });
    toast.success(`Package ${pkg.is_active ? "hidden" : "shown"} on website`);
    fetchPackages();
  };

  const deletePackage = async (id: number) => {
    if (!confirm("Delete this package? This cannot be undone.")) return;
    await fetch(`/api/packages/${id}`, { method: "DELETE" });
    toast.success("Package deleted");
    fetchPackages();
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Solar Packages</h1>
          <p className="text-slate-400 text-sm mt-1">Manage pricing packages shown on the website</p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="btn-primary text-sm py-2.5 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Package
        </button>
      </div>

      {loading ? (
        <div className="text-center text-slate-500 py-20">Loading packages...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-navy-light border rounded-2xl p-5 transition-all ${
                pkg.is_active ? "border-slate-700" : "border-slate-800 opacity-60"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  {pkg.badge && (
                    <span className="badge badge-orange text-[10px] mb-1 block">{pkg.badge}</span>
                  )}
                  <h3 className="font-display font-bold text-white">{pkg.name}</h3>
                  <div className="text-slate-500 text-xs">{pkg.tagline}</div>
                </div>
              </div>

              <div className="font-display font-black text-solar-orange text-xl mb-4">
                {formatPrice(pkg.price)}
              </div>

              {pkg.items && (
                <div className="text-xs text-slate-400 mb-4">
                  {(pkg.items as { item_name: string; quantity: number }[]).slice(0, 3).map((item, i) => (
                    <div key={i} className="truncate">• {item.item_name}</div>
                  ))}
                  {(pkg.items as unknown[]).length > 3 && (
                    <div className="text-slate-500">+{(pkg.items as unknown[]).length - 3} more items</div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2 mt-auto pt-3 border-t border-slate-800">
                <button
                  onClick={() => toggleActive(pkg)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium border border-slate-700 text-slate-400 hover:text-white hover:border-slate-600 transition-all"
                >
                  {pkg.is_active ? <><EyeOff className="w-3.5 h-3.5" /> Hide</> : <><Eye className="w-3.5 h-3.5" /> Show</>}
                </button>
                <button
                  onClick={() => { setEditing(pkg); setShowForm(true); }}
                  className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-solar-orange hover:border-solar-orange/50 transition-all"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => deletePackage(pkg.id)}
                  className="p-2 rounded-lg border border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-900/50 transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Package Form Modal */}
      {showForm && (
        <PackageFormModal
          pkg={editing}
          onClose={() => setShowForm(false)}
          onSaved={fetchPackages}
        />
      )}
    </div>
  );
}

function PackageFormModal({
  pkg,
  onClose,
  onSaved,
}: {
  pkg: Package | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(pkg?.name || "");
  const [tagline, setTagline] = useState(pkg?.tagline || "");
  const [price, setPrice] = useState(pkg?.price?.toString() || "");
  const [badge, setBadge] = useState(pkg?.badge || "");
  const [isFeatured, setIsFeatured] = useState(pkg?.is_featured || false);
  const [saving, setSaving] = useState(false);

  const slugify = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const handleSave = async () => {
    setSaving(true);
    const payload = {
      name,
      slug: slugify(name),
      tagline,
      price: parseInt(price),
      badge: badge || null,
      badge_color: badge ? "orange" : null,
      is_featured: isFeatured,
      is_active: true,
      sort_order: pkg?.sort_order || 99,
      items: pkg?.items || [],
      features: pkg?.features || [],
    };

    if (pkg) {
      await fetch(`/api/packages/${pkg.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success("Package updated!");
    } else {
      await fetch("/api/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      toast.success("Package created!");
    }
    setSaving(false);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm">
      <div className="bg-navy-light border border-slate-700 rounded-2xl w-full max-w-md p-6 shadow-2xl">
        <h2 className="font-display font-bold text-xl text-white mb-5">
          {pkg ? "Edit Package" : "New Package"}
        </h2>

        <div className="space-y-4">
          <div>
            <label className="label">Package Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="e.g. Home Comfort" />
          </div>
          <div>
            <label className="label">Tagline</label>
            <input value={tagline} onChange={(e) => setTagline(e.target.value)} className="input-field" placeholder="e.g. Ideal for 2–3 bedroom homes" />
          </div>
          <div>
            <label className="label">Price (₦)</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="input-field" placeholder="e.g. 1750000" />
          </div>
          <div>
            <label className="label">Badge Text (optional)</label>
            <input value={badge} onChange={(e) => setBadge(e.target.value)} className="input-field" placeholder="e.g. Most Popular" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={isFeatured} onChange={(e) => setIsFeatured(e.target.checked)} className="accent-solar-orange" />
            <span className="text-slate-300 text-sm">Mark as Featured (highlighted on website)</span>
          </label>
          <p className="text-slate-500 text-xs">
            💡 To edit equipment items and features, save then use the full edit panel (coming in next update).
          </p>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">
            {saving ? "Saving..." : pkg ? "Update Package" : "Create Package"}
          </button>
        </div>
      </div>
    </div>
  );
}

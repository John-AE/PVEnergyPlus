"use client";

import { useEffect, useState } from "react";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";
import { RefreshCw, Mail, Phone, Calendar } from "lucide-react";

type Enquiry = {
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

const statusColors: Record<string, string> = {
  new: "bg-sky-blue/20 text-sky-blue border-sky-blue/30",
  contacted: "bg-solar-orange/20 text-solar-orange border-solar-orange/30",
  converted: "bg-energy-green/20 text-energy-green border-energy-green/30",
  closed: "bg-slate-700 text-slate-400 border-slate-600",
};

const statuses = ["new", "contacted", "converted", "closed"];

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    setLoading(true);
    const url = filter === "all" ? "/api/enquiries" : `/api/enquiries?status=${filter}`;
    const data = await fetch(url).then((r) => r.json());
    setEnquiries(data);
    setLoading(false);
  };

  useEffect(() => { fetchEnquiries(); }, [filter]);

  const updateStatus = async (id: number, status: string) => {
    await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    toast.success(`Status updated to "${status}"`);
    fetchEnquiries();
    if (selected?.id === id) setSelected((e) => e ? { ...e, status } : e);
  };

  return (
    <div className="p-6 sm:p-8 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-bold text-2xl text-white">Enquiries</h1>
          <p className="text-slate-400 text-sm mt-1">Customer quote requests and leads</p>
        </div>
        <button onClick={fetchEnquiries} className="btn-secondary text-sm py-2 flex items-center gap-2">
          <RefreshCw className="w-4 h-4" /> Refresh
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {["all", ...statuses].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all ${
              filter === s ? "bg-solar-orange text-white" : "bg-navy-light text-slate-400 hover:text-white border border-slate-800"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* List */}
        <div className="lg:col-span-2 space-y-3">
          {loading ? (
            <div className="text-center text-slate-500 py-12">Loading...</div>
          ) : enquiries.length === 0 ? (
            <div className="text-center text-slate-500 py-12">No enquiries found</div>
          ) : (
            enquiries.map((e) => (
              <div
                key={e.id}
                onClick={() => setSelected(e)}
                className={`bg-navy-light border rounded-xl p-4 cursor-pointer transition-all hover:border-solar-orange/50 ${
                  selected?.id === e.id ? "border-solar-orange" : "border-slate-800"
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="font-semibold text-white text-sm">{e.full_name}</div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium border capitalize ${statusColors[e.status]}`}>
                    {e.status}
                  </span>
                </div>
                <div className="text-slate-400 text-xs mb-1">{e.package_interest || "Package not specified"}</div>
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <Calendar className="w-3 h-3" /> {formatDate(e.created_at)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Detail panel */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-navy-light border border-slate-800 rounded-2xl p-6 sticky top-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="font-display font-bold text-xl text-white">{selected.full_name}</h3>
                  <div className="text-slate-400 text-sm">{selected.location}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${statusColors[selected.status]}`}>
                  {selected.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                <a href={`mailto:${selected.email}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-solar-orange">
                  <Mail className="w-4 h-4 text-solar-orange" /> {selected.email}
                </a>
                <a href={`tel:${selected.phone}`} className="flex items-center gap-2 text-sm text-slate-300 hover:text-solar-orange">
                  <Phone className="w-4 h-4 text-solar-orange" /> {selected.phone}
                </a>
              </div>

              <div className="space-y-3 mb-6 text-sm">
                {[
                  { label: "Package Interest", value: selected.package_interest },
                  { label: "Property Type", value: selected.property_type },
                  { label: "Monthly Fuel Spend", value: selected.current_power_spend },
                  { label: "Received", value: formatDate(selected.created_at) },
                ].map(({ label, value }) => value ? (
                  <div key={label} className="flex gap-3">
                    <span className="text-slate-500 w-36 shrink-0">{label}:</span>
                    <span className="text-slate-200">{value}</span>
                  </div>
                ) : null)}
                {selected.message && (
                  <div className="bg-navy rounded-xl p-4 border border-slate-800">
                    <div className="text-slate-500 text-xs mb-1">Message:</div>
                    <div className="text-slate-200">{selected.message}</div>
                  </div>
                )}
              </div>

              {/* Status update */}
              <div>
                <div className="text-slate-400 text-xs mb-2">Update Status:</div>
                <div className="flex gap-2 flex-wrap">
                  {statuses.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(selected.id, s)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all border ${
                        selected.status === s ? statusColors[s] : "border-slate-700 text-slate-400 hover:text-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-navy-light border border-slate-800 rounded-2xl p-10 text-center">
              <div className="text-4xl mb-3">📋</div>
              <div className="text-slate-400">Select an enquiry to view details</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

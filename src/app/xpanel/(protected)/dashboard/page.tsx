"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Package, FileText, Bell, TrendingUp, Clock } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface Stats {
  totalEnquiries: number;
  newEnquiries: number;
  activePackages: number;
  publishedPosts: number;
  recentEnquiries: {
    id: number;
    full_name: string;
    email: string;
    phone: string;
    package_interest: string;
    status: string;
    created_at: string;
  }[];
}

const statusColors: Record<string, string> = {
  new: "bg-sky-blue/20 text-sky-blue",
  contacted: "bg-solar-orange/20 text-solar-orange",
  converted: "bg-energy-green/20 text-energy-green",
  closed: "bg-slate-700 text-slate-400",
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats").then((r) => r.json()).then(setStats);
  }, []);

  return (
    <div className="p-6 sm:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="font-display font-bold text-2xl text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Welcome back. Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          {
            label: "Total Enquiries",
            value: stats?.totalEnquiries ?? "—",
            icon: MessageSquare,
            color: "text-sky-blue",
            bg: "bg-sky-blue/10",
          },
          {
            label: "New (Unread)",
            value: stats?.newEnquiries ?? "—",
            icon: Bell,
            color: "text-solar-orange",
            bg: "bg-solar-orange/10",
            highlight: true,
          },
          {
            label: "Active Packages",
            value: stats?.activePackages ?? "—",
            icon: Package,
            color: "text-energy-green",
            bg: "bg-energy-green/10",
          },
          {
            label: "Published Posts",
            value: stats?.publishedPosts ?? "—",
            icon: FileText,
            color: "text-purple-400",
            bg: "bg-purple-400/10",
          },
        ].map((card) => (
          <div
            key={card.label}
            className={`bg-navy-light border rounded-2xl p-5 ${
              card.highlight ? "border-solar-orange/40" : "border-slate-800"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">{card.label}</span>
              <div className={`w-9 h-9 ${card.bg} rounded-xl flex items-center justify-center`}>
                <card.icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>
            <div className={`font-display font-bold text-3xl ${card.highlight ? "text-solar-orange" : "text-white"}`}>
              {card.value}
            </div>
          </div>
        ))}
      </div>

      {/* Recent Enquiries */}
      <div className="bg-navy-light border border-slate-800 rounded-2xl">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <h2 className="font-display font-semibold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-solar-orange" /> Recent Enquiries
          </h2>
          <a href="/xpanel/enquiries" className="text-solar-orange hover:text-solar-orange-dark text-sm font-medium transition-colors">
            View all →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                {["Name", "Contact", "Package Interest", "Status", "Date"].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-5 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {stats?.recentEnquiries?.map((e) => (
                <tr key={e.id} className="hover:bg-navy/50 transition-colors">
                  <td className="px-5 py-3 text-sm text-white font-medium">{e.full_name}</td>
                  <td className="px-5 py-3 text-xs text-slate-400">
                    <div>{e.email}</div>
                    <div>{e.phone}</div>
                  </td>
                  <td className="px-5 py-3 text-xs text-slate-300">{e.package_interest || "—"}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColors[e.status] || "bg-slate-700 text-slate-400"}`}>
                      {e.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-xs text-slate-500">{formatDate(e.created_at)}</td>
                </tr>
              )) ?? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-500">Loading...</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  LayoutDashboard, Package, MessageSquare, FileText, Star, Image, Sun, LogOut, ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/xpanel/dashboard", icon: LayoutDashboard },
  { label: "Packages", href: "/xpanel/packages", icon: Package },
  { label: "Enquiries", href: "/xpanel/enquiries", icon: MessageSquare },
  { label: "Blog Posts", href: "/xpanel/blog", icon: FileText },
  { label: "Testimonials", href: "/xpanel/testimonials", icon: Star },
  { label: "Gallery", href: "/xpanel/gallery", icon: Image },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-navy-light border-r border-slate-800 flex flex-col shrink-0 min-h-screen">
      {/* Logo */}
      <div className="p-5 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-solar-gradient rounded-lg flex items-center justify-center">
            <Sun className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-display font-bold text-sm text-white">PVEnergyPlus</div>
            <div className="text-[10px] text-slate-500 uppercase tracking-wider">Admin Panel</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
              pathname === href || pathname.startsWith(href + "/")
                ? "bg-solar-orange text-white shadow-solar"
                : "text-slate-400 hover:text-white hover:bg-navy"
            )}
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-navy transition-all"
        >
          <ExternalLink className="w-4 h-4" />
          View Website
        </a>
        <button
          onClick={() => signOut({ callbackUrl: "/xpanel/login" })}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-900/20 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}

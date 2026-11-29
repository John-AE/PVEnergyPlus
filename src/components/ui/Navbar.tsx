"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Sun, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Why Solar?", href: "#why-solar" },
  { label: "Packages", href: "#packages" },
  { label: "Gallery", href: "#gallery" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminClickCount, setAdminClickCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hidden admin access: click logo 5 times quickly
  const handleLogoClick = () => {
    setAdminClickCount((c) => {
      const next = c + 1;
      if (next >= 5) {
        window.location.href = "/xpanel/login";
        return 0;
      }
      setTimeout(() => setAdminClickCount(0), 2000);
      return next;
    });
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-navy/95 backdrop-blur-md border-b border-slate-800/50 shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container-custom section-padding py-0">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo — clicking 5x opens admin */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="PVEnergyPlus Home"
          >
            <div className="relative">
              <div className="w-9 h-9 bg-solar-gradient rounded-xl flex items-center justify-center shadow-solar group-hover:shadow-solar-lg transition-all duration-300 group-hover:scale-110">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-sky-blue rounded-full border-2 border-navy animate-pulse" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-xl text-white">
                PV<span className="text-solar-orange">Energy</span>Plus
              </span>
              <span className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
                Solar Solutions
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-slate-300 hover:text-solar-orange rounded-lg
                           transition-colors duration-200 font-medium text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              className="btn-primary text-sm py-2.5 flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Get Free Quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-navy-light/98 backdrop-blur-md border-b border-slate-800">
          <div className="container-custom section-padding py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 text-slate-300 hover:text-solar-orange hover:bg-navy rounded-xl
                           transition-all duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary text-center mt-2"
              onClick={() => setMenuOpen(false)}
            >
              Get Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

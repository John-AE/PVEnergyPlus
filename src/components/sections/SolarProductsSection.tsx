"use client";

import { useEffect, useRef, useState } from "react";
import { Battery, Sun, Zap, Box, Cable, Shield } from "lucide-react";

const products = [
  {
    id: 1,
    icon: Sun,
    name: "Advanced Solar Panels",
    description: "Next-generation Mono-PERC & Bifacial solar panels with up to 23% efficiency. Brands: Jinko, Risen, Canadian Solar.",
    specs: ["550W–670W per panel", "Up to 23% efficiency", "30-year performance warranty", "Anti-soiling & anti-reflective coating"],
    color: "#F97316",
    glow: "rgba(249,115,22,0.3)",
    image: "🌞",
  },
  {
    id: 2,
    icon: Zap,
    name: "Hybrid Solar Inverters",
    description: "Smart hybrid inverters that seamlessly switch between solar, battery, and grid. Brands: Deye, Growatt, Victron Energy.",
    specs: ["2KVA to 20KVA options", "MPPT charge controller built-in", "Wi-Fi monitoring via app", "Pure sine wave output"],
    color: "#0EA5E9",
    glow: "rgba(14,165,233,0.3)",
    image: "⚡",
  },
  {
    id: 3,
    icon: Battery,
    name: "Lithium Iron Phosphate Batteries",
    description: "Long-life LiFePO4 batteries with built-in BMS protection. Brands: Cworth Energy, Pylontech, BYD.",
    specs: ["2.4kWh to 15kWh modules", "6000+ charge cycles (16+ years)", "Built-in BMS protection", "Stackable & expandable"],
    color: "#22C55E",
    glow: "rgba(34,197,94,0.3)",
    image: "🔋",
  },
  {
    id: 4,
    icon: Battery,
    name: "Tubular Lead-Acid Batteries",
    description: "Robust tubular batteries for high-cycling applications. Brands: Luminous, Sukam, Eastman.",
    specs: ["100Ah–200Ah capacity", "Deep cycle optimized", "2–5 year lifespan", "Cost-effective option"],
    color: "#8B5CF6",
    glow: "rgba(139,92,246,0.3)",
    image: "🔌",
  },
  {
    id: 5,
    icon: Box,
    name: "Solar Charge Controllers",
    description: "MPPT and PWM controllers for optimized battery charging and panel energy harvest.",
    specs: ["20A to 100A options", "MPPT up to 98% efficiency", "LCD display & USB ports", "Over-charge protection"],
    color: "#F59E0B",
    glow: "rgba(245,158,11,0.3)",
    image: "🎛️",
  },
  {
    id: 6,
    icon: Cable,
    name: "Solar Cables & Accessories",
    description: "UV-resistant DC cables, MC4 connectors, surge protectors, isolators and all mounting hardware.",
    specs: ["4mm² to 25mm² DC cables", "MC4 waterproof connectors", "Surge & lightning protectors", "Aluminium mounting rails"],
    color: "#EC4899",
    glow: "rgba(236,72,153,0.3)",
    image: "🔧",
  },
  {
    id: 7,
    icon: Shield,
    name: "Solar Monitoring Systems",
    description: "Smart Wi-Fi energy monitors to track your solar generation, battery state, and savings in real time.",
    specs: ["Real-time data via app", "Energy export tracking", "SMS & app alerts", "Historical reports"],
    color: "#06B6D4",
    glow: "rgba(6,182,212,0.3)",
    image: "📱",
  },
];

export default function SolarProductsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.getAttribute("data-id") || "0");
            setVisibleCards((prev) => new Set([...prev, id]));
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = sectionRef.current?.querySelectorAll("[data-id]");
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)",
      }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #F97316, transparent)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #0EA5E9, transparent)" }}
        />
      </div>

      <div className="container-custom section-padding py-0">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge badge-orange mb-4">Our Equipment</div>
          <h2 className="section-title mb-4">
            World-Class Solar{" "}
            <span className="gradient-text">Equipment</span>
          </h2>
          <p className="section-subtitle mx-auto">
            We only install premium, proven solar equipment — no cheap knockoffs. 
            Every component is backed by manufacturer warranties.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => {
            const Icon = product.icon;
            const isVisible = visibleCards.has(product.id);

            return (
              <div
                key={product.id}
                data-id={product.id}
                className={`card p-6 cursor-default group transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: `${index * 80}ms`,
                }}
              >
                {/* Icon & Emoji */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${product.color}20`, border: `1px solid ${product.color}30` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: product.color }} />
                  </div>
                  <span className="text-3xl">{product.image}</span>
                </div>

                <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-solar-orange transition-colors">
                  {product.name}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>

                {/* Specs */}
                <ul className="space-y-1.5">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-slate-300">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: product.color }}
                      />
                      {spec}
                    </li>
                  ))}
                </ul>

                {/* Bottom glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `inset 0 -1px 20px ${product.glow}` }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X, Zap, Star, Phone } from "lucide-react";
import type { Package } from "@/lib/db";
import { formatPrice } from "@/lib/utils";

const badgeColors: Record<string, string> = {
  orange: "badge bg-orange-500/20 text-orange-300 border border-orange-500/40",
  blue: "badge bg-sky-500/20 text-sky-300 border border-sky-500/40",
  green: "badge bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",
  purple: "badge bg-purple-500/20 text-purple-300 border border-purple-500/40",
  red: "badge bg-rose-500/20 text-rose-300 border border-rose-500/40",
  yellow: "badge bg-amber-500/20 text-amber-300 border border-amber-500/40",
};

const cardAccents: string[] = [
  "border-zinc-800 hover:border-zinc-600",
  "border-zinc-500 shadow-card-hover",
  "border-zinc-700 hover:border-zinc-500",
  "border-zinc-700 hover:border-zinc-500",
];

const defaultPackages = [
  {
    id: 1, name: "Starter Solar", slug: "starter-solar", tagline: "Perfect for small apartments & studios",
    price: 900000, badge: null, badge_color: null, is_featured: false, is_active: true, sort_order: 1,
    items: [
      { id: 1, item_name: "2KVA Hybrid Solar Inverter by Deye", quantity: 1 },
      { id: 2, item_name: "550W Mono-PERC Solar Panel", quantity: 2 },
      { id: 3, item_name: "2.4kWh LiFePO4 Battery by Cworth Energy", quantity: 1 },
      { id: 4, item_name: "Professional Installation (Lagos)", quantity: 1 },
    ],
    features: [
      { id: 1, feature: "Powers fans, lights, TV & phone charging", is_included: true },
      { id: 2, feature: "Runs up to 8 hours without sun", is_included: true },
      { id: 3, feature: "Mobile app monitoring", is_included: false },
      { id: 4, feature: "1-year warranty on all components", is_included: true },
    ],
  },
];

interface PackagesSectionProps {
  packages: Package[];
}

export default function PackagesSection({ packages }: PackagesSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const displayPackages = packages.length > 0 ? packages : defaultPackages;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="packages" ref={ref} className="py-20 lg:py-28 bg-navy">
      <div className="container-custom section-padding py-0">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="badge badge-orange mb-4">Solar Packages</div>
          <h2 className="section-title mb-4">
            Choose Your{" "}
            <span className="gradient-text">Solar System</span>
          </h2>
          <p className="section-subtitle mx-auto">
            All packages include professional installation in Lagos, certified equipment, 
            and after-sales support. No hidden charges — price includes VAT.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {displayPackages.map((pkg, index) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg as Package}
              accentClass={cardAccents[index % cardAccents.length]}
              delay={index * 100}
              visible={visible}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-navy-light border border-slate-800 rounded-3xl p-8">
          <div className="text-4xl mb-3">🤔</div>
          <h3 className="font-display font-bold text-xl text-white mb-2">
            Not sure which package is right for you?
          </h3>
          <p className="text-slate-400 mb-5">
            Our solar experts will assess your power needs and recommend the perfect system — for free!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact" className="btn-primary inline-flex items-center justify-center gap-2">
              <Zap className="w-4 h-4" /> Get Free Assessment
            </a>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2347030759456"}?text=Hello! I need help choosing a solar package.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" /> WhatsApp Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  accentClass,
  delay,
  visible,
}: {
  pkg: Package;
  accentClass: string;
  delay: number;
  visible: boolean;
}) {
  const badgeClass = pkg.badge_color
    ? badgeColors[pkg.badge_color] || "badge bg-zinc-800 text-white border border-zinc-700"
    : "badge bg-zinc-800 text-white border border-zinc-700";

  return (
    <div
      className={`relative flex flex-col rounded-2xl border-2 bg-gradient-to-b from-navy-light to-navy 
                  transition-all duration-700 hover:-translate-y-2 hover:shadow-card-hover
                  ${accentClass} ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Featured banner (only if package doesn't already have a badge) */}
      {pkg.is_featured && !pkg.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-zinc-800 border border-zinc-600 px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-solar flex items-center gap-1">
          <Star className="w-3 h-3 fill-white" /> MOST POPULAR
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Badge */}
        {pkg.badge && (
          <div className={`${badgeClass} self-start mb-3`}>{pkg.badge}</div>
        )}

        {/* Name & tagline */}
        <h3 className="font-display font-bold text-xl text-white mb-1">{pkg.name}</h3>
        <p className="text-slate-400 text-sm mb-5">{pkg.tagline}</p>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className="font-display font-black text-3xl text-white">
              {formatPrice(pkg.price)}
            </span>
          </div>
          <div className="text-zinc-500 text-xs mt-0.5">All-inclusive. Installation included.</div>
        </div>

        {/* Equipment List */}
        {pkg.items && pkg.items.length > 0 && (
          <div className="mb-5">
            <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-2">
              Equipment Included:
            </div>
            <ul className="space-y-2">
              {(pkg.items as { id: number; item_name: string; quantity: number }[]).map((item) => (
                <li key={item.id} className="flex items-start gap-2 text-sm text-zinc-300">
                  <div className="w-4 h-4 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  </div>
                  <span>
                    {item.quantity > 1 && (
                      <span className="text-white font-semibold">{item.quantity}× </span>
                    )}
                    {item.item_name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Features */}
        {pkg.features && pkg.features.length > 0 && (
          <ul className="space-y-2 mb-6 mt-auto">
            {(pkg.features as { id: number; feature: string; is_included: boolean }[]).map((feat) => (
              <li key={feat.id} className="flex items-center gap-2 text-sm">
                {feat.is_included ? (
                  <Check className="w-4 h-4 text-energy-green flex-shrink-0" />
                ) : (
                  <X className="w-4 h-4 text-slate-600 flex-shrink-0" />
                )}
                <span className={feat.is_included ? "text-slate-200" : "text-slate-500 line-through"}>
                  {feat.feature}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        <div className="mt-auto pt-4">
          <a
            href={`#contact?package=${pkg.slug}`}
            className={`w-full text-center block py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
              pkg.is_featured
                ? "btn-primary"
                : "bg-navy border-2 border-zinc-700 text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800 hover:text-white"
            }`}
          >
            Get This Package
          </a>
        </div>
      </div>
    </div>
  );
}

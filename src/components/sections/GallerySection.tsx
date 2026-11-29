"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MapPin, Calendar } from "lucide-react";
import type { GalleryItem } from "@/lib/db";

const placeholderItems: GalleryItem[] = [
  { id: 1, title: "Residential Installation, Lekki", description: "5KVA system for a 3-bedroom apartment", image_url: "", location: "Lekki, Lagos", installation_date: "2024-08-15", package_name: "Home Comfort", is_active: true, sort_order: 1 },
  { id: 2, title: "Apartment Complex, Ikeja", description: "8KVA premium system", image_url: "", location: "Ikeja, Lagos", installation_date: "2024-07-20", package_name: "Power Premium", is_active: true, sort_order: 2 },
  { id: 3, title: "Office Building, VI", description: "Enterprise system for a SME", image_url: "", location: "Victoria Island, Lagos", installation_date: "2024-06-10", package_name: "Enterprise Max", is_active: true, sort_order: 3 },
  { id: 4, title: "Home Solar, Ajah", description: "Starter system for a studio apartment", image_url: "", location: "Ajah, Lagos", installation_date: "2024-09-01", package_name: "Starter Solar", is_active: true, sort_order: 4 },
];

interface GallerySectionProps {
  items: GalleryItem[];
}

export default function GallerySection({ items }: GallerySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const displayItems = items.length > 0 ? items : placeholderItems;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="gallery" ref={ref} className="py-20 lg:py-28 bg-navy-light">
      <div className="container-custom section-padding py-0">
        <div className="text-center mb-12">
          <div className="badge badge-blue mb-4">Our Work</div>
          <h2 className="section-title mb-4">
            Real Installations,{" "}
            <span className="gradient-text">Real Results</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Browse our portfolio of completed solar installations across Lagos. 
            Every project is delivered to the highest standard.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden aspect-[4/3] bg-navy border border-slate-800
                          cursor-pointer transition-all duration-700 hover:scale-105 hover:shadow-card-hover
                          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {item.image_url ? (
                <Image
                  src={item.image_url}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                // Placeholder visual when no image is uploaded yet
                <div className="absolute inset-0 flex flex-col items-center justify-center"
                     style={{ background: `linear-gradient(135deg, #1E293B, #0F172A)` }}>
                  <div className="text-5xl mb-2">
                    {index % 4 === 0 ? "🏠" : index % 4 === 1 ? "🏢" : index % 4 === 2 ? "⚡" : "☀️"}
                  </div>
                  <div className="text-slate-500 text-sm">Photo Coming Soon</div>
                </div>
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <div className="font-semibold text-white text-sm mb-1">{item.title}</div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  {item.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {item.location}
                    </span>
                  )}
                  {item.package_name && (
                    <span className="badge badge-orange text-[10px] py-0.5">{item.package_name}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-slate-400 text-sm">
            📸 More photos of completed installations added regularly. Follow us on Instagram for daily updates.
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle, Users, Award, TrendingUp } from "lucide-react";

const stats = [
  { value: "500+", label: "Installations Completed", icon: CheckCircle },
  { value: "1,200+", label: "Happy Families", icon: Users },
  { value: "5★", label: "Average Rating", icon: Award },
  { value: "₦0", label: "Monthly Fuel Spent", icon: TrendingUp },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-20 lg:py-28 bg-navy">
      <div className="container-custom section-padding py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Visual */}
          <div
            className={`relative transition-all duration-1000 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            {/* Main card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-solar-orange/20 to-sky-blue/20 border border-slate-700">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">☀️</div>
                  <div className="font-display font-bold text-3xl text-white">PVEnergyPlus</div>
                  <div className="text-slate-400">Lagos Solar Experts</div>
                </div>
              </div>
              {/* Grid pattern overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "linear-gradient(#0EA5E9 1px, transparent 1px), linear-gradient(90deg, #0EA5E9 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-solar-gradient rounded-2xl px-5 py-3 shadow-solar-lg">
              <div className="font-display font-bold text-white text-xl">7+</div>
              <div className="text-orange-100 text-xs">Years Experience</div>
            </div>
            <div className="absolute -top-4 -left-4 bg-sky-blue rounded-xl px-4 py-2.5 shadow-glow-blue">
              <div className="font-display font-bold text-white text-lg">Lagos</div>
              <div className="text-sky-100 text-xs">Based & Operated</div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="badge badge-orange mb-4">About Us</div>
            <h2 className="section-title mb-5">
              Lagos&apos; Trusted Solar{" "}
              <span className="gradient-text">Installation Experts</span>
            </h2>
            <div className="space-y-4 text-slate-400 leading-relaxed mb-8">
              <p>
                PVEnergyPlus was founded with one mission: to make clean, affordable 
                solar power accessible to every Nigerian household. We got tired of 
                watching Lagosians spend a fortune on fuel while the sun shines for free.
              </p>
              <p>
                With over 7 years of experience and 500+ successful installations 
                across Lagos, we are the go-to solar company for homes, apartments, 
                and businesses that want reliable power without the monthly fuel bill.
              </p>
              <p>
                Every system we install uses <strong className="text-white">certified equipment</strong> from 
                top global brands — no compromises on quality, no hidden costs.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-navy-light border border-slate-800 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-solar-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-solar-orange" />
                    </div>
                    <div>
                      <div className="font-display font-bold text-white text-xl">{stat.value}</div>
                      <div className="text-slate-500 text-xs">{stat.label}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

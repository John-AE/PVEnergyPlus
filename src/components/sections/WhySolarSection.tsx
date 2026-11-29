"use client";

import { useEffect, useRef, useState } from "react";
import {
  TrendingDown, Volume2, Leaf, Shield, SmartphoneIcon, Clock,
  Fuel, Wrench, Skull, ThumbsDown
} from "lucide-react";

const solarBenefits = [
  { icon: TrendingDown, title: "Zero Monthly Fuel Bills", desc: "The sun is free. Once installed, your energy cost drops to nearly ₦0 per month." },
  { icon: Volume2, title: "Complete Silence", desc: "No more generator noise disturbing your family, neighbours, or business." },
  { icon: Leaf, title: "Clean & Eco-Friendly", desc: "Zero emissions, zero fumes. Breathe clean air and reduce your carbon footprint." },
  { icon: Shield, title: "Power Stability", desc: "No more voltage fluctuations destroying your appliances. Pure, clean sine-wave power." },
  { icon: SmartphoneIcon, title: "Smart Monitoring", desc: "Track your energy in real-time from your phone. Know exactly how much you're saving." },
  { icon: Clock, title: "24/7 Power Supply", desc: "With battery storage, you have power day and night — NEPA or no NEPA." },
];

const generatorProblems = [
  { icon: Fuel, title: "Skyrocketing Fuel Costs", desc: "PMS prices keep rising. The average Lagos home spends ₦60,000–₦120,000 monthly on fuel alone." },
  { icon: Wrench, title: "Constant Maintenance", desc: "Engine oil, spark plugs, service calls — a generator is an endless money pit." },
  { icon: Skull, title: "Carbon Monoxide Risk", desc: "Generator fumes kill. Dozens of Nigerians die from CO poisoning every year." },
  { icon: ThumbsDown, title: "Disturbing Everyone", desc: "Noise complaints from neighbours, stress during the night, no peace at all." },
];

export default function WhySolarSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why-solar" ref={ref} className="py-20 lg:py-28 bg-navy-light">
      <div className="container-custom section-padding py-0">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="badge badge-orange mb-4">Why Solar?</div>
          <h2 className="section-title mb-4">
            Your Generator Is{" "}
            <span className="text-red-400">Robbing You</span> —{" "}
            <span className="gradient-text">Solar Saves You</span>
          </h2>
          <p className="section-subtitle mx-auto">
            The average Lagos generator owner spends over <strong className="text-white">₦1.2 million per year</strong> on 
            fuel and maintenance. Solar pays for itself in under 3 years.
          </p>
        </div>

        {/* Two columns: Problems vs Benefits */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Generator Problems */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="bg-red-950/30 border border-red-900/30 rounded-3xl p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl text-red-400 mb-6 flex items-center gap-2">
                <span className="text-2xl">⛽</span> With a Generator
              </h3>
              <div className="space-y-5">
                {generatorProblems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-red-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-red-400" />
                      </div>
                      <div>
                        <div className="font-semibold text-white mb-1">{item.title}</div>
                        <div className="text-slate-400 text-sm leading-relaxed">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Solar Benefits */}
          <div
            className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="bg-energy-green/5 border border-energy-green/20 rounded-3xl p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl text-energy-green mb-6 flex items-center gap-2">
                <span className="text-2xl">☀️</span> With PVEnergyPlus Solar
              </h3>
              <div className="space-y-5">
                {solarBenefits.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-energy-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-energy-green" />
                      </div>
                      <div>
                        <div className="font-semibold text-white mb-1">{item.title}</div>
                        <div className="text-slate-400 text-sm leading-relaxed">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Savings Calculator CTA */}
        <div
          className={`text-center bg-gradient-to-r from-solar-orange/10 via-sky-blue/10 to-energy-green/10 
                      border border-solar-orange/20 rounded-3xl p-8 sm:p-12 transition-all duration-700 delay-400
                      ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-5xl mb-4">💰</div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-3">
            How Much Could You Save?
          </h3>
          <p className="text-slate-400 mb-6 max-w-xl mx-auto">
            If you spend <strong className="text-solar-orange">₦80,000/month</strong> on fuel, 
            that&apos;s <strong className="text-red-400">₦960,000/year</strong> going up in smoke. 
            Our Home Comfort solar package at <strong className="text-energy-green">₦1,750,000</strong> pays 
            for itself in under <strong className="text-white">2 years</strong> — then 20+ years of free power!
          </p>
          <a href="#packages" className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4">
            See All Packages →
          </a>
        </div>
      </div>
    </section>
  );
}

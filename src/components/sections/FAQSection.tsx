"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How much does a solar installation cost?",
    a: "Our packages start from ₦900,000 for a Starter Solar system (suitable for a studio or 1-bedroom apartment) and go up to ₦6.5 million for our Enterprise Max commercial system. All prices include equipment, installation, and 1-year support.",
  },
  {
    q: "How long does the installation take?",
    a: "Most residential installations are completed in 1–2 days. The process includes site assessment, panel mounting, inverter installation, battery setup, and system commissioning. We work efficiently to minimise disruption to your household.",
  },
  {
    q: "What is a hybrid solar inverter?",
    a: "A hybrid inverter can run from solar panels, charge your battery bank, and also draw from the NEPA grid when needed — all automatically. This means your home always has power regardless of weather or NEPA supply.",
  },
  {
    q: "How long will the battery last if there's no sun?",
    a: "It depends on your energy consumption. Our Starter package typically provides 6–8 hours of normal household use (lights, fans, TV, phone charging). Premium packages with larger batteries can run 10–16 hours without sun.",
  },
  {
    q: "What is the lifespan of the solar system?",
    a: "Solar panels last 25–30 years with minimal degradation. Our lithium iron phosphate (LiFePO4) batteries last 10–15 years or 6,000+ charge cycles. Inverters typically last 10–12 years. The system will pay for itself many times over its lifetime.",
  },
  {
    q: "Do you offer any warranty or after-sales support?",
    a: "Yes! All packages include at minimum a 1-year workmanship warranty on installation plus manufacturer warranties on each component. Our Premium and Enterprise packages include extended support with bi-annual maintenance visits.",
  },
  {
    q: "Can I expand my system in the future?",
    a: "Absolutely. All our systems are designed to be expandable. You can add more solar panels, increase battery capacity, or upgrade your inverter as your power needs grow. We'll help you plan for future expansion from day one.",
  },
  {
    q: "Do you service areas outside Lagos?",
    a: "Currently we primarily serve Lagos. For locations outside Lagos (Abuja, Port Harcourt, Ibadan etc.), please contact us — we may be able to arrange installation with our partner network depending on your location.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-navy-light">
      <div className="container-custom section-padding py-0">
        <div className="text-center mb-12">
          <div className="badge badge-blue mb-4">FAQ</div>
          <h2 className="section-title mb-4">
            Frequently Asked{" "}
            <span className="gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Everything you need to know about going solar in Lagos.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "border rounded-2xl overflow-hidden transition-all duration-300",
                openIndex === index
                  ? "border-solar-orange/50 bg-solar-orange/5"
                  : "border-slate-800 bg-navy hover:border-slate-700"
              )}
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-white text-sm sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-solar-orange flex-shrink-0 transition-transform duration-300",
                    openIndex === index ? "rotate-180" : ""
                  )}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-slate-400 text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <p className="text-slate-400 mb-4">Still have questions?</p>
          <a href="#contact" className="btn-primary inline-flex">
            Ask Us Directly →
          </a>
        </div>
      </div>
    </section>
  );
}

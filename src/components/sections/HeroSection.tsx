"use client";

import { ArrowDown, ShieldCheck, Zap } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#09090B]">
      {/* Architectural monochrome grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Subtle top-center monochrome spotlight */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 15%, rgba(255,255,255,0.07) 0%, rgba(24,24,27,0.35) 55%, transparent 100%)",
        }}
      />

      {/* Content */}
      <div className="container-custom section-padding pt-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Dark gray pill with white text */}
          <div className="inline-flex items-center gap-2 bg-zinc-800/90 border border-zinc-700 rounded-full px-4 py-2 mb-8 animate-fadeInUp">
            <ShieldCheck className="w-4 h-4 text-white" />
            <span className="text-white font-semibold text-xs sm:text-sm tracking-wide uppercase">
              Lagos&apos; Trusted Solar Engineering Partner
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl text-white leading-[1.08] tracking-tight mb-6">
            Stop Burning{" "}
            <span className="text-[#216869] underline decoration-zinc-600 decoration-2 underline-offset-8">
              {"Fuel Money".split("").map((char, index) =>
                char === " " ? (
                  " "
                ) : (
                  <span
                    key={index}
                    className="letter-wobble underline decoration-zinc-600 decoration-2 underline-offset-8"
                  >
                    {char}
                  </span>
                )
              )}
            </span>
            <br />
            Go Solar Today
          </h1>

          <p className="text-zinc-400 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Engineered for Lagos homes and businesses ready to eliminate generator
            dependence. Clean, silent, and{" "}
            <strong className="text-white font-semibold">
              certified solar systems
            </strong>{" "}
            starting at{" "}
            <strong className="text-white font-semibold">₦900,000</strong> — installed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-white font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 shadow-lg"
            >
              <Zap className="w-5 h-5 text-white" />
              View Packages & Prices
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-transparent border border-zinc-700 text-zinc-200 hover:bg-zinc-900 hover:border-zinc-500 hover:text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300"
            >
              Get Free Consultation
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-6 max-w-xl mx-auto bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 sm:p-6">
            {[
              { value: "500+", label: "Installations" },
              { value: "₦0", label: "Fuel Cost" },
              { value: "5★", label: "Client Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-2xl sm:text-3xl text-white">
                  {stat.value}
                </div>
                <div className="text-zinc-400 text-xs sm:text-sm font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500">
        <span className="text-xs font-medium tracking-widest uppercase">
          Scroll to explore
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce" />
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0A0A0A)",
        }}
      />
    </section>
  );
}

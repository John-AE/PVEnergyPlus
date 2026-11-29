"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, Zap, Star } from "lucide-react";

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (!heroRef.current) return;
      const scrollY = window.scrollY;
      const clouds = heroRef.current.querySelectorAll("[data-parallax]");
      clouds.forEach((cloud) => {
        const speed = parseFloat((cloud as HTMLElement).dataset.parallax || "0.3");
        (cloud as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`;
      });
    };
    window.addEventListener("scroll", handleParallax);
    return () => window.removeEventListener("scroll", handleParallax);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0EA5E9 0%, #38BDF8 25%, #7DD3FC 55%, #BAE6FD 75%, #E0F2FE 100%)",
      }}
    >
      {/* Sun */}
      <div
        className="absolute top-16 right-[15%] w-32 h-32 rounded-full opacity-90 animate-float"
        data-parallax="-0.1"
        style={{
          background: "radial-gradient(circle, #FEF3C7 0%, #FDE68A 40%, #F59E0B 70%, #D97706 100%)",
          boxShadow: "0 0 60px rgba(251,191,36,0.6), 0 0 120px rgba(251,191,36,0.3)",
        }}
      />

      {/* Sun rays */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute top-28 right-[20.5%] w-0.5 origin-bottom opacity-30"
          style={{
            height: "80px",
            background: "linear-gradient(to top, transparent, #FEF3C7)",
            transform: `rotate(${i * 45}deg) translateY(-80px)`,
          }}
        />
      ))}

      {/* Clouds */}
      <Cloud
        className="absolute top-24 cloud-1"
        style={{ left: "-100px", width: "280px" }}
        parallax="0.05"
      />
      <Cloud
        className="absolute top-40 cloud-2"
        style={{ left: "-200px", width: "200px" }}
        parallax="0.08"
      />
      <Cloud
        className="absolute top-16 cloud-3"
        style={{ left: "-150px", width: "160px", opacity: 0.6 }}
        parallax="0.04"
      />

      {/* Content */}
      <div className="container-custom section-padding pt-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-8 animate-fadeInUp">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-navy font-semibold text-sm">Lagos #1 Solar Installation Company</span>
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          </div>

          <h1
            className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl text-navy leading-tight mb-6"
            style={{ animationDelay: "0.1s" }}
          >
            Stop Burning{" "}
            <span
              className="relative inline-block"
              style={{
                background: "linear-gradient(135deg, #F97316, #EA580C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Fuel Money
            </span>
            <br />
            Go Solar Today
          </h1>

          <p className="text-navy/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of Lagos families who have ditched the generator. 
            Clean, silent, and <strong>affordable solar systems</strong> starting at just{" "}
            <strong className="text-solar-orange-dark">₦900,000</strong> — installed!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#packages"
              className="inline-flex items-center justify-center gap-2 btn-primary text-base px-8 py-4"
            >
              <Zap className="w-5 h-5" />
              View Packages & Prices
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm border-2 border-navy/30 text-navy hover:bg-white/40 font-semibold px-8 py-4 rounded-xl transition-all duration-300"
            >
              Get Free Consultation
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {[
              { value: "500+", label: "Installations" },
              { value: "₦0", label: "Fuel Cost" },
              { value: "5★", label: "Rated" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-2xl sm:text-3xl text-navy">{stat.value}</div>
                <div className="text-navy/60 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-navy/50">
        <span className="text-xs font-medium tracking-wider uppercase">Scroll to explore</span>
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </div>

      {/* Bottom fade to dark */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #0F172A)",
        }}
      />
    </section>
  );
}

function Cloud({
  className,
  style,
  parallax,
}: {
  className?: string;
  style?: React.CSSProperties;
  parallax?: string;
}) {
  return (
    <div className={className} style={style} data-parallax={parallax}>
      <svg viewBox="0 0 200 80" fill="white" xmlns="http://www.w3.org/2000/svg" opacity="0.85">
        <ellipse cx="100" cy="60" rx="90" ry="30" />
        <ellipse cx="70" cy="50" rx="50" ry="35" />
        <ellipse cx="130" cy="48" rx="45" ry="32" />
        <ellipse cx="100" cy="40" rx="40" ry="30" />
      </svg>
    </div>
  );
}

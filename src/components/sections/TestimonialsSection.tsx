"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Quote } from "lucide-react";
import type { Testimonial } from "@/lib/db";

const defaultTestimonials: Testimonial[] = [
  { id: 1, customer_name: "Chukwuemeka Obi", location: "Lekki, Lagos", rating: 5, review: "I used to spend over ₦80,000 every month on fuel for my generator. PVEnergyPlus installed the Home Comfort package and now I spend almost nothing. Best investment I've made in years!", package_purchased: "Home Comfort", avatar_url: null, is_active: true, sort_order: 1 },
  { id: 2, customer_name: "Adaeze Nwosu", location: "Ajah, Lagos", rating: 5, review: "The installation was professional and fast. My whole family is amazed at how quiet and reliable solar power is compared to our old Mikano. Highly recommend PVEnergyPlus!", package_purchased: "Starter Solar", avatar_url: null, is_active: true, sort_order: 2 },
  { id: 3, customer_name: "Babatunde Fashola", location: "Victoria Island, Lagos", rating: 5, review: "The Power Premium package was perfect for my 4-bedroom home. No more NEPA wahala, no more generator noise. I wish I did this earlier. Worth every naira!", package_purchased: "Power Premium", avatar_url: null, is_active: true, sort_order: 3 },
];

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const displayTestimonials = testimonials.length > 0 ? testimonials : defaultTestimonials;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="testimonials" ref={ref} className="py-20 lg:py-28 bg-navy">
      <div className="container-custom section-padding py-0">
        <div className="text-center mb-14">
          <div className="badge badge-orange mb-4">Testimonials</div>
          <h2 className="section-title mb-4">
            What Our{" "}
            <span className="gradient-text">Customers Say</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Over 500 Lagos families have made the switch. Here&apos;s what they think.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayTestimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`card p-6 relative transition-all duration-700 hover:-translate-y-1
                          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-solar-orange/30 mb-4" />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Review */}
              <p className="text-slate-300 leading-relaxed mb-5 text-sm">
                &ldquo;{testimonial.review}&rdquo;
              </p>

              {/* Customer */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-800">
                <div className="w-10 h-10 rounded-full bg-solar-gradient flex items-center justify-center font-bold text-white">
                  {testimonial.customer_name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm">{testimonial.customer_name}</div>
                  <div className="text-slate-500 text-xs">{testimonial.location}</div>
                </div>
                {testimonial.package_purchased && (
                  <div className="ml-auto badge badge-orange text-[10px] py-0.5">
                    {testimonial.package_purchased}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

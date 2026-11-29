"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Send, Phone, Mail, MapPin, MessageCircle } from "lucide-react";

const schema = z.object({
  full_name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  location: z.string().optional(),
  package_interest: z.string().optional(),
  property_type: z.string().optional(),
  current_power_spend: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const packages = ["Starter Solar (₦900,000)", "Home Comfort (₦1,750,000)", "Power Premium (₦3,200,000)", "Enterprise Max (₦6,500,000)", "Not sure yet — need advice"];
const propertyTypes = ["Apartment / Flat", "Detached House", "Semi-detached House", "Office / Shop", "Commercial Building"];
const spendRanges = ["Below ₦30,000/month", "₦30,000 – ₦60,000/month", "₦60,000 – ₦100,000/month", "₦100,000 – ₦200,000/month", "Above ₦200,000/month"];

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [preselectedPackage, setPreselectedPackage] = useState("");

  useEffect(() => {
    // Check URL for pre-selected package
    const hash = window.location.hash;
    if (hash.includes("package=")) {
      const pkg = decodeURIComponent(hash.split("package=")[1]);
      const matched = packages.find((p) => p.toLowerCase().includes(pkg.toLowerCase()));
      if (matched) setPreselectedPackage(matched);
    }
  }, []);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { package_interest: preselectedPackage },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("🎉 Thanks! We'll contact you within 24 hours.", { duration: 5000 });
        reset();
      } else {
        toast.error("Something went wrong. Please try WhatsApp instead.");
      }
    } catch {
      toast.error("Network error. Please try WhatsApp instead.");
    } finally {
      setLoading(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348012345678";

  return (
    <section id="contact" className="py-20 lg:py-28 bg-navy">
      <div className="container-custom section-padding py-0">
        <div className="text-center mb-14">
          <div className="badge badge-orange mb-4">Get In Touch</div>
          <h2 className="section-title mb-4">
            Start Your Solar{" "}
            <span className="gradient-text">Journey Today</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Fill the form below and our solar expert will contact you within 24 hours 
            with a free assessment and customised quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="card p-6">
              <h3 className="font-display font-bold text-white text-xl mb-5">Contact Us Directly</h3>
              <div className="space-y-5">
                <a href="tel:+2348012345678" className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-solar-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-solar-orange" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs mb-0.5">Phone</div>
                    <div className="text-white group-hover:text-solar-orange transition-colors font-medium">+234 801 234 5678</div>
                  </div>
                </a>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Hello PVEnergyPlus! I'd like to get a solar quote.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs mb-0.5">WhatsApp</div>
                    <div className="text-white group-hover:text-green-400 transition-colors font-medium">+234 801 234 5678</div>
                  </div>
                </a>
                <a href="mailto:info@pvenergyplus.com" className="flex items-start gap-3 group">
                  <div className="w-10 h-10 bg-sky-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-sky-blue" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs mb-0.5">Email</div>
                    <div className="text-white group-hover:text-sky-blue transition-colors font-medium">info@pvenergyplus.com</div>
                  </div>
                </a>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-energy-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-energy-green" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs mb-0.5">Location</div>
                    <div className="text-white font-medium">Lagos, Nigeria</div>
                    <div className="text-slate-400 text-xs">Serving all Lagos areas</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-5 bg-gradient-to-br from-solar-orange/10 to-sky-blue/10 border-solar-orange/20">
              <div className="text-3xl mb-2">⚡</div>
              <div className="font-semibold text-white mb-1">Quick Response Guaranteed</div>
              <div className="text-slate-400 text-sm">
                We respond to all enquiries within 24 hours. For urgent requests, 
                WhatsApp us directly for an immediate response.
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit(onSubmit)} className="card p-6 sm:p-8 space-y-5">
              <h3 className="font-display font-bold text-xl text-white mb-2">Get a Free Quote</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="label">Full Name *</label>
                  <input {...register("full_name")} className="input-field" placeholder="e.g. Chukwuemeka Obi" />
                  {errors.full_name && <p className="text-red-400 text-xs mt-1">{errors.full_name.message}</p>}
                </div>
                <div>
                  <label className="label">Phone Number *</label>
                  <input {...register("phone")} className="input-field" placeholder="e.g. 08012345678" />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className="label">Email Address *</label>
                <input {...register("email")} type="email" className="input-field" placeholder="your@email.com" />
                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="label">Your Location</label>
                  <input {...register("location")} className="input-field" placeholder="e.g. Lekki, Lagos" />
                </div>
                <div>
                  <label className="label">Property Type</label>
                  <select {...register("property_type")} className="input-field">
                    <option value="">Select...</option>
                    {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="label">Package Interest</label>
                <select {...register("package_interest")} className="input-field">
                  <option value="">Select a package...</option>
                  {packages.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div>
                <label className="label">Monthly Generator Fuel Spend</label>
                <select {...register("current_power_spend")} className="input-field">
                  <option value="">Select range...</option>
                  {spendRanges.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="label">Additional Message</label>
                <textarea
                  {...register("message")}
                  rows={3}
                  className="input-field resize-none"
                  placeholder="Tell us about your power needs, appliances you want to power, etc."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <><span className="animate-spin">⚙️</span> Submitting...</>
                ) : (
                  <><Send className="w-4 h-4" /> Send My Free Quote Request</>
                )}
              </button>
              <p className="text-slate-500 text-xs text-center">
                Your information is private and will never be shared. We&apos;ll only contact you about your solar enquiry.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

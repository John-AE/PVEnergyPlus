import Link from "next/link";
import { Sun, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Gallery", href: "#gallery" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ],
  Services: [
    { label: "Solar Installation", href: "#packages" },
    { label: "Battery Storage", href: "#packages" },
    { label: "Inverter Systems", href: "#packages" },
    { label: "Maintenance", href: "#contact" },
  ],
  Packages: [
    { label: "Starter Solar", href: "#packages" },
    { label: "Home Comfort", href: "#packages" },
    { label: "Power Premium", href: "#packages" },
    { label: "Enterprise Max", href: "#packages" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-light border-t border-slate-800">
      <div className="container-custom section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-solar-gradient rounded-xl flex items-center justify-center shadow-solar">
                <Sun className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-xl text-white">
                  PV<span className="text-solar-orange">Energy</span>Plus
                </div>
                <div className="text-[10px] text-slate-400 tracking-wider uppercase">Solar Solutions</div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-sm">
              Making solar available for all Nigerians. Stop spending on fuel — 
              join thousands of Lagos households already enjoying clean, reliable solar power.
            </p>
            <div className="flex flex-col gap-2.5 text-sm text-slate-400">
              <a href="tel:+2348012345678" className="flex items-center gap-2 hover:text-solar-orange transition-colors">
                <Phone className="w-4 h-4 text-solar-orange" /> +234 801 234 5678
              </a>
              <a href="mailto:info@pvenergyplus.com" className="flex items-center gap-2 hover:text-solar-orange transition-colors">
                <Mail className="w-4 h-4 text-solar-orange" /> info@pvenergyplus.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-solar-orange" /> Lagos, Nigeria
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-solar-orange text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} PVEnergyPlus. All rights reserved. Lagos, Nigeria.
          </p>
          <div className="flex items-center gap-4">
            {[
              { Icon: Facebook, href: "#", label: "Facebook" },
              { Icon: Instagram, href: "#", label: "Instagram" },
              { Icon: Twitter, href: "#", label: "Twitter" },
              { Icon: Linkedin, href: "#", label: "LinkedIn" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-slate-500 hover:text-solar-orange transition-colors duration-200"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348012345678";
  const message = encodeURIComponent(
    "Hello PVEnergyPlus! I'm interested in getting a solar installation. Can you share more details?"
  );
  const url = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
      aria-label="Chat on WhatsApp"
    >
      <div className="relative">
        {/* Pulse ring */}
        <div className="absolute inset-0 rounded-full bg-zinc-600 animate-ping opacity-30 scale-110" />
        {/* Button */}
        <div className="relative w-14 h-14 rounded-full bg-zinc-800 hover:bg-zinc-700 border border-zinc-600
                        flex items-center justify-center shadow-lg hover:shadow-xl
                        transition-all duration-300 hover:scale-110">
          <MessageCircle className="w-7 h-7 text-white fill-white" />
        </div>
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-navy text-white
                        text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100
                        transition-opacity duration-200 shadow-lg border border-slate-700">
          Chat on WhatsApp
        </div>
      </div>
    </a>
  );
}

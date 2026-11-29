import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "PVEnergyPlus | Making Solar Available for All Nigerians",
  description:
    "Lagos-based solar energy experts. Stop wasting money on fuel — go solar with PVEnergyPlus. Premium solar panels, hybrid inverters & lithium batteries at unbeatable prices.",
  keywords: [
    "solar panels Lagos",
    "solar installation Nigeria",
    "hybrid inverter Lagos",
    "generator alternative Nigeria",
    "solar energy Nigeria",
    "lithium battery Lagos",
    "solar system prices Nigeria",
    "PVEnergyPlus",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "PVEnergyPlus",
    title: "PVEnergyPlus | Making Solar Available for All Nigerians",
    description:
      "Stop spending on fuel. Switch to clean, reliable solar energy. Lagos-based installation experts.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-navy antialiased`}>
        <Providers>
          {children}
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}

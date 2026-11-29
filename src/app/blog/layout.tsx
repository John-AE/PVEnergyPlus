import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | PVEnergyPlus Solar",
  description: "Solar energy guides, tips, and insights for Nigerians. Learn about solar panels, batteries, inverters, and how to save money by switching from generators.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}

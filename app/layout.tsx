import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew Culture — The Pune Brew House | Balewadi High Street",
  description:
    "Specialty coffee, frappes, thick shakes & late-night brews on Balewadi High Street, Pune. Open daily 9:00 AM – 1:30 AM.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0D0B0A] text-[#F5EFEA] antialiased">{children}</body>
    </html>
  );
}
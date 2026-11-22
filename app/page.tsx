"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MENU_ITEMS, WHATSAPP_NUMBER } from "@/lib/menuData";

const FEATURED_ITEMS = MENU_ITEMS.filter((item) => item.featured);

const REVIEWS = [
  {
    name: "Nikhil Vitkar",
    badge: "Local Guide • 5★",
    text: "Renovated with beautiful ambience and lights. Friendly baristas, active charging sockets for laptops and phones, great music, and the perfect vibe from working to chilling with friends.",
  },
  {
    name: "Bhagya",
    badge: "Local Guide • 5★",
    text: "Wonderful experience at Brew Culture Balewadi. Warm ambience, quick service, and Java Chip Frappe is awesome. Definitely a great place to relax and enjoy quality coffee.",
  },
  {
    name: "Darshan Mali",
    badge: "Verified Diner • 5★",
    text: "Cozy and welcoming atmosphere, attentive service, and delicious coffee. A perfect spot on Balewadi High Street to relax and enjoy a great cup.",
  },
];

export default function HomePage() {
  const [franchiseSubmitted, setFranchiseSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", city: "" });

  const handleFranchiseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFranchiseSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F5EFEA] selection:bg-amber-500 selection:text-black">
      {/* Top Info Strip */}
      <div className="border-b border-white/10 bg-[#14100E] px-4 py-2 text-center text-xs text-stone-300">
        <span>Open Daily: </span>
        <strong className="text-amber-400">9:00 AM – 1:30 AM</strong>
        <span className="mx-2 text-stone-600">•</span>
        <span>Balewadi High Street, Pune</span>
        <span className="mx-2 hidden text-stone-600 sm:inline">•</span>
        <span className="hidden sm:inline">Free Parking & Laptop Charging Available</span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0B0A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/40 bg-[#1D1510]">
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-amber-400" aria-hidden="true">
                <path d="M12 3C7.5 3 4 6.8 4 11.8c0 4.6 3.2 8.7 7.4 9.1-.8-2.3-.7-5.5.8-8.7 1.5-3.2 1.7-6.3.6-9.1-.3 0-.5-.1-.8-.1zm3.4.9c.9 2.8.6 5.9-.9 9.1-1.5 3.1-1.6 6.2-.9 8.1 3.7-.7 6.4-4.5 6.4-9.1 0-3.8-1.9-6.9-4.6-8.1z" />
              </svg>
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-white">
                BREW CULTURE
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-400">
                The Pune Brew House
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-stone-300 md:flex">
            <Link href="/menu" className="font-semibold text-amber-400 transition hover:text-amber-300">
              Menu
            </Link>
            <a href="#experience" className="transition hover:text-amber-400">
              Café Vibe
            </a>
            <a href="#reviews" className="transition hover:text-amber-400">
              Reviews (4.2★)
            </a>
            <a href="#franchise" className="transition hover:text-amber-400">
              Franchise
            </a>
            <a href="#visit" className="transition hover:text-amber-400">
              Hours & Location
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-400 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              View Menu & Order
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-22">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300">
              <span>★ 4.2 Google Rating (415+ Reviews) • Women-Owned Café</span>
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Our Culture Runs On{" "}
              <span className="text-amber-400">Coffee.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-300 sm:text-lg">
              Freshly roasted Indian Arabica brews, thick shakes, and signature frappes starting at ₹69. Work with laptop charging sockets, chill outdoors, or grab a late-night cup till 1:30 AM on Balewadi High Street.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/menu"
                className="rounded-full bg-amber-500 px-7 py-3.5 text-sm font-bold text-black transition hover:bg-amber-400"
              >
                Explore Full Menu →
              </Link>
              <a
                href="#visit"
                className="rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-400 hover:text-amber-300"
              >
                Get Directions
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="text-lg font-bold text-white sm:text-2xl">9 AM – 1:30 AM</p>
                <p className="text-xs text-stone-400">Open All 7 Days</p>
              </div>
              <div>
                <p className="text-lg font-bold text-white sm:text-2xl">₹69 – ₹179</p>
                <p className="text-xs text-stone-400">50+ Handcrafted Drinks</p>
              </div>
              <div>
                <p className="text-lg font-bold text-white sm:text-2xl">4.2 ★</p>
                <p className="text-xs text-stone-400">415+ Happy Guests</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-stone-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80"
                alt="Brew Culture Balewadi Specialty Coffee"
                className="h-[380px] w-full object-cover sm:h-[450px]"
              />
              <div className="flex items-center justify-between bg-[#161210] p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Treating the Beans Fairly
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Next to Manali Restaurant, Balewadi High St
                  </p>
                </div>
                <span className="rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                  ● Open Till 1:30 AM
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Bestsellers Preview (Links cleanly to /menu) */}
      <section className="border-b border-white/10 py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Crowd Favorites
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                Signature Picks at Balewadi
              </h2>
            </div>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 underline decoration-amber-500/50 underline-offset-4 hover:text-amber-300"
            >
              See All 50+ Items on Menu Page →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#15110F] p-6 transition hover:border-amber-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-stone-400">
                      {item.category}
                    </span>
                    {item.tag && (
                      <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-white">{item.name}</h3>
                    <span className="text-lg font-extrabold text-amber-400">
                      ₹{item.price}/-
                    </span>
                  </div>
                  {item.desc && (
                    <p className="mt-2 text-sm leading-relaxed text-stone-400">
                      {item.desc}
                    </p>
                  )}
                </div>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <Link
                    href="/menu"
                    className="text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300"
                  >
                    Order on Menu Page →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-block rounded-full border border-amber-500/50 bg-amber-500/10 px-8 py-3.5 text-sm font-bold text-amber-300 transition hover:bg-amber-500 hover:text-black"
            >
              Open Full Interactive Menu (Hot Brews, Frappes, Shakes & Mojitos)
            </Link>
          </div>
        </div>
      </section>

      {/* Why Guests Love Us / Cafe Amenities */}
      <section id="experience" className="border-b border-white/10 bg-[#120F0D] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              More Than Just Coffee
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Designed for Work, Hangouts & Late Nights
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-[#181411] p-6">
              <p className="text-sm font-bold text-amber-400">Work-Friendly Setup</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Active charging sockets at tables for laptops and phones, cozy lighting, and curated background music.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#181411] p-6">
              <p className="text-sm font-bold text-amber-400">Outdoor & Smoking Zone</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Relaxed open-air seating suitable for solo visitors, couples, and large groups of 9+.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#181411] p-6">
              <p className="text-sm font-bold text-amber-400">Free Parking Available</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Plenty of hassle-free, free-of-charge parking right near Balewadi High Street.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#181411] p-6">
              <p className="text-sm font-bold text-amber-400">Inclusive & Welcoming</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Proudly women-owned and LGBTQ+ friendly neighborhood space with warm, attentive baristas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Google Reviews Section */}
      <section id="reviews" className="border-b border-white/10 py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Trusted by Pune Coffee Lovers
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                4.2 ★ Rating Across 415+ Google Reviews
              </h2>
            </div>
            <a
              href="https://www.google.com/maps/place/Brew+Culture+Balewadi/@18.569663,73.7687851,17z/data=!4m8!3m7!1s0x3bc2b91ba55169a7:0x1cb320cbc8b55747!8m2!3d18.569663!4d73.77136!9m1!1b1!16s%2Fg%2F11jzd6g0d9?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-amber-400 underline underline-offset-4"
            >
              Read all 415 reviews on Google →
            </a>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#161210] p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-amber-400">★★★★★</span>
                    <span className="text-[11px] text-stone-400">{rev.badge}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-stone-300">
                    “{rev.text}”
                  </p>
                </div>
                <p className="mt-5 border-t border-white/10 pt-3 text-xs font-bold text-white">
                  — {rev.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Franchise Section */}
      <section id="franchise" className="border-b border-white/10 bg-[#120F0D] py-16 sm:py-22">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
              Partner With Us
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
              Own a Brew Culture Franchise
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
              Bring Pune’s favorite high-street coffee experience to your neighborhood. Proven ₹69–₹179 high-margin beverage menu, compact store setup, complete barista SOPs, and direct roasted bean supply.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-stone-300">
              <li>✓ Compact Kiosk & High-Street Café Models</li>
              <li>✓ Complete Barista Training & Equipment Setup</li>
              <li>✓ Consistent House-Roasted Arabica Supply Chain</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#181411] p-6 sm:p-8">
            {franchiseSubmitted ? (
              <div className="py-8 text-center">
                <p className="text-lg font-bold text-amber-400">
                  Franchise Request Sent!
                </p>
                <p className="mt-2 text-sm text-stone-300">
                  Thank you, {formData.name}. Our team will connect with you shortly.
                </p>
                <button
                  onClick={() => setFranchiseSubmitted(false)}
                  className="mt-5 text-xs font-semibold text-amber-400 underline"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFranchiseSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-white">
                  Request Franchise Brochure
                </h3>
                <div>
                  <label className="block text-xs text-stone-400">Full Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-400">WhatsApp / Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-stone-400">Preferred City / Location</label>
                  <input
                    type="text"
                    required
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g., Kothrud, Viman Nagar, Mumbai"
                    className="mt-1 w-full rounded-lg border border-white/15 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-amber-500 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
                >
                  Request Franchise Details
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Exact Working Hours & Location Footer */}
      <footer id="visit" className="bg-[#090807] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold text-white">BREW CULTURE</p>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">
              Our Culture Runs On Coffee. Specialty brews, frappes, thick shakes, and late-night conversations in Balewadi.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-black hover:bg-amber-400"
              >
                WhatsApp: 072648 11818
              </a>
              <Link
                href="/menu"
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:border-amber-400"
              >
                View Menu
              </Link>
            </div>
          </div>

          {/* Exact Google Maps Hours Table */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Opening Hours
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-stone-300">
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Monday – Sunday</span>
                <span className="font-semibold text-white">9:00 AM – 1:30 AM</span>
              </li>
              <li className="pt-1 text-[11px] text-stone-400">
                *Hours may vary slightly on public holidays.
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Visit Our Balewadi Café
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              Near Balewadi High St, next to Manali Restaurant, Laxman Nagar, Balewadi, Pune, Maharashtra 411045
            </p>
            <a
              href="https://maps.google.com/?q=Brew+Culture+Balewadi+High+Street+Pune"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-xs font-bold text-amber-400 underline underline-offset-4"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
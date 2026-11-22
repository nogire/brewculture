"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CATEGORIES,
  Category,
  MENU_ITEMS,
  MenuItem,
  WHATSAPP_NUMBER,
} from "@/lib/menuData";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [bagOpen, setBagOpen] = useState(false);

  const addItem = (id: string) =>
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));

  const removeItem = (id: string) =>
    setCart((prev) => {
      const copy = { ...prev };
      if (!copy[id]) return copy;
      if (copy[id] === 1) delete copy[id];
      else copy[id] -= 1;
      return copy;
    });

  const visibleCategories =
    selectedCategory === "All"
      ? CATEGORIES.filter((c): c is Exclude<Category, "All"> => c !== "All")
      : [selectedCategory];

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const item = MENU_ITEMS.find((m) => m.id === id);
      return item ? { item, qty } : null;
    })
    .filter((x): x is { item: MenuItem; qty: number } => x !== null);

  const totalCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const subtotal = cartEntries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  const whatsappOrderHref = () => {
    const lines = cartEntries.map(
      ({ item, qty }) => `• ${qty}x ${item.name} — ₹${item.price * qty}`
    );
    const text = `Hi Brew Culture Balewadi! I'd like to order:\n\n${lines.join(
      "\n"
    )}\n\nSubtotal: ₹${subtotal} (+ GST)`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#0D0B0A] text-[#F5EFEA] selection:bg-amber-500 selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0B0A]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-stone-300 transition hover:border-amber-400 hover:text-white"
            >
              ← Home
            </Link>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-white sm:text-lg">
                BREW CULTURE MENU
              </h1>
              <p className="text-[11px] text-amber-400">
                Balewadi High St • Open 9:00 AM – 1:30 AM
              </p>
            </div>
          </div>

          <button
            onClick={() => setBagOpen(true)}
            className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-black transition hover:bg-amber-400 sm:text-sm"
          >
            <span>Order Bag</span>
            <span className="rounded-full bg-black px-2 py-0.5 text-[11px] font-extrabold text-amber-400">
              {totalCount}
            </span>
          </button>
        </div>

        {/* Sticky Filter & Search Bar */}
        <div className="border-t border-white/5 bg-[#120F0D] px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? "bg-amber-500 text-black"
                      : "border border-white/15 bg-white/5 text-stone-300 hover:border-amber-400/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search drink..."
              className="w-full rounded-full border border-white/15 bg-black/50 px-4 py-1.5 text-xs text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none sm:w-56"
            />
          </div>
        </div>
      </header>

      {/* Organized Section-by-Section Menu */}
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex items-center justify-between text-xs text-stone-400">
          <span>Tap + Add to build your WhatsApp takeaway or table order</span>
          <span>*GST Applicable</span>
        </div>

        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const items = MENU_ITEMS.filter(
              (item) =>
                item.category === category &&
                item.name.toLowerCase().includes(search.toLowerCase())
            );
            if (items.length === 0) return null;

            return (
              <section key={category}>
                <div className="mb-4 flex items-center gap-3 border-b border-amber-500/30 pb-2.5">
                  <h2 className="text-xl font-extrabold uppercase tracking-wide text-amber-400">
                    {category}
                  </h2>
                  <span className="text-xs text-stone-500">
                    ({items.length} items)
                  </span>
                </div>

                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#15110F]">
                  {items.map((item) => {
                    const qty = cart[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 px-4 py-3.5 transition hover:bg-white/[0.02] sm:px-6"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-bold text-white sm:text-base">
                              {item.name}
                            </span>
                            {item.tag && (
                              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                                {item.tag}
                              </span>
                            )}
                          </div>
                          {item.desc && (
                            <p className="mt-0.5 truncate text-xs text-stone-400">
                              {item.desc}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-4">
                          <span className="text-sm font-extrabold text-amber-400 sm:text-base">
                            ₹{item.price}/-
                          </span>

                          {qty === 0 ? (
                            <button
                              onClick={() => addItem(item.id)}
                              className="rounded-full border border-amber-500/50 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-300 transition hover:bg-amber-500 hover:text-black"
                            >
                              + Add
                            </button>
                          ) : (
                            <div className="flex items-center gap-2 rounded-full bg-amber-500 px-2.5 py-1 text-black">
                              <button
                                onClick={() => removeItem(item.id)}
                                className="px-1 text-xs font-bold"
                              >
                                −
                              </button>
                              <span className="text-xs font-extrabold">{qty}</span>
                              <button
                                onClick={() => addItem(item.id)}
                                className="px-1 text-xs font-bold"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      {/* Floating Bottom Cart Bar */}
      {totalCount > 0 && !bagOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-lg">
          <button
            onClick={() => setBagOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-amber-500 px-5 py-3.5 text-black shadow-2xl transition hover:bg-amber-400"
          >
            <span className="text-sm font-extrabold">
              {totalCount} {totalCount === 1 ? "Drink" : "Drinks"} • ₹{subtotal}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider">
              Order on WhatsApp →
            </span>
          </button>
        </div>
      )}

      {/* Slide-over Order Drawer */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-white/10 bg-[#120F0D] p-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white">Your Brew Bag</h3>
                <button
                  onClick={() => setBagOpen(false)}
                  className="rounded-lg border border-white/15 px-3 py-1 text-xs text-stone-300 hover:text-white"
                >
                  Close ✕
                </button>
              </div>

              {cartEntries.length === 0 ? (
                <p className="mt-12 text-center text-sm text-stone-400">
                  Your bag is empty. Add drinks from the menu to send a quick WhatsApp order!
                </p>
              ) : (
                <div className="mt-5 max-h-[60vh] space-y-3 overflow-y-auto pr-1">
                  {cartEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#181411] p-3.5"
                    >
                      <div>
                        <p className="text-sm font-bold text-white">{item.name}</p>
                        <p className="text-xs text-amber-400">
                          ₹{item.price} × {qty} = ₹{item.price * qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-amber-500 px-2.5 py-1 text-black">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="px-1 text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="text-xs font-extrabold">{qty}</span>
                        <button
                          onClick={() => addItem(item.id)}
                          className="px-1 text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartEntries.length > 0 && (
              <div className="border-t border-white/10 pt-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-stone-400">Subtotal (*GST extra)</span>
                  <span className="text-xl font-extrabold text-white">₹{subtotal}</span>
                </div>
                <a
                  href={whatsappOrderHref()}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full rounded-xl bg-amber-500 py-3.5 text-center text-sm font-extrabold text-black transition hover:bg-amber-400"
                >
                  Send Order to Brew Culture WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
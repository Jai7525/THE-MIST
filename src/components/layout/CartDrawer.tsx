"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { formatINR } from "@/lib/currency";
import { backdropVariants, drawerVariants } from "@/lib/motion";

export function CartDrawer() {
  const { items, subtotal, isCartOpen, closeCart, updateQuantity, removeItem, clearCart } =
    useCart();
  const { scrollToSection } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCart();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeCart, isCartOpen]);

  const handleDownloadShortlist = () => {
    if (items.length === 0) return;
    const lines = [
      "THE MIST — CLOTHING SHORTLIST",
      "",
      "Sample reference prices in INR; no order or payment has been placed.",
      "",
      ...items.map(
        (it) =>
          `${it.title} · ${it.color ? `Color ${it.color} · ` : ""}Size ${
            it.size ?? "M"
          } · Quantity ${it.quantity} · ${formatINR(it.price * it.quantity)}`
      ),
      "",
      `Reference Subtotal: ${formatINR(subtotal)}`,
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "the-mist-shortlist.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeCart}
            className="fixed inset-0 z-[200] bg-obsidian/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <motion.aside
            key="cart-drawer"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            variants={
              shouldReduceMotion
                ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
                : drawerVariants
            }
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 z-[210] flex w-full max-w-md flex-col border-l border-stone bg-porcelain text-obsidian"
          >
            <div className="flex items-center justify-between border-b border-stone px-6 py-5">
              <h2 className="font-serif text-2xl font-light tracking-wide">
                Shopping Bag
              </h2>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeCart}
                aria-label="Close shopping bag (Esc)"
                className="p-1.5 text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6" data-lenis-prevent>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="font-serif text-xl text-obsidian/80">
                    Your shopping bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeCart();
                      scrollToSection("popular-picks");
                    }}
                    className="mt-6 border border-obsidian px-6 py-3 font-sans text-xs uppercase tracking-[0.2em] text-obsidian transition-colors duration-[var(--dur-instant)] hover:bg-obsidian hover:text-porcelain"
                  >
                    Explore Showroom
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-stone">
                  {items.map((item) => (
                    <li
                      key={`${item.id}-${item.size ?? "default"}-${item.color ?? "default"}`}
                      className="flex items-start justify-between gap-4 py-5"
                    >
                      <div className="flex items-start gap-4">
                        {item.bgSheet && item.bgPosition ? (
                          <span
                            className="h-16 w-16 shrink-0 rounded-[2px] bg-[#F4EEF2] bg-no-repeat"
                            style={{
                              backgroundImage: `url(${item.bgSheet})`,
                              backgroundSize: "300% 300%",
                              backgroundPosition: item.bgPosition,
                            }}
                            aria-hidden="true"
                          />
                        ) : item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-20 w-16 shrink-0 bg-[#EFECE6] object-contain p-1"
                          />
                        ) : null}
                        <div>
                          <p className="font-serif text-lg text-obsidian">{item.title}</p>
                          <p className="mt-0.5 font-sans text-xs uppercase tracking-[0.15em] text-obsidian/60">
                            {item.color ? `${item.color} · ` : ""}
                            {item.size ? `Size ${item.size}` : "Standard"}
                          </p>
                          <p className="mt-1 font-sans text-sm text-obsidian">
                            {formatINR(item.price)}
                          </p>

                          <div className="mt-3 flex items-center gap-3 border border-stone px-2 py-1 w-fit">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.size, item.quantity - 1, item.color)
                              }
                              aria-label="Decrease quantity"
                              className="p-1 text-obsidian/70 hover:text-obsidian"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-sans text-xs">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.id, item.size, item.quantity + 1, item.color)
                              }
                              aria-label="Increase quantity"
                              className="p-1 text-obsidian/70 hover:text-obsidian"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.size, item.color)}
                        aria-label={`Remove ${item.title}`}
                        className="p-1 text-obsidian/50 transition-colors duration-[var(--dur-instant)] hover:text-oxblood"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-stone px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-obsidian/70">
                  Subtotal
                </span>
                <span className="font-serif text-xl">
                  {formatINR(subtotal)}
                </span>
              </div>
              <p className="mt-2 font-sans text-[11px] text-obsidian/60">
                Demo shopping bag only. No real payments are processed.
              </p>
              {items.length > 0 && (
                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadShortlist}
                    className="block w-full bg-obsidian py-3.5 text-center font-sans text-xs uppercase tracking-[0.2em] text-porcelain transition-colors duration-[var(--dur-instant)] hover:bg-oxblood"
                  >
                    Download Shortlist
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="block w-full border border-stone py-2.5 text-center font-sans text-xs uppercase tracking-[0.2em] text-obsidian/75 transition-colors duration-[var(--dur-instant)] hover:border-obsidian hover:text-obsidian"
                  >
                    Clear Bag
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

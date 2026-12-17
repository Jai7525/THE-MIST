"use client";

import React, { useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MOTION_EASE } from "@/lib/motion";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");
  const { openCart, openWishlist } = useCart();
  const { scrollToSection } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("success");
    setMessage("Subscribed to THE MIST private dispatches.");
    setEmail("");
  };

  return (
    <motion.footer
      id="footer"
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: MOTION_EASE.ui }}
      className="relative overflow-hidden border-t border-champagne/25 bg-obsidian px-4 pt-16 pb-10 text-porcelain sm:px-6 lg:px-8 lg:pt-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Tier 1: Sharp-Edged Atelier Dispatch & Brand Statement */}
        <div className="grid grid-cols-1 gap-12 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <BrandLogo size="sm" className="text-porcelain" />
            <h2 className="mt-6 font-serif text-4xl font-light leading-[1.06] tracking-tight text-porcelain sm:text-5xl">
              Step Into
              <br />
              Signature Form
            </h2>
            <p className="mt-4 font-sans text-xs tracking-[0.14em] uppercase text-champagne/85">
              Paris Studio · Curated Global &amp; India Dispatch
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-12">
            <p className="font-sans text-xs leading-relaxed text-porcelain/75">
              Receive private invitations to seasonal drops, showroom previews,
              and limited archive releases.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="mt-6">
              <div className="flex items-center border-b border-porcelain/35 pb-2.5 transition-colors focus-within:border-champagne">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Enter email for private releases"
                  className="w-full bg-transparent font-sans text-xs text-porcelain placeholder:text-porcelain/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="ml-4 shrink-0 font-sans text-xs uppercase tracking-[0.22em] text-champagne transition-opacity duration-[var(--dur-instant)] hover:opacity-75"
                >
                  Join
                </button>
              </div>
              {status !== "idle" && (
                <p
                  role="status"
                  className={`mt-2.5 font-sans text-xs ${
                    status === "error" ? "text-[#E6A4B4]" : "text-champagne"
                  }`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Tier 2: Horizontal Navigation & Utility Ledger */}
        <div className="flex flex-col justify-between gap-6 border-y border-porcelain/15 py-6 sm:flex-row sm:items-center">
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-xs uppercase tracking-[0.16em] text-porcelain/75"
          >
            <button
              type="button"
              onClick={() => scrollToSection("runway-showroom")}
              className="transition-colors hover:text-champagne"
            >
              Runway
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("popular-picks")}
              className="transition-colors hover:text-champagne"
            >
              Drop
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("collections")}
              className="transition-colors hover:text-champagne"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("showroom-wall")}
              className="transition-colors hover:text-champagne"
            >
              Showroom
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("reviews")}
              className="transition-colors hover:text-champagne"
            >
              Reviews
            </button>
            <button
              type="button"
              onClick={openWishlist}
              className="transition-colors hover:text-champagne"
            >
              Wishlist
            </button>
            <button
              type="button"
              onClick={openCart}
              className="transition-colors hover:text-champagne"
            >
              Bag
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="inline-flex w-fit items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-champagne transition-opacity duration-[var(--dur-instant)] hover:opacity-75"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Tier 3: Monumental Unobstructed Brand Sign-Off + Legal Note */}
        <div className="pt-10">
          <p
            aria-hidden="true"
            className="select-none text-center font-serif text-[14vw] font-light leading-[0.86] tracking-[0.1em] uppercase text-porcelain/[0.08] sm:text-[12vw] lg:text-[10.5rem]"
          >
            THE MIST
          </p>

          <div className="mt-8 text-center font-sans text-[11px] text-porcelain/50 sm:text-left">
            <p>© 2026 THE MIST. Digital Luxury Fashion Showroom.</p>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}

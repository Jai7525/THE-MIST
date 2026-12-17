"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { SHOWROOM_GARMENTS } from "@/lib/showroom-data";
import { formatINR } from "@/lib/currency";
import { backdropVariants, MOTION_EASE } from "@/lib/motion";

export function SearchOverlay() {
  const { isSearchOpen, openSearch, closeSearch, setFocusedGarment } = useCart();
  const { scrollToSection } = useSmoothScroll();
  const [query, setQuery] = useState("");
  const shouldReduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isSearchOpen) closeSearch();
        else openSearch();
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [closeSearch, isSearchOpen, openSearch]);

  useEffect(() => {
    if (!isSearchOpen) return;
    window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSearch();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeSearch, isSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOWROOM_GARMENTS.slice(0, 4);
    return SHOWROOM_GARMENTS.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <motion.div
            key="search-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeSearch}
            className="fixed inset-0 z-[200] bg-obsidian/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <motion.div
            key="search-panel"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Search THE MIST Showroom"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
            className="fixed inset-x-0 top-0 z-[210] border-b border-stone bg-porcelain px-6 py-8 text-obsidian"
          >
            <div className="mx-auto max-w-4xl">
              <div className="flex items-center justify-between">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-obsidian/70">
                  Search Showroom Garments
                </span>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="p-1.5 text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-5 flex items-center border-b border-obsidian pb-3">
                <Search className="mr-3 h-5 w-5 text-obsidian/60" strokeWidth={1.5} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search tees, hoodies, shirts, jackets..."
                  autoFocus
                  className="w-full bg-transparent font-serif text-2xl text-obsidian placeholder:text-obsidian/40 focus:outline-none"
                />
              </div>

              {/* Instant In-Page Search Results */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                {matches.length === 0 ? (
                  <p className="col-span-full font-sans text-xs text-obsidian/65">
                    No showroom garments match &ldquo;{query.trim()}&rdquo;.
                  </p>
                ) : (
                  matches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFocusedGarment(item);
                        closeSearch();
                        scrollToSection("focused-garment");
                      }}
                      className="flex items-center gap-3 border border-stone/70 bg-white p-2.5 text-left transition-colors duration-[var(--dur-instant)] hover:border-obsidian"
                    >
                      <img
                        src={item.primaryImage}
                        alt={item.title}
                        className="h-14 w-12 shrink-0 bg-[#F7F5F2] object-contain p-1"
                      />
                      <div>
                        <p className="font-sans text-[11px] font-medium text-obsidian">
                          {item.title}
                        </p>
                        <p className="mt-0.5 font-sans text-[11px] text-obsidian/65">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

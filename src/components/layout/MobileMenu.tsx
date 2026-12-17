"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll, type SectionId } from "@/context/SmoothScrollContext";
import { backdropVariants, drawerVariants } from "@/lib/motion";
import { BrandLogo } from "@/components/ui/BrandLogo";

const MOBILE_SECTIONS: Array<{ label: string; id: SectionId }> = [
  { label: "Runway", id: "runway-showroom" },
  { label: "Drop", id: "popular-picks" },
  { label: "Collections", id: "collections" },
  { label: "Showroom", id: "showroom-wall" },
  { label: "Focused Detail", id: "focused-garment" },
];

export function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu, openWishlist, openCart, wishlist, totalItems } =
    useCart();
  const { scrollToSection } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMobileMenu();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeMobileMenu, isMobileMenuOpen]);

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          <motion.div
            key="mobile-backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeMobileMenu}
            className="fixed inset-0 z-[200] bg-obsidian/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <motion.aside
            id="mobile-navigation-drawer"
            key="mobile-drawer"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={
              shouldReduceMotion
                ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
                : drawerVariants
            }
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-y-0 right-0 z-[210] flex w-full max-w-sm flex-col border-l border-stone bg-porcelain p-6 text-obsidian"
          >
            <div className="flex items-center justify-between border-b border-stone pb-4">
              <BrandLogo size="sm" />
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu (Esc)"
                className="p-1.5 text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-8 flex flex-col gap-4 overflow-y-auto" data-lenis-prevent>
              {MOBILE_SECTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    closeMobileMenu();
                    scrollToSection(item.id);
                  }}
                  className="text-left font-serif text-2xl font-light tracking-wide text-obsidian transition-colors duration-[var(--dur-instant)] hover:text-oxblood"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto flex gap-3 border-t border-stone pt-5">
              <button
                type="button"
                onClick={openWishlist}
                className="flex-1 border border-stone py-3 font-sans text-xs uppercase tracking-[0.18em] text-obsidian hover:border-obsidian"
              >
                Wishlist ({wishlist.length})
              </button>
              <button
                type="button"
                onClick={openCart}
                className="flex-1 bg-obsidian py-3 font-sans text-xs uppercase tracking-[0.18em] text-porcelain hover:bg-oxblood"
              >
                Bag ({totalItems})
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

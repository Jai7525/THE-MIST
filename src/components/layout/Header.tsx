"use client";

import React from "react";
import { Menu, Search, ShoppingBag, Heart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll, type SectionId } from "@/context/SmoothScrollContext";
import { BrandLogo } from "@/components/ui/BrandLogo";

const NAV_SECTIONS: Array<{ label: string; id: SectionId }> = [
  { label: "Runway", id: "runway-showroom" },
  { label: "Drop", id: "popular-picks" },
  { label: "Collections", id: "collections" },
  { label: "Showroom", id: "showroom-wall" },
];

export function Header() {
  const {
    totalItems,
    wishlist,
    isMobileMenuOpen,
    openCart,
    openWishlist,
    openSearch,
    openMobileMenu,
  } = useCart();
  const { activeSection, scrollToSection } = useSmoothScroll();

  return (
    <header className="site-header-group sticky top-0 z-40 border-b border-stone/70 bg-porcelain/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        {/* Left: Mobile Menu Trigger + Brand Monogram & Wordmark */}
        <div className="flex items-center gap-3 lg:justify-self-start">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 shrink-0 touch-manipulation items-center justify-center text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-70 lg:hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            aria-label="THE MIST — Scroll to top"
            className="text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-80 focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
          >
            <BrandLogo size="sm" />
          </button>
        </div>

        {/* Center: Desktop Single-Page Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:justify-center lg:gap-7">
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`font-sans text-[11px] uppercase tracking-[0.2em] transition-opacity duration-[var(--dur-instant)] hover:opacity-65 focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian ${
                  isActive
                    ? "text-oxblood underline underline-offset-8 decoration-1"
                    : "text-obsidian"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Utility Actions */}
        <div className="flex items-center gap-3 sm:gap-5 lg:justify-self-end">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search garments"
            className="p-1.5 text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65 focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
          >
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Wishlist (${wishlist.length} saved)`}
            className="hidden items-center gap-1 p-1.5 font-sans text-xs text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65 sm:inline-flex focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
          >
            <Heart className="h-4 w-4" strokeWidth={1.5} />
            {wishlist.length > 0 && <span>{wishlist.length}</span>}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`${totalItems} items in shopping bag`}
            className="relative flex items-center gap-1.5 p-1.5 font-sans text-xs uppercase tracking-[0.15em] text-obsidian transition-opacity duration-[var(--dur-instant)] hover:opacity-65 focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            <span>{totalItems}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

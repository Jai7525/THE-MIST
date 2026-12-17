"use client";

import React from "react";
import { useSmoothScroll } from "@/context/SmoothScrollContext";

const OFFER_ITEMS = [
  "FULL LOOK ARCHIVE — SAVE 10% ON COMPLETE RUNWAY SETS",
  "COMPLIMENTARY ATELIER DELIVERY ABOVE ₹25,000",
  "SEASONAL EDIT · FIRST DROP NOW AVAILABLE",
  "HAND-FINISHED PARIS STUDIO TAILORING",
];

/**
 * Continuous GPU-compositor Offer Marquee placed between Runway and Drop (Option B).
 * Pauses cleanly on hover and switches to a static centered bar under prefers-reduced-motion.
 */
export function OfferMarquee() {
  const { scrollToSection } = useSmoothScroll();

  const trackContent = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {OFFER_ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-8 whitespace-nowrap font-sans text-[11px] uppercase tracking-[0.22em] text-porcelain"
        >
          <span>{item}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-champagne" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="Seasonal atelier offers"
      className="group relative overflow-hidden border-y border-champagne/30 bg-obsidian py-3 text-porcelain"
    >
      <button
        type="button"
        onClick={() => scrollToSection("popular-picks")}
        className="flex w-full cursor-pointer items-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne"
      >
        <div className="offer-marquee-track flex w-max motion-reduce:hidden">
          {trackContent}
          <div aria-hidden="true" className="contents">
            {trackContent}
            {trackContent}
          </div>
        </div>

        {/* Reduced-motion accessible static offer */}
        <p className="hidden w-full px-4 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-porcelain motion-reduce:block">
          FULL LOOK ARCHIVE — SAVE 10% · COMPLIMENTARY DELIVERY ABOVE ₹25,000
        </p>
      </button>
    </div>
  );
}

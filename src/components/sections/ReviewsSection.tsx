"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { SHOWROOM_GARMENTS } from "@/lib/showroom-data";
import { formatINR } from "@/lib/currency";
import { MOTION_EASE } from "@/lib/motion";

interface ReviewEntry {
  id: string;
  number: string;
  name: string;
  role: string;
  garmentId: string;
  quote: string;
}

const CLIENT_REVIEWS: ReviewEntry[] = [
  {
    id: "rev-1",
    number: "01",
    name: "Camille Laurent",
    role: "Creative Director · Paris",
    garmentId: "sg-05",
    quote:
      "The shoulder line holds its architectural form from morning fittings through evening gallery openings.",
  },
  {
    id: "rev-2",
    number: "02",
    name: "Marcus Vance",
    role: "Verified Collector · London",
    garmentId: "sg-01",
    quote:
      "Heavyweight 320gsm jersey drapes cleanly without clinging—easily the sharpest boxy tee in my wardrobe.",
  },
  {
    id: "rev-3",
    number: "03",
    name: "Elena Rostova",
    role: "Editorial Stylist · Milan",
    garmentId: "sg-04",
    quote:
      "Crisp two-ply poplin and concealed buttons give the shirt an effortless museum-grade restraint.",
  },
];

export function ReviewsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { setFocusedGarment } = useCart();
  const { scrollToSection } = useSmoothScroll();
  const shouldReduceMotion = useReducedMotion();

  const activeReview = CLIENT_REVIEWS[activeIdx] ?? CLIENT_REVIEWS[0];
  const linkedGarment =
    SHOWROOM_GARMENTS.find((g) => g.id === activeReview.garmentId) ??
    SHOWROOM_GARMENTS[0];

  const stepReview = (dir: -1 | 1) => {
    setActiveIdx(
      (prev) => (prev + dir + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length
    );
  };

  return (
    <section
      id="reviews"
      aria-label="Client Reviews"
      className="border-b border-stone bg-porcelain py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-stone/70 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-oxblood">
              Verified Notes
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light tracking-tight text-obsidian sm:text-4xl">
              Client Impressions
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-sans text-xs tabular-nums tracking-[0.18em] text-obsidian/75">
              {activeReview.number} / 0{CLIENT_REVIEWS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepReview(-1)}
                aria-label="Previous client note"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone text-obsidian transition-colors duration-[var(--dur-instant)] hover:border-obsidian"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => stepReview(1)}
                aria-label="Next client note"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone text-obsidian transition-colors duration-[var(--dur-instant)] hover:border-obsidian"
              >
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Two-Column Editorial Pull-Quote Spotlight */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Featured Pull Quote & Linked Piece CTA */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                }
                transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
              >
                <div className="flex items-center gap-3">
                  <div
                    role="img"
                    className="flex items-center gap-0.5 text-champagne"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-obsidian/75">
                    4.9 / 5.0 · Verified Atelier Fit
                  </span>
                </div>

                <blockquote className="mt-6 font-serif text-2xl font-light leading-[1.24] tracking-tight text-obsidian sm:text-3xl lg:text-4xl">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="mt-8 flex flex-col justify-between gap-5 border-t border-stone/70 pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-obsidian">
                      {activeReview.name}
                    </p>
                    <p className="mt-1 font-sans text-xs text-obsidian/75">
                      {activeReview.role}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFocusedGarment(linkedGarment);
                      scrollToSection("focused-garment");
                    }}
                    className="inline-flex w-fit items-center gap-2 border border-obsidian px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.18em] text-obsidian transition-colors duration-[var(--dur-instant)] hover:bg-obsidian hover:text-porcelain"
                  >
                    Inspect {linkedGarment.title}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Hairline-Divided Client Selector + Garment Thumbnails */}
          <div className="divide-y divide-stone border-y border-stone lg:col-span-5">
            {CLIENT_REVIEWS.map((review, idx) => {
              const isSelected = idx === activeIdx;
              const item =
                SHOWROOM_GARMENTS.find((g) => g.id === review.garmentId) ??
                SHOWROOM_GARMENTS[0];

              return (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-center justify-between gap-4 px-2 py-4 text-left transition-colors duration-[var(--dur-instant)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian ${
                    isSelected ? "bg-white/75" : "hover:bg-white/40"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`h-8 w-[2px] shrink-0 transition-colors duration-300 ${
                        isSelected ? "bg-champagne" : "bg-transparent group-hover:bg-stone"
                      }`}
                    />
                    <span
                      className={`font-sans text-[11px] tabular-nums tracking-[0.18em] ${
                        isSelected ? "text-oxblood" : "text-obsidian/75"
                      }`}
                    >
                      {review.number}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`truncate font-serif text-lg font-normal ${
                          isSelected ? "text-obsidian" : "text-obsidian/80"
                        }`}
                      >
                        {review.name}
                      </p>
                      <p className="truncate font-sans text-[11px] text-obsidian/75">
                        {item.title} · {formatINR(item.price)}
                      </p>
                    </div>
                  </div>

                  <div className="h-14 w-12 shrink-0 overflow-hidden bg-[#EFECE6] p-1">
                    <img
                      src={item.primaryImage}
                      alt={item.title}
                      width={120}
                      height={150}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

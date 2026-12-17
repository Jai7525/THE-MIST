"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";
import { formatINR } from "@/lib/currency";
import type { ShowroomGarment } from "@/lib/showroom-data";

interface CollectionShowroomBentoProps {
  garments: ShowroomGarment[];
  onSelectGarment: (garment: ShowroomGarment) => void;
}

interface CollectionChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  note: string;
  garmentIndex: number;
  silhouetteImage: string;
  palette: Array<{ label: string; hex: string }>;
}

const CHAPTERS: CollectionChapter[] = [
  {
    id: "new-arrivals",
    number: "01",
    title: "New Arrivals",
    subtitle: "Crisp poplin tailoring & fluid trouser silhouettes",
    note: "Concealed plackets and high-twist two-ply cotton cut for razor-clean architectural drape.",
    garmentIndex: 3,
    silhouetteImage: "/images/runway/look-04.webp",
    palette: [
      { label: "Chalk", hex: "#F7F5F0" },
      { label: "Champagne", hex: "#B7A07A" },
      { label: "Obsidian", hex: "#171715" },
    ],
  },
  {
    id: "outerwear",
    number: "02",
    title: "Outerwear",
    subtitle: "Structured wool tailoring & cropped blousons",
    note: "580gsm virgin wool-blend melton with floating horsehair canvas and natural horn buttons.",
    garmentIndex: 4,
    silhouetteImage: "/images/runway/look-05.webp",
    palette: [
      { label: "Warm Taupe", hex: "#7D6E60" },
      { label: "Oxblood", hex: "#4A1725" },
      { label: "Obsidian", hex: "#171715" },
    ],
  },
  {
    id: "essentials",
    number: "03",
    title: "Essentials",
    subtitle: "Heavyweight combed jersey & brushed fleece",
    note: "290gsm–510gsm long-staple organic cotton designed for tonal daily layering.",
    garmentIndex: 1,
    silhouetteImage: "/images/runway/look-02.webp",
    palette: [
      { label: "Sandstone", hex: "#D2C5B4" },
      { label: "Porcelain", hex: "#EFECE6" },
      { label: "Soft Stone", hex: "#CFC9BF" },
    ],
  },
  {
    id: "monochrome",
    number: "04",
    title: "Monochrome",
    subtitle: "All-black technical wool sets & archive pieces",
    note: "Matte double-weave wool gabardine paired with fine-gauge merino base layers.",
    garmentIndex: 5,
    silhouetteImage: "/images/runway/look-06.webp",
    palette: [
      { label: "Noir Matte", hex: "#171715" },
      { label: "Charcoal", hex: "#3A3936" },
      { label: "Deep Slate", hex: "#50504D" },
    ],
  },
];

export function CollectionShowroomBento({
  garments,
  onSelectGarment,
}: CollectionShowroomBentoProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const chapter = CHAPTERS[activeIdx] ?? CHAPTERS[0];
  const activeGarment = garments[chapter.garmentIndex] ?? garments[0];

  return (
    <section
      id="collections"
      aria-label="Interactive Collection Chapters"
      className="border-b border-stone bg-porcelain py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Column: 4-Chapter Atelier Switcher */}
          <div className="lg:col-span-5">
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-oxblood">
              Collections · Curated Chapters
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-obsidian sm:text-4xl">
              Explore by Silhouette
            </h2>

            <div className="mt-8 divide-y divide-stone border-y border-stone">
              {CHAPTERS.map((ch, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div key={ch.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      aria-expanded={isActive}
                      className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-sans text-[11px] tabular-nums tracking-[0.2em] ${
                            isActive ? "text-oxblood" : "text-obsidian/75"
                          }`}
                        >
                          {ch.number}
                        </span>
                        <span
                          className={`font-serif text-2xl font-light transition-colors duration-[var(--dur-instant)] sm:text-3xl ${
                            isActive
                              ? "text-obsidian"
                              : "text-obsidian/75 hover:text-obsidian"
                          }`}
                        >
                          {ch.title}
                        </span>
                      </div>

                      <span
                        className={`h-px transition-all duration-300 ${
                          isActive ? "w-10 bg-champagne" : "w-4 bg-stone"
                        }`}
                      />
                    </button>

                    {isActive && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
                        className="mt-3 pl-9"
                      >
                        <p className="font-sans text-xs font-medium text-obsidian/85">
                          {ch.subtitle}
                        </p>
                        <p className="mt-1 font-sans text-xs leading-relaxed text-obsidian/75">
                          {ch.note}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            {ch.palette.map((sw) => (
                              <span
                                key={sw.label}
                                title={sw.label}
                                className="h-3.5 w-3.5 rounded-full border border-stone"
                                style={{ backgroundColor: sw.hex }}
                              />
                            ))}
                            <span className="ml-1 font-sans text-[10px] uppercase tracking-[0.16em] text-obsidian/75">
                              {ch.palette.map((p) => p.label).join(" · ")}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectGarment(activeGarment)}
                            className="inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-oxblood transition-opacity duration-[var(--dur-instant)] hover:opacity-75"
                          >
                            Inspect Look
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Warm Stone Dual-Layer Silhouette + Studio Garment Stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden border border-stone/80 bg-[#EAE4DA] p-6 sm:p-10">
              {/* Subtle radial porcelain light behind look */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_45%,#F7F4EE_0%,#EAE4DA_65%,#E1DAD0_100%)]"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -12 }
                  }
                  transition={{ duration: 0.35, ease: MOTION_EASE.editorial }}
                  className="relative z-10 grid grid-cols-1 items-center gap-6 sm:grid-cols-12"
                >
                  {/* Full-Body Silhouette (Transparent WebP on matching warm stone) */}
                  <div className="flex h-[360px] items-end justify-center sm:col-span-7 sm:h-[460px]">
                    <img
                      src={chapter.silhouetteImage}
                      alt={activeGarment.title}
                      width={540}
                      height={960}
                      loading="lazy"
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  {/* Floating Isolated Garment Detail Card */}
                  <div className="border border-stone/80 bg-porcelain/95 p-5 shadow-sm backdrop-blur-sm sm:col-span-5">
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-oxblood">
                      Chapter {chapter.number} · {chapter.title}
                    </p>
                    <div className="my-4 flex aspect-square items-center justify-center bg-[#F4F0E9] p-4">
                      <img
                        src={activeGarment.primaryImage}
                        alt={activeGarment.title}
                        width={600}
                        height={600}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <h3 className="font-serif text-xl font-normal text-obsidian">
                      {activeGarment.title}
                    </h3>
                    <p className="mt-1 font-sans text-[11px] text-obsidian/75">
                      {activeGarment.fabric}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-stone/70 pt-3">
                      <span className="font-sans text-sm font-medium text-obsidian">
                        {formatINR(activeGarment.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectGarment(activeGarment)}
                        className="bg-obsidian px-4 py-2 font-sans text-[10px] uppercase tracking-[0.18em] text-porcelain transition-colors duration-[var(--dur-instant)] hover:bg-oxblood"
                      >
                        Focus Detail
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

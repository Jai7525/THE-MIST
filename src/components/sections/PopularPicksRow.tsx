"use client";

import React, { useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { MOTION_EASE } from "@/lib/motion";
import { formatINR } from "@/lib/currency";
import type { ShowroomGarment } from "@/lib/showroom-data";

interface PopularPicksRowProps {
  garments: ShowroomGarment[];
  onSelectGarment: (garment: ShowroomGarment) => void;
}

type DropFilter = "ALL" | "JERSEY" | "OUTERWEAR" | "SHIRTING";

const FILTER_TABS: Array<{ key: DropFilter; label: string }> = [
  { key: "ALL", label: "All Pieces" },
  { key: "JERSEY", label: "Jersey & Fleece" },
  { key: "OUTERWEAR", label: "Outerwear" },
  { key: "SHIRTING", label: "Shirting & Sets" },
];

const QUICK_SIZES = ["S", "M", "L"] as const;

const SWATCH_HEX: Record<string, string> = {
  "Obsidian Black": "#171715",
  Obsidian: "#171715",
  "Noir Matte": "#232320",
  Charcoal: "#3A3936",
  "Charcoal Obsidian": "#2B2A28",
  Chalk: "#F4F0E9",
  "Chalk White": "#F7F5F0",
  Porcelain: "#EFECE6",
  "Porcelain Ivory": "#EDE8DF",
  "Warm Beige": "#D2C5B4",
  "Soft Stone": "#CFC9BF",
  "Deep Oxblood": "#4A1725",
  "Warm Taupe": "#7D6E60",
  Champagne: "#B7A07A",
  Ash: "#9A9790",
};

function matchesFilter(item: ShowroomGarment, filter: DropFilter): boolean {
  if (filter === "ALL") return true;
  if (filter === "JERSEY") {
    return (
      item.category.includes("Jersey") ||
      item.category.includes("Cotton") ||
      item.category.includes("Fleece")
    );
  }
  if (filter === "OUTERWEAR") {
    return item.category.includes("Wool") || item.title.includes("JACKET");
  }
  return item.category.includes("Poplin") || item.category.includes("Streetwear");
}

export function PopularPicksRow({
  garments,
  onSelectGarment,
}: PopularPicksRowProps) {
  const { addItem } = useCart();
  const [activeFilter, setActiveFilter] = useState<DropFilter>("ALL");
  const [selectedColorMap, setSelectedColorMap] = useState<Record<string, string>>({});

  const visibleGarments = useMemo(
    () => garments.filter((g) => matchesFilter(g, activeFilter)),
    [activeFilter, garments]
  );

  return (
    <section
      id="popular-picks"
      aria-label="Popular Picks"
      className="border-b border-stone bg-porcelain py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Animated Category Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-stone/70 pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-oxblood">
              Shop The Drop
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light tracking-tight text-obsidian sm:text-4xl">
              Popular Picks
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter drop pieces by category"
            className="flex flex-wrap gap-2 sm:gap-6"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`relative pb-1.5 font-sans text-[11px] uppercase tracking-[0.18em] transition-colors duration-[var(--dur-instant)] ${
                    isSelected ? "text-obsidian" : "text-obsidian/75 hover:text-obsidian"
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <motion.span
                      layoutId="drop-filter-underline"
                      transition={{ duration: 0.3, ease: MOTION_EASE.editorial }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-oxblood"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3-Column Archive Shelf */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGarments.map((item) => {
            const altImage = item.galleryImages[2] ?? item.primaryImage;
            const activeColor = selectedColorMap[item.id] ?? item.colors[0];

            return (
              <article
                key={item.id}
                className="group flex flex-col border border-stone/70 bg-white p-4 transition-colors duration-[var(--dur-ui)] hover:border-obsidian/45"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F2EC]">
                  <button
                    type="button"
                    onClick={() => onSelectGarment(item)}
                    aria-label={`Inspect ${item.title}`}
                    className="relative flex h-full w-full items-center justify-center p-6 focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
                  >
                    <img
                      src={item.primaryImage}
                      alt={item.title}
                      width={600}
                      height={750}
                      loading="lazy"
                      className="h-full w-full object-contain transition-all duration-500 ease-[var(--ease-editorial)] group-hover:scale-95 group-hover:opacity-0"
                    />
                    <img
                      src={altImage}
                      alt={`${item.title} studio detail`}
                      width={600}
                      height={750}
                      loading="lazy"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] scale-105 object-contain opacity-0 transition-all duration-500 ease-[var(--ease-editorial)] group-hover:scale-100 group-hover:opacity-100"
                    />
                  </button>

                  {/* Category badge */}
                  <span className="pointer-events-none absolute left-3 top-3 font-sans text-[10px] uppercase tracking-[0.18em] text-obsidian/75">
                    {item.category}
                  </span>

                  {/* Quick-size hover bar */}
                  <div className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-between border border-stone/80 bg-porcelain/95 px-3 py-2 opacity-0 backdrop-blur-sm transition-all duration-300 ease-[var(--ease-editorial)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-obsidian/75">
                      Quick Add
                    </span>
                    <div className="flex items-center gap-1.5">
                      {QUICK_SIZES.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() =>
                            addItem({
                              id: item.id,
                              title: item.title,
                              slug: item.slug,
                              price: item.price,
                              size: sz,
                              color: activeColor,
                              image: item.primaryImage,
                            })
                          }
                          aria-label={`Add ${item.title} size ${sz} to bag`}
                          className="flex h-6 min-w-[26px] items-center justify-center border border-stone px-1.5 font-sans text-[10px] text-obsidian transition-colors duration-[var(--dur-instant)] hover:border-obsidian hover:bg-obsidian hover:text-porcelain"
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-3 pt-1">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onSelectGarment(item)}
                      className="text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
                    >
                      <h3 className="font-sans text-xs font-medium tracking-[0.08em] text-obsidian">
                        {item.title}
                      </h3>
                    </button>
                    <p className="mt-1 font-sans text-xs text-obsidian/75">
                      {formatINR(item.price)}
                    </p>

                    {/* Live Color Swatches (24x24px accessible hit target) */}
                    <div className="mt-2 flex items-center gap-1">
                      {item.colors.map((clr) => {
                        const isPicked = activeColor === clr;
                        const hex = SWATCH_HEX[clr] ?? "#7D6E60";
                        return (
                          <button
                            key={clr}
                            type="button"
                            onClick={() =>
                              setSelectedColorMap((prev) => ({
                                ...prev,
                                [item.id]: clr,
                              }))
                            }
                            aria-label={`Select color ${clr} for ${item.title}`}
                            title={clr}
                            className="inline-flex h-6 w-6 items-center justify-center focus-visible:outline focus-visible:outline-1 focus-visible:outline-obsidian"
                          >
                            <span
                              aria-hidden="true"
                              className={`h-3.5 w-3.5 rounded-full border transition-transform ${
                                isPicked
                                  ? "scale-110 border-obsidian ring-1 ring-obsidian ring-offset-1"
                                  : "border-stone hover:scale-105"
                              }`}
                              style={{ backgroundColor: hex }}
                            />
                          </button>
                        );
                      })}
                      <span className="ml-1 truncate font-sans text-[10px] text-obsidian/75">
                        {activeColor}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: item.id,
                        title: item.title,
                        slug: item.slug,
                        price: item.price,
                        size: "M",
                        color: activeColor,
                        image: item.primaryImage,
                      })
                    }
                    aria-label={`Add ${item.title} to bag`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center border border-stone text-obsidian transition-colors duration-[var(--dur-instant)] hover:border-obsidian hover:bg-obsidian hover:text-porcelain"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

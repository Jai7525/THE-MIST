"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Minus, Plus, Star } from "lucide-react";
import { MOTION_EASE } from "@/lib/motion";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/currency";
import type { ShowroomGarment } from "@/lib/showroom-data";

interface ProductFeatureSectionProps {
  garment: ShowroomGarment;
}

export function ProductFeatureSection({ garment }: ProductFeatureSectionProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(garment.colors[0]);
  const [selectedSize, setSelectedSize] = useState(garment.sizes[2] ?? garment.sizes[0]);
  const [qty, setQty] = useState(1);
  const { addItem, toggleWishlist, isInWishlist } = useCart();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedColor(garment.colors[0]);
    setSelectedSize(garment.sizes[2] ?? garment.sizes[0]);
    setQty(1);
  }, [garment]);

  const activeImage =
    garment.galleryImages[activeImageIdx] ?? garment.primaryImage;
  const saved = isInWishlist(garment.id);

  return (
    <section
      id="focused-garment"
      aria-label="Focused Garment Detail"
      className="border-b border-stone bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Clean Showroom Stage + 4 Thumbnail Cards */}
          <div className="lg:col-span-6">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-md bg-[#F4F0E9] p-6">
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${garment.id}-${activeImageIdx}`}
                  src={activeImage}
                  alt={`${garment.title} view ${activeImageIdx + 1}`}
                  width={600}
                  height={750}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : { duration: 0.3, ease: MOTION_EASE.ui }
                  }
                  className="h-full w-full object-contain"
                />
              </AnimatePresence>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-3">
              {garment.galleryImages.slice(0, 4).map((imgSrc, idx) => (
                <button
                  key={`${garment.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View ${garment.title} angle ${idx + 1}`}
                  className={`flex aspect-square items-center justify-center overflow-hidden rounded-sm border bg-[#F4F0E9] p-2 transition-colors duration-[var(--dur-instant)] ${
                    activeImageIdx === idx
                      ? "border-obsidian"
                      : "border-stone/60 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${garment.title} thumbnail ${idx + 1}`}
                    width={200}
                    height={200}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Focused Product Specifications */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-oxblood">
              {garment.category}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light tracking-tight text-obsidian sm:text-5xl">
              {garment.title}
            </h2>

            <div className="mt-4 flex items-center gap-4">
              <p className="font-serif text-2xl text-obsidian">
                {formatINR(garment.price)}
              </p>
              <span className="inline-flex items-center gap-1 font-sans text-xs text-obsidian/75">
                <Star className="h-3.5 w-3.5 fill-champagne text-champagne" />
                {garment.rating.toFixed(1)}
              </span>
            </div>

            <p className="mt-5 font-sans text-sm leading-relaxed text-obsidian/80">
              {garment.description}
            </p>
            <p className="mt-2 font-sans text-xs text-obsidian/60">
              {garment.fabric}
            </p>

            {/* Color Selector */}
            <div className="mt-7">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-obsidian/70">
                Color: <span className="text-obsidian">{selectedColor}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {garment.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`border px-4 py-2 font-sans text-xs tracking-[0.12em] transition-colors duration-[var(--dur-instant)] ${
                      selectedColor === color
                        ? "border-obsidian bg-obsidian text-porcelain"
                        : "border-stone text-obsidian hover:border-obsidian"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-obsidian/70">
                Size: <span className="text-obsidian">{selectedSize}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {garment.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[3rem] border px-3 py-2 font-sans text-xs uppercase tracking-[0.15em] transition-colors duration-[var(--dur-instant)] ${
                      selectedSize === size
                        ? "border-oxblood bg-oxblood text-porcelain"
                        : "border-stone text-obsidian hover:border-obsidian"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity, Add to Bag & Wishlist */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex h-12 items-center border border-stone px-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 text-obsidian/75 hover:text-obsidian"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[2rem] text-center font-sans text-xs">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2 text-obsidian/75 hover:text-obsidian"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addItem(
                    {
                      id: garment.id,
                      title: garment.title,
                      slug: garment.slug,
                      price: garment.price,
                      size: selectedSize,
                      color: selectedColor,
                      image: garment.primaryImage,
                    },
                    qty
                  )
                }
                className="flex-1 bg-obsidian px-6 py-4 font-sans text-xs uppercase tracking-[0.2em] text-porcelain transition-colors duration-[var(--dur-instant)] hover:bg-oxblood"
              >
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() =>
                  toggleWishlist({
                    id: garment.id,
                    title: garment.title,
                    slug: garment.slug,
                    price: garment.price,
                    category: garment.category,
                    image: garment.primaryImage,
                  })
                }
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                className="flex h-12 w-12 items-center justify-center border border-stone text-obsidian transition-colors duration-[var(--dur-instant)] hover:border-obsidian"
              >
                <Heart
                  className={`h-4 w-4 ${saved ? "fill-oxblood text-oxblood" : ""}`}
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

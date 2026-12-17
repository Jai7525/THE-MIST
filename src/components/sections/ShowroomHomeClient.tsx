"use client";

import React, { useCallback, useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { IntroReveal } from "@/components/layout/IntroReveal";
import { HeroSection } from "@/components/sections/HeroSection";
import { RunwayCarousel } from "@/components/sections/RunwayCarousel";
import { OfferMarquee } from "@/components/sections/OfferMarquee";
import { PopularPicksRow } from "@/components/sections/PopularPicksRow";
import { CurvedShowroomWall } from "@/components/sections/CurvedShowroomWall";
import { CollectionShowroomBento } from "@/components/sections/CollectionShowroomBento";
import { ProductFeatureSection } from "@/components/sections/ProductFeatureSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { SHOWROOM_GARMENTS, type ShowroomGarment } from "@/lib/showroom-data";
import type { SanityHeroSection, SanityRunwayLook } from "@/sanity/lib/queries";

interface ShowroomHomeClientProps {
  heroSection: SanityHeroSection | null;
  runwayLooks: SanityRunwayLook[];
}

export function ShowroomHomeClient({
  heroSection,
  runwayLooks,
}: ShowroomHomeClientProps) {
  const { focusedGarment, setFocusedGarment } = useCart();
  const { scrollToSection } = useSmoothScroll();

  const handleSelectGarment = useCallback(
    (garment: ShowroomGarment) => {
      setFocusedGarment(garment);
      scrollToSection("focused-garment");
    },
    [scrollToSection, setFocusedGarment]
  );

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <IntroReveal />

      {/* 01: HOME — Cinematic Showroom Hero */}
      <HeroSection data={heroSection} />

      {/* 02: RUNWAY — Interactive 3D Circular Garment Showcase */}
      <div id="runway-showroom">
        <RunwayCarousel looks={runwayLooks} />
      </div>

      {/* 03: DROP — Filterable Garment Shelf & Swatches */}
      <PopularPicksRow
        garments={SHOWROOM_GARMENTS}
        onSelectGarment={handleSelectGarment}
      />

      {/* Seasonal Offer Scrolling Ticker */}
      <OfferMarquee />

      {/* 04: COLLECTIONS — Interactive Atelier Chapter Explorer */}
      <CollectionShowroomBento
        garments={SHOWROOM_GARMENTS}
        onSelectGarment={handleSelectGarment}
      />

      {/* 05: SHOWROOM — Obsidian Editorial Campaign Gallery */}
      <CurvedShowroomWall
        garments={SHOWROOM_GARMENTS}
        onSelectGarment={handleSelectGarment}
      />

      {/* Focused Garment Inspector (Linked from Drop, Collections & Showroom) */}
      <ProductFeatureSection garment={focusedGarment} />

      {/* 06: REVIEWS — Client Testimonials */}
      <ReviewsSection />
    </>
  );
}

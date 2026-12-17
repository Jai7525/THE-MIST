"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, GSAP_EASE_NAMES, isReducedMotionPreferred, registerGsapPlugins } from "@/lib/gsap";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import type { ShowroomGarment } from "@/lib/showroom-data";

interface CurvedShowroomWallProps {
  garments: ShowroomGarment[];
  onSelectGarment: (garment: ShowroomGarment) => void;
}

interface CampaignSlide {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  image: string;
  aspectClass: string;
  garmentIndex: number;
}

const CAMPAIGN_SLIDES: CampaignSlide[] = [
  {
    id: "camp-01",
    chapter: "01 · Atelier Campaign",
    title: "Porcelain & Shadow",
    caption: "Tailored silhouettes shot in natural Paris daylight.",
    image: "/images/campaign/hero-main.jpg",
    aspectClass: "aspect-[3/4]",
    garmentIndex: 4,
  },
  {
    id: "camp-02",
    chapter: "02 · Pattern Study",
    title: "Drape & Structure",
    caption: "Hand-basted shoulders balanced with fluid leg movement.",
    image: "/images/campaign/brand-story-01.jpg",
    aspectClass: "aspect-[4/4]",
    garmentIndex: 0,
  },
  {
    id: "camp-03",
    chapter: "03 · Editorial Study",
    title: "Quiet Restraint",
    caption: "Concealed plackets in crisp high-twist poplin.",
    image: "/images/campaign/editorial-01.jpg",
    aspectClass: "aspect-[3/4]",
    garmentIndex: 3,
  },
  {
    id: "camp-04",
    chapter: "04 · Color Architecture",
    title: "Deep Oxblood Tone",
    caption: "Rich matte wool contrasted against ivory stone.",
    image: "/images/campaign/editorial-02.jpg",
    aspectClass: "aspect-[4/5]",
    garmentIndex: 2,
  },
  {
    id: "camp-05",
    chapter: "05 · Material Craft",
    title: "Sandstone Jersey",
    caption: "Long-staple combed organic cotton knitted for density.",
    image: "/images/campaign/editorial-03.jpg",
    aspectClass: "aspect-[3/4]",
    garmentIndex: 1,
  },
  {
    id: "camp-06",
    chapter: "06 · Archive Form",
    title: "Monochrome Dialogue",
    caption: "Sharp outerwear paired with wide tailored wool trousers.",
    image: "/images/campaign/editorial-04.jpg",
    aspectClass: "aspect-[4/5]",
    garmentIndex: 5,
  },
];

export function CurvedShowroomWall({
  garments,
  onSelectGarment,
}: CurvedShowroomWallProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollToSection } = useSmoothScroll();
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);

  // Entrance reveal for editorial campaign frames
  useEffect(() => {
    registerGsapPlugins();
    const el = sectionRef.current;
    if (!el) return;

    const reduced = isReducedMotionPreferred();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-campaign-frame]", { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        "[data-campaign-frame]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: GSAP_EASE_NAMES.editorial,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollRail = (direction: "prev" | "next") => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(320, Math.round(rail.clientWidth * 0.65));
    rail.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: isReducedMotionPreferred() ? "auto" : "smooth",
    });
  };

  return (
    <section
      id="showroom-wall"
      ref={sectionRef}
      aria-label="Atelier Editorial Showroom"
      className="overflow-hidden border-b border-stone/25 bg-obsidian py-20 text-porcelain lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-porcelain/15 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-champagne">
              The Showroom · Editorial Film &amp; Stills
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light tracking-tight text-porcelain sm:text-5xl">
              THE MIST in Situation
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollRail("prev")}
              aria-label="Previous campaign frame"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-porcelain/25 text-porcelain transition-colors duration-[var(--dur-instant)] hover:border-champagne hover:text-champagne"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollRail("next")}
              aria-label="Next campaign frame"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-porcelain/25 text-porcelain transition-colors duration-[var(--dur-instant)] hover:border-champagne hover:text-champagne"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Staggered Horizontal Editorial Campaign Gallery */}
        <div
          ref={railRef}
          className="mt-12 flex snap-x snap-mandatory items-end gap-6 overflow-x-auto pb-6 scrollbar-thin"
        >
          {CAMPAIGN_SLIDES.map((slide, idx) => {
            const pairedGarment = garments[slide.garmentIndex] ?? garments[0];
            const isSelected = activeSlideIdx === idx;

            return (
              <article
                key={slide.id}
                data-campaign-frame
                onMouseEnter={() => setActiveSlideIdx(idx)}
                className="group w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[31%]"
              >
                <button
                  type="button"
                  onClick={() => onSelectGarment(pairedGarment)}
                  aria-label={`Inspect ${pairedGarment.title} from ${slide.title}`}
                  className={`relative block w-full overflow-hidden border transition-colors duration-300 ${
                    isSelected
                      ? "border-champagne/75"
                      : "border-porcelain/15 hover:border-champagne/60"
                  } ${slide.aspectClass} bg-[#22221F] text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne`}
                >
                  <img
                    src={slide.image}
                    alt={`${slide.title} — ${slide.caption}`}
                    width={800}
                    height={1000}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-champagne">
                      {slide.chapter}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-light text-porcelain">
                      {slide.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs text-porcelain/70">
                      {slide.caption}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.18em] text-porcelain underline underline-offset-4 transition-colors group-hover:text-champagne">
                      Focus {pairedGarment.title}
                      <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Bottom Client Trust Badge & Next-Section Link */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-porcelain/15 pt-8 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-obsidian bg-oxblood text-[10px] font-medium text-porcelain">
                AL
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-obsidian bg-porcelain text-[10px] font-medium text-obsidian">
                CM
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-obsidian bg-champagne text-[10px] font-medium text-obsidian">
                SR
              </span>
            </div>
            <div>
              <p className="font-sans text-xs font-medium text-porcelain">
                100+ Reviews
              </p>
              <p className="font-sans text-[11px] text-porcelain/60">
                Curated and verified clients
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("reviews")}
            className="font-sans text-xs uppercase tracking-[0.22em] text-champagne underline underline-offset-4 transition-opacity duration-[var(--dur-instant)] hover:opacity-75"
          >
            Read Client Reviews
          </button>
        </div>
      </div>
    </section>
  );
}

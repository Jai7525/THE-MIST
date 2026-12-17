"use client";

import React, { useEffect, useRef } from "react";
import { gsap, GSAP_EASE_NAMES, isReducedMotionPreferred, registerGsapPlugins } from "@/lib/gsap";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import type { SanityHeroSection } from "@/sanity/lib/queries";

interface HeroSectionProps {
  data: SanityHeroSection | null;
}

export function HeroSection({ data }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    registerGsapPlugins();
    const root = rootRef.current;
    if (!root) return;

    const reduced = isReducedMotionPreferred();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-hero-fade]", { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        "[data-hero-media]",
        { scale: 1.02, opacity: 0.8 },
        {
          scale: 1.0,
          opacity: 1,
          duration: 0.95,
          ease: GSAP_EASE_NAMES.mask,
        }
      );

      gsap.fromTo(
        "[data-hero-line]",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.12,
          ease: GSAP_EASE_NAMES.editorial,
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const eyebrow = data?.eyebrow ?? "Seasonal Edit · Paris Studio";
  const headline = data?.headline ?? "The New Silhouette";
  const subheadline =
    data?.subheadline ??
    "Three signature studies in structured wool tailoring, heavyweight jersey, and refined drape.";
  const ctaLabel = data?.ctaLabel ?? "Explore Collection";
  const videoSrc = data?.videoUrl ?? "/videos/hero-fashion-film.webm";

  return (
    <section
      id="hero"
      ref={rootRef}
      aria-label="Showroom Hero"
      className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden border-b border-stone bg-[#F4F0E9]"
    >
      {/* Subtle architectural stage radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_50%,#FFFFFF_0%,#F4F0E9_55%,#EAE4DA_100%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-0">
        {/* Left Editorial Showroom Intro */}
        <div className="lg:col-span-6">
          <p
            data-hero-line
            data-hero-fade
            className="font-sans text-xs uppercase tracking-[0.26em] text-oxblood"
          >
            {eyebrow}
          </p>
          <h1
            data-hero-line
            data-hero-fade
            className="mt-4 font-serif text-5xl font-light leading-[1.02] tracking-tight text-obsidian sm:text-6xl lg:text-7xl"
          >
            {headline}
          </h1>
          <p
            data-hero-line
            data-hero-fade
            className="mt-5 max-w-md font-sans text-sm leading-relaxed text-obsidian/75"
          >
            {subheadline}
          </p>

          <div data-hero-line data-hero-fade className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("runway-showroom")}
              className="whitespace-nowrap bg-obsidian px-4 py-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-porcelain transition-colors duration-[var(--dur-instant)] hover:bg-oxblood sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              {ctaLabel}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("popular-picks")}
              className="whitespace-nowrap border border-obsidian px-4 py-3 font-sans text-[10.5px] uppercase tracking-[0.12em] text-obsidian transition-colors duration-[var(--dur-instant)] hover:bg-obsidian hover:text-porcelain sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
            >
              Shop Drop
            </button>
          </div>
        </div>

        {/* Right Transparent Three-Model Fashion Film */}
        <div
          data-hero-media
          data-hero-fade
          className="relative flex items-end justify-center lg:col-span-6 will-change-transform"
        >
          <div className="relative flex aspect-[568/676] max-h-[82vh] w-full max-w-[440px] items-end justify-center lg:max-w-[500px]">
            {/* Soft contact shadow beneath the three models */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[3%] left-1/2 h-9 w-[72%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(23_23_21/0.18),rgb(23_23_21/0.07)_55%,rgb(23_23_21/0))] blur-[3px]"
            />
            <video
              ref={videoRef}
              width={568}
              height={676}
              poster="/videos/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              aria-label="THE MIST — Campaign Fashion Film"
              className="relative z-10 h-full w-full bg-transparent object-contain"
            >
              <source src={videoSrc} type="video/webm" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
}

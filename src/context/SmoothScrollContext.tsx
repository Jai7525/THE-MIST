"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, isReducedMotionPreferred, registerGsapPlugins } from "@/lib/gsap";
import { useCart } from "@/context/CartContext";

export const SECTION_IDS = [
  "hero",
  "runway-showroom",
  "popular-picks",
  "collections",
  "showroom-wall",
  "focused-garment",
  "reviews",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

interface SmoothScrollContextValue {
  activeSection: SectionId;
  scrollToSection: (id: string) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isCartOpen, isWishlistOpen, isSearchOpen, isMobileMenuOpen } = useCart();
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const lenisRef = useRef<Lenis | null>(null);

  // Start from the very top on every page refresh / bfcache restore
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);

    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        window.scrollTo(0, 0);
        lenisRef.current?.scrollTo(0, { immediate: true });
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  // Initialize Lenis synced with GSAP ticker & ScrollTrigger
  useEffect(() => {
    registerGsapPlugins();
    const reduced = isReducedMotionPreferred();
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis background scroll whenever a drawer or overlay is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isCartOpen || isWishlistOpen || isSearchOpen || isMobileMenuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isCartOpen, isWishlistOpen, isSearchOpen, isMobileMenuOpen]);

  // Scroll-spy for active header navigation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const cleanId = id.replace(/^#/, "");
    const reduced = isReducedMotionPreferred();
    const lenis = lenisRef.current;

    if (cleanId === "hero" || cleanId === "top") {
      if (lenis && !reduced) {
        lenis.start();
        const dist = Math.abs(window.scrollY);
        const dur = Math.max(0.75, Math.min(1.35, dist / 1600));
        lenis.scrollTo(0, { duration: dur, lock: false });
      } else {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }
      return;
    }

    const el = document.getElementById(cleanId);
    if (!el) return;

    const targetY = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 64);
    if (lenis && !reduced) {
      // Ensure Lenis is active even if called synchronously as a drawer/mobile menu closes
      lenis.start();
      const dist = Math.abs(targetY - window.scrollY);
      const dur = Math.max(0.8, Math.min(1.35, dist / 1500));
      lenis.scrollTo(el, { offset: -64, duration: dur, lock: false });
    } else {
      window.scrollTo({ top: targetY, behavior: reduced ? "auto" : "smooth" });
    }
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ activeSection, scrollToSection }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useSmoothScroll must be used within SmoothScrollProvider");
  }
  return ctx;
}

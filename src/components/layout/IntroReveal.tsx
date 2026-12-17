"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";
import { BrandLogo } from "@/components/ui/BrandLogo";

const INTRO_SESSION_KEY = "the_mist_intro_seen_v1";

/**
 * Full-screen porcelain brand reveal ("THE MIST", ~2.85s total).
 * Plays once per browser session (skipped on subsequent refreshes),
 * honors prefers-reduced-motion, avoids hydration mismatches, and hides
 * smoothly via a staggered two-stage porcelain dissolve driven by onAnimationComplete.
 */
export function IntroReveal() {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<"idle" | "reveal" | "exit" | "done">("idle");

  const startExit = useCallback(() => {
    setPhase((prev) => (prev === "reveal" ? "exit" : prev));
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhase("done");
      return;
    }

    try {
      if (window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1") {
        setPhase("done");
        return;
      }
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore restricted storage environments
    }

    window.scrollTo(0, 0);
    setPhase("reveal");

    // Hold fully revealed monogram + wordmark + champagne line briefly, then trigger smooth exit
    const exitTimer = window.setTimeout(() => startExit(), 2050);

    return () => {
      window.clearTimeout(exitTimer);
    };
  }, [shouldReduceMotion, startExit]);

  useEffect(() => {
    if (phase !== "reveal") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") startExit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, startExit]);

  const isExiting = phase === "exit";

  return (
    <AnimatePresence>
      {(phase === "reveal" || isExiting) && (
        <motion.div
          key="the-mist-intro"
          role="dialog"
          aria-modal="false"
          aria-label="Brand introduction"
          initial={{ opacity: 1 }}
          animate={{ opacity: isExiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={
            isExiting
              ? { duration: 0.72, delay: 0.14, ease: MOTION_EASE.editorial }
              : { duration: 0.2 }
          }
          onAnimationComplete={() => {
            if (isExiting) {
              setPhase("done");
            }
          }}
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4F0E9] px-6 text-[#171715] ${
            isExiting ? "pointer-events-none" : ""
          }`}
        >
          <motion.div
            animate={isExiting ? { opacity: 0, y: -6 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: MOTION_EASE.editorial }}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={
                isExiting
                  ? { opacity: 0, scale: 0.97 }
                  : { opacity: 1, scale: 1 }
              }
              transition={
                isExiting
                  ? { duration: 0.38, ease: MOTION_EASE.editorial }
                  : { duration: 0.9, delay: 0.04, ease: MOTION_EASE.editorial }
              }
              className="mb-5 text-[#171715]"
            >
              <BrandLogo size="lg" showWordmark={false} />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, letterSpacing: "0.38em" }}
              animate={
                isExiting
                  ? { opacity: 0, letterSpacing: "0.24em" }
                  : { opacity: 1, letterSpacing: "0.22em" }
              }
              transition={
                isExiting
                  ? { duration: 0.4, ease: MOTION_EASE.editorial }
                  : { duration: 1.05, delay: 0.08, ease: MOTION_EASE.editorial }
              }
              className="font-serif text-4xl font-light uppercase text-[#171715] sm:text-6xl lg:text-7xl"
            >
              THE MIST
            </motion.p>

            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={
                isExiting
                  ? { scaleX: 0, opacity: 0 }
                  : { scaleX: 1, opacity: 1 }
              }
              transition={
                isExiting
                  ? { duration: 0.35, ease: MOTION_EASE.editorial }
                  : { duration: 0.95, delay: 0.68, ease: MOTION_EASE.editorial }
              }
              className="mt-5 h-px w-36 origin-center bg-[#B7A07A] sm:w-48"
            />
          </motion.div>

          {/* Accessible keyboard / screen-reader skip control (hidden visually unless focused via Tab) */}
          <button
            type="button"
            onClick={startExit}
            className="sr-only focus:not-sr-only focus:absolute focus:bottom-8 focus:right-8 focus:border focus:border-[#171715] focus:bg-[#F4F0E9] focus:px-4 focus:py-2 focus:font-sans focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-[#171715]"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";

let isRegistered = false;

export const GSAP_EASE_NAMES = {
  editorial: "elanEditorial",
  mask: "elanMask",
  ui: "elanUi",
  linear: "none",
} as const;

export function registerGsapPlugins() {
  if (typeof window === "undefined" || isRegistered) return;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create(GSAP_EASE_NAMES.editorial, "0.22, 1, 0.36, 1");
  CustomEase.create(GSAP_EASE_NAMES.mask, "0.77, 0, 0.175, 1");
  CustomEase.create(GSAP_EASE_NAMES.ui, "0.25, 0.1, 0.25, 1");
  isRegistered = true;
}

export function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };

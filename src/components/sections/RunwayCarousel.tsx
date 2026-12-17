"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { urlFor } from "@/sanity/lib/image";
import { useCart } from "@/context/CartContext";
import { useSmoothScroll } from "@/context/SmoothScrollContext";
import { SHOWROOM_GARMENTS } from "@/lib/showroom-data";
import { formatINR } from "@/lib/currency";
import type { SanityRunwayLook } from "@/sanity/lib/queries";
import "@/styles/runway.css";

interface RunwayCarouselProps {
  looks: SanityRunwayLook[];
}

interface ClothingDetailItem {
  id: string;
  name: string;
  role: string;
  summary: string;
  price: number;
  slug: string;
  sizes: string[];
  colors: string[];
  pinTop: string;
  pinLeft: string;
  bgSheet: string;
  panelBgPos: string;
  squareBgPos: string;
}

const FALLBACK_LOOK_IMAGES = [
  "/images/runway/look-01.webp",
  "/images/runway/look-02.webp",
  "/images/runway/look-03.webp",
  "/images/runway/look-04.webp",
  "/images/runway/look-05.webp",
  "/images/runway/look-06.webp",
];

const STANDARD_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const SHEET_A = "/images/runway/sheet-a.jpg";
const SHEET_B = "/images/runway/sheet-b.jpg";

/**
 * Sample editorial clothing specifications (editable placeholder product data
 * until connected to live Sanity product entries).
 */
const CLOTHING_LOOK_DETAILS: ClothingDetailItem[][] = [
  [
    { id: "cl-1-1", name: "NOCTURNE OVERSIZED TEE", role: "Upper · 320gsm Cotton", summary: "Dropped-shoulder boxy cut. Colours: Obsidian, Chalk.", price: 17500, slug: "valmont-tailored-coat", sizes: STANDARD_SIZES, colors: ["Obsidian Black", "Charcoal", "Chalk"], pinTop: "24%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "4.545% 0%", squareBgPos: "0% 0%" },
    { id: "cl-1-2", name: "Charcoal Layering Tee", role: "Layer · Double-Knit", summary: "Matte compact-knit finish. Colours: Charcoal, Stone.", price: 13000, slug: "valmont-tailored-coat", sizes: STANDARD_SIZES, colors: ["Charcoal", "Warm Stone"], pinTop: "46%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "50.000% 0%", squareBgPos: "50% 0%" },
    { id: "cl-1-3", name: "Pleated Atelier Trouser", role: "Trouser · Wool Twill", summary: "Relaxed straight leg break. Colours: Obsidian, Slate.", price: 37800, slug: "solvay-silk-trouser", sizes: STANDARD_SIZES, colors: ["Obsidian Black", "Deep Slate"], pinTop: "76%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "95.455% 0%", squareBgPos: "100% 0%" },
  ],
  [
    { id: "cl-2-1", name: "ESSENTIAL BEIGE TEE", role: "Upper · 290gsm Jersey", summary: "Minimalist oversized tee. Colours: Beige, Porcelain.", price: 16500, slug: "celeste-cashmere-knit", sizes: STANDARD_SIZES, colors: ["Warm Beige", "Porcelain", "Stone"], pinTop: "24%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "4.545% 50%", squareBgPos: "0% 50%" },
    { id: "cl-2-2", name: "Sand Relaxed Overshirt", role: "Layer · Organic Cotton", summary: "Binded neckline and tonal buttons. Colours: Sand, Stone.", price: 25200, slug: "celeste-cashmere-knit", sizes: STANDARD_SIZES, colors: ["Sand", "Soft Stone"], pinTop: "46%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "50.000% 50%", squareBgPos: "50% 50%" },
    { id: "cl-2-3", name: "Relaxed Stone Trouser", role: "Trouser · Gabardine", summary: "Wide-leg tailored drape. Colours: Stone, Sand.", price: 35100, slug: "pleated-stone-column-pant", sizes: STANDARD_SIZES, colors: ["Soft Stone", "Sand"], pinTop: "76%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "95.455% 50%", squareBgPos: "100% 50%" },
  ],
  [
    { id: "cl-3-1", name: "AFTER HOURS HOODIE", role: "Upper · 510gsm Fleece", summary: "Structured double hood, no drawcord. Colours: Obsidian, Oxblood.", price: 30500, slug: "draped-asymmetric-vest", sizes: STANDARD_SIZES, colors: ["Charcoal Obsidian", "Oxblood", "Ash"], pinTop: "24%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "4.545% 100%", squareBgPos: "0% 100%" },
    { id: "cl-3-2", name: "Structured Half-Zip Knit", role: "Mid Layer · French Terry", summary: "Heavyweight rib trim at cuffs. Colours: Obsidian, Charcoal.", price: 26100, slug: "draped-asymmetric-vest", sizes: STANDARD_SIZES, colors: ["Obsidian", "Charcoal"], pinTop: "46%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "50.000% 100%", squareBgPos: "50% 100%" },
    { id: "cl-3-3", name: "Structured Charcoal Trouser", role: "Trouser · Brushed Wool", summary: "Clean front crease. Colours: Charcoal, Obsidian.", price: 36900, slug: "solvay-silk-trouser", sizes: STANDARD_SIZES, colors: ["Charcoal", "Obsidian"], pinTop: "76%", pinLeft: "50%", bgSheet: SHEET_A, panelBgPos: "95.455% 100%", squareBgPos: "100% 100%" },
  ],
  [
    { id: "cl-4-1", name: "PURE FORM SHIRT", role: "Upper · Egyptian Poplin", summary: "Concealed placket architectural shirt. Colours: Chalk, Ivory.", price: 26500, slug: "champagne-poplin-shirt", sizes: STANDARD_SIZES, colors: ["Chalk White", "Porcelain", "Champagne"], pinTop: "24%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "4.545% 0%", squareBgPos: "0% 0%" },
    { id: "cl-4-2", name: "Pleated Bib Poplin Shirt", role: "Detail · 120s Two-Ply", summary: "Natural shell buttons under placket. Colours: Ivory, Chalk.", price: 29200, slug: "champagne-poplin-shirt", sizes: STANDARD_SIZES, colors: ["Ivory", "Chalk White"], pinTop: "46%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "50.000% 0%", squareBgPos: "50% 0%" },
    { id: "cl-4-3", name: "Wide Tailored Black Trouser", role: "Trouser · Barathea Wool", summary: "High-waisted fluid drape. Colours: Obsidian Black.", price: 39600, slug: "solvay-silk-trouser", sizes: STANDARD_SIZES, colors: ["Obsidian Black"], pinTop: "76%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "95.455% 0%", squareBgPos: "100% 0%" },
  ],
  [
    { id: "cl-5-1", name: "STRUCTURE JACKET", role: "Outerwear · Brushed Wool", summary: "Cropped boxy blouson, horn buttons. Colours: Taupe, Oxblood.", price: 61000, slug: "oxblood-structured-blazer", sizes: STANDARD_SIZES, colors: ["Warm Taupe", "Deep Oxblood", "Obsidian"], pinTop: "24%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "4.545% 50%", squareBgPos: "0% 50%" },
    { id: "cl-5-2", name: "Matte Crewneck Tee", role: "Top · 240gsm Compact Knit", summary: "Smooth compact-knit layering tee. Colours: Jet Black, Espresso.", price: 14000, slug: "oxblood-structured-blazer", sizes: STANDARD_SIZES, colors: ["Jet Black", "Espresso"], pinTop: "46%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "50.000% 50%", squareBgPos: "50% 50%" },
    { id: "cl-5-3", name: "Straight Tailored Trouser", role: "Trouser · Worsted Wool", summary: "Clean straight-leg cut, welt pockets. Colours: Black, Obsidian.", price: 38700, slug: "solvay-silk-trouser", sizes: STANDARD_SIZES, colors: ["Jet Black", "Obsidian"], pinTop: "76%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "95.455% 50%", squareBgPos: "100% 50%" },
  ],
  [
    { id: "cl-6-1", name: "MONOCHROME SET", role: "Outerwear · Technical Wool", summary: "Minimalist tonal overshirt layer. Colours: Obsidian, Noir.", price: 48500, slug: "signature-double-breasted-atelier-coat", sizes: STANDARD_SIZES, colors: ["Obsidian Black", "Noir Matte"], pinTop: "24%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "4.545% 100%", squareBgPos: "0% 100%" },
    { id: "cl-6-2", name: "Merino Base Knit", role: "Mid Layer · Fine Merino", summary: "Breathable fine-gauge crew knit. Colours: Black, Slate.", price: 25200, slug: "ivory-ribbed-merino-cardigan", sizes: STANDARD_SIZES, colors: ["Obsidian Black", "Slate"], pinTop: "46%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "50.000% 100%", squareBgPos: "50% 100%" },
    { id: "cl-6-3", name: "Wide Pleated Noir Pant", role: "Trouser · Matte Gabardine", summary: "Architectural wide silhouette. Colours: Obsidian Black.", price: 40500, slug: "monolith-wool-skirt", sizes: STANDARD_SIZES, colors: ["Obsidian Black"], pinTop: "76%", pinLeft: "50%", bgSheet: SHEET_B, panelBgPos: "95.455% 100%", squareBgPos: "100% 100%" },
  ],
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function wrapMod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export function RunwayCarousel({ looks }: RunwayCarouselProps) {
  const { addItem, setFocusedGarment } = useCart();
  const { scrollToSection } = useSmoothScroll();

  const baseLooks = useMemo(() => looks.slice(0, 6), [looks]);
  const n = baseLooks.length;
  const bodyCount = n > 0 ? n * Math.ceil(8 / n) : 0;

  const ringItems = useMemo(() => {
    if (n === 0) return [];
    const arr: Array<{ look: SanityRunwayLook; baseIndex: number; bodyIndex: number; isClone: boolean }> = [];
    for (let a = 0; a < bodyCount; a++) {
      const baseIndex = a % n;
      arr.push({
        look: baseLooks[baseIndex],
        baseIndex,
        bodyIndex: a,
        isClone: a >= n,
      });
    }
    return arr;
  }, [baseLooks, bodyCount, n]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [hotPin, setHotPin] = useState<number | null>(null);
  const [openPickerKey, setOpenPickerKey] = useState<string | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [selectedQtys, setSelectedQtys] = useState<Record<string, number>>({});
  const [touchedCards, setTouchedCards] = useState<Record<string, boolean>>({});
  const [addedCards, setAddedCards] = useState<Record<string, boolean>>({});
  const [bundleMsg, setBundleMsg] = useState<string>("");
  const [liveText, setLiveText] = useState<string>("");

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bodyRefs = useRef<Array<HTMLDivElement | null>>([]);
  const hitRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const heroRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const lbRef = useRef<HTMLDivElement>(null);
  const lbStageRef = useRef<HTMLDivElement>(null);
  const lbCloseRef = useRef<HTMLButtonElement>(null);
  const tickRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const engineRef = useRef({
    index: 0,
    frontSlot: 0,
    target: 0,
    cur: -0.65,
    vel: 0,
    still: false,
    W: 1024,
    H: 600,
    bodyW: 260,
    fs: 1.08,
    unit: 300,
    isPhone: false,
    visible: true,
    dragging: false,
    playing: false,
    engaged: false,
    panelHover: false,
    zoomed: false,
    reduced: false,
    revealed: false,
    suppressClickUntil: 0,
    classic: Array.from({ length: 12 }, (_, a) => ({
      x: a + 1.15,
      g: a + 1.15,
      v: 0,
      goal: a,
      from: a + 1.15,
      trip: false,
    })),
    cx: 0,
    cy: 0,
    ctx: 0,
    cty: 0,
    cursorActive: false,
    cursorRaf: 0,
  });

  // Feet detection via 48px-wide offscreen canvas
  useEffect(() => {
    if (n === 0) return;
    let cancelled = false;
    baseLooks.forEach((look, idx) => {
      const builder = urlFor(look.image);
      const src = builder ? builder.width(640).url() : FALLBACK_LOOK_IMAGES[idx % FALLBACK_LOOK_IMAGES.length];
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (cancelled) return;
        try {
          const w = 48;
          const h = Math.max(1, Math.round((img.naturalHeight / Math.max(1, img.naturalWidth)) * w));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h).data;
          let lastRow = h - 1;
          for (let y = h - 1; y >= 0; y--) {
            let hit = false;
            for (let x = 0; x < w; x++) {
              if (data[(y * w + x) * 4 + 3] > 40) {
                hit = true;
                break;
              }
            }
            if (hit) {
              lastRow = y;
              break;
            }
          }
          const foot = clamp((h - 1 - lastRow) / h, 0, 0.4);
          const hero = heroRefs.current[idx];
          if (hero) hero.style.setProperty("--rw-foot", foot.toFixed(4));
          bodyRefs.current.forEach((b, bIdx) => {
            if (b && bIdx % n === idx) {
              b.style.setProperty("--rw-foot", foot.toFixed(4));
            }
          });
        } catch {
          // Keeps offset 0 if canvas is tainted
        }
      };
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
  }, [baseLooks, n]);

  // Main ATELIER NOCTUA physics, measure, intersection, autoplay & cursor loop
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || n === 0) return;

    const st = engineRef.current;
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqCursor = window.matchMedia("(hover: hover) and (pointer: fine)");
    st.reduced = mqReduced.matches;
    if (st.reduced) {
      st.cur = 0;
      st.classic.forEach((c, a) => {
        c.x = a;
        c.g = a;
        c.goal = a;
      });
    }

    if (mqCursor.matches) {
      root.classList.add("rw--cursor");
    } else if (cursorRef.current) {
      cursorRef.current.style.display = "none";
    }

    let latchVh = window.innerHeight;
    let latchW = window.innerWidth;
    let rafId = 0;
    let lastTs = 0;
    let autoTimer: ReturnType<typeof setTimeout> | null = null;
    let sweepTimer: ReturnType<typeof setTimeout> | null = null;
    let wheelLockUntil = 0;
    let wheelAcc = 0;

    const setStill = (val: boolean) => {
      if (st.still === val) return;
      st.still = val;
      if (val) root.classList.add("rw--still");
      else root.classList.remove("rw--still");
    };

    const put = (
      el: HTMLElement,
      x: number,
      bottom: number,
      scale: number,
      opacity: number,
      blur: number,
      z: number
    ) => {
      const w = st.bodyW;
      let op = opacity;
      if (x + (w * scale) / 2 < -4 || x - (w * scale) / 2 > st.W + 4) {
        op = 0;
      }
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
      el.style.opacity = op.toFixed(3);
      el.style.visibility = op < 0.01 ? "hidden" : "visible";
      el.style.pointerEvents = op < 0.5 ? "none" : "auto";
      el.style.zIndex = String(z);

      // Coarse slot-tier blur quantization so Gaussian blur does not re-allocate every frame during rotation
      const bQuant =
        op < 0.02 || blur <= 0.4
          ? 0
          : blur <= 2.2
          ? 1.8
          : blur <= 3.6
          ? 3.2
          : 4.5;
      const prevBlur = el.dataset.rwBlur ? parseFloat(el.dataset.rwBlur) : 0;
      if (bQuant !== prevBlur) {
        el.dataset.rwBlur = String(bQuant);
        el.style.filter = bQuant === 0 ? "" : `blur(${bQuant}px)`;
      }
    };

    const renderAll = () => {
      const W = st.W;
      const H = st.H;
      if (W <= 0 || H <= 0) return;

      if (!st.isPhone) {
        const cx = 0.5 * W;
        const R = 0.62 * W;
        const P = 1.65 * W;
        const floor = H - 34;
        const horizon = 0.36 * H;
        const step = (Math.PI * 2) / bodyCount;

        for (let a = 0; a < bodyCount; a++) {
          const el = bodyRefs.current[a];
          if (!el) continue;

          let phi = ((a - st.cur) * step) % (Math.PI * 2);
          if (phi > Math.PI) phi -= Math.PI * 2;
          if (phi <= -Math.PI) phi += Math.PI * 2;

          const z = R * (1 - Math.cos(phi));
          const persp = P / (P + z);
          const sl = Math.abs(phi) / step;
          const scale = persp * (1 + (st.fs - 1) * clamp(1 - sl, 0, 1));
          const x = cx + R * Math.sin(phi) * persp;
          const feet = horizon + (floor - horizon) * persp;
          const bottom = H - feet;
          const blur = st.reduced
            ? 0
            : sl <= 1
            ? 1.8 * sl
            : Math.min(1.8 + (sl - 1) * 1.35, 4.5);
          let op = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
          if (st.still && sl < 0.02) op = 0;
          const zIdx = Math.round(scale * 1000);

          put(el, x, bottom, scale, op, blur, zIdx);
        }
      } else {
        const ax = 0.3;
        const ay = 22;
        const sx = 0.32;
        const sy = 22;
        const sr = 0.76;
        const ex = 0.55;
        const d = 4;

        for (let a = 0; a < bodyCount; a++) {
          const el = bodyRefs.current[a];
          const cs = st.classic[a];
          if (!el || !cs) continue;

          let k = cs.x;
          let e = -1;

          if (cs.trip && Math.abs(cs.goal - cs.from) > 0.001) {
            const u = clamp(
              Math.abs(cs.x - cs.from) / Math.abs(cs.goal - cs.from),
              0,
              1
            );
            if (cs.goal > cs.from) {
              if (u < 0.5) e = 2 * u * 1.4;
              else k = cs.goal + 2 * (1 - u);
            } else {
              if (u < 0.5) k = cs.from + 2 * u;
              else e = 2 * (1 - u) * 1.4;
            }
          } else if (k < 0) {
            e = Math.min(-k, 1.4);
          }

          if (e >= 0) {
            const x = W * (ax - ex * e);
            const bottom = ay - 22 * e;
            const scale = 1 + 0.14 * e;
            const op = Math.max(0, 1 - 1.05 * e);
            const blur = st.reduced ? 0 : 4 * Math.min(e, 1);
            put(el, x, bottom, scale, op, blur, 1100);
          } else {
            const x = W * (ax + sx * k);
            const bottom = ay + sy * k;
            const scale = Math.pow(sr, k);
            let op =
              k <= d - 1
                ? 1 - 0.13 * k
                : Math.max(0, 0.61 * (4 - k));
            if (st.still && Math.abs(k) < 0.02) op = 0;
            const blur = st.reduced ? 0 : Math.min(0.9 * k, 3.2);
            const zIdx = 1000 - Math.round(10 * k);
            put(el, x, bottom, scale, op, blur, zIdx);
          }
        }
      }
    };

    const kick = () => {
      if (rafId || !st.visible || document.hidden) return;
      lastTs = 0;
      rafId = window.requestAnimationFrame(stepLoop);
    };

    const stepLoop = (ts: number) => {
      rafId = 0;
      if (!st.visible || document.hidden) return;

      const dt = lastTs ? Math.min(0.034, (ts - lastTs) / 1000) : 1 / 60;
      lastTs = ts;

      const K = 130;
      const C = 2 * Math.sqrt(K);
      let settled = true;

      if (!st.isPhone) {
        if (st.reduced) {
          st.cur = st.target;
          st.vel = 0;
        } else {
          const h = dt / 3;
          for (let s = 0; s < 3; s++) {
            const acc = -K * (st.cur - st.target) - C * st.vel;
            st.vel += acc * h;
            st.cur += st.vel * h;
          }
          if (
            Math.abs(st.cur - st.target) <= 0.002 &&
            Math.abs(st.vel) <= 0.002
          ) {
            st.cur = st.target;
            st.vel = 0;
          } else {
            settled = false;
          }
        }
      } else {
        for (let a = 0; a < bodyCount; a++) {
          const cs = st.classic[a];
          const goal = wrapMod(a - st.target, bodyCount);
          if (Math.abs(goal - cs.goal) > bodyCount / 2) {
            cs.trip = true;
            cs.from = cs.x;
          }
          cs.goal = goal;

          if (st.reduced) {
            cs.x = goal;
            cs.g = goal;
            cs.v = 0;
            cs.trip = false;
          } else {
            const tau = st.dragging
              ? 0.016
              : cs.trip
              ? 0.1
              : 0.03 + 0.04 * Math.min(goal, 4);
            cs.g += (goal - cs.g) * (1 - Math.exp(-dt / tau));
            const h = dt / 3;
            for (let s = 0; s < 3; s++) {
              const acc = -K * (cs.x - cs.g) - C * cs.v;
              cs.v += acc * h;
              cs.x += cs.v * h;
            }
            if (Math.abs(cs.x - goal) < 0.02) cs.trip = false;
            if (
              Math.abs(cs.x - goal) <= 0.0006 &&
              Math.abs(cs.v) <= 0.0006
            ) {
              cs.x = goal;
              cs.g = goal;
              cs.v = 0;
              cs.trip = false;
            } else {
              settled = false;
            }
          }
        }
      }

      if (settled && !st.dragging) setStill(true);
      else setStill(false);

      renderAll();

      if (!settled || st.dragging) {
        rafId = window.requestAnimationFrame(stepLoop);
      }
    };

    const measure = () => {
      const iw = window.innerWidth;
      const ih = window.innerHeight;
      if (iw !== latchW || Math.abs(ih - latchVh) >= 160) {
        latchW = iw;
        latchVh = ih;
      }
      st.isPhone = iw <= 749;

      let headerH = 0;
      document
        .querySelectorAll(".site-header-group, #site-header, #announcement-bar")
        .forEach((el) => {
          if (!el.contains(root)) {
            headerH += (el as HTMLElement).offsetHeight || 0;
          }
        });

      const frameH = st.isPhone
        ? Math.round((latchVh * 109) / 100)
        : Math.max(380, ih - headerH);
      root.style.setProperty("--rw-frame-h", `${frameH}px`);

      const rect = stage.getBoundingClientRect();
      st.W = rect.width;
      st.H = rect.height;
      st.fs = st.isPhone ? 1 : 1.08;
      stage.style.setProperty("--rw-fs", String(st.fs));

      const modelH = st.isPhone
        ? Math.max(200, Math.round(st.H - 24 - 18))
        : Math.max(200, Math.round((st.H - 34 - 18) / 1.08));
      stage.style.setProperty("--rw-model-h", `${modelH}px`);
      st.bodyW = bodyRefs.current[0]?.offsetWidth || Math.round(modelH * 0.5625);

      const hx = st.isPhone ? 0.3 * st.W : 0.5 * st.W;
      const hy = st.isPhone ? 22 : 34;
      stage.style.setProperty("--rw-hx", `${hx}px`);
      stage.style.setProperty("--rw-hy", `${hy}px`);
      root.style.setProperty(
        "--rw-ax",
        `${((hx / Math.max(1, st.W)) * 100).toFixed(2)}%`
      );

      st.unit = st.isPhone
        ? Math.max(90, st.W * 0.32 * 1.6)
        : Math.max(120, 0.3 * st.W);

      renderAll();
    };

    const restartBarAndTimer = () => {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      tickRefs.current.forEach((t) => t?.classList.remove("is-run"));
      if (!st.playing) return;
      const curTick = tickRefs.current[st.index];
      if (curTick) {
        requestAnimationFrame(() => curTick.classList.add("is-run"));
      }
      autoTimer = setTimeout(() => {
        if (
          st.playing &&
          st.visible &&
          !st.dragging &&
          !document.hidden &&
          !st.panelHover &&
          !st.zoomed &&
          !st.engaged
        ) {
          moveTo(Math.round(st.target) + 1);
        } else {
          restartBarAndTimer();
        }
      }, 5000);
    };

    const setPlay = (val: boolean) => {
      st.playing = val;
      setIsPlaying(val);
      if (val) root.classList.add("is-playing");
      else root.classList.remove("is-playing");
      restartBarAndTimer();
    };

    const setIndexState = (idx: number, silent = false) => {
      const nextIdx = wrapMod(idx, n);
      const frontSlot = wrapMod(Math.round(st.target), bodyCount);
      st.index = nextIdx;
      st.frontSlot = frontSlot;
      root.style.setProperty(
        "--rw-progress",
        ((nextIdx + 1) / n).toFixed(3)
      );

      for (let a = 0; a < bodyCount; a++) {
        const b = bodyRefs.current[a];
        if (!b) continue;
        let rank = wrapMod(a - frontSlot, bodyCount);
        if (rank > bodyCount / 2) rank -= bodyCount;
        const hit = hitRefs.current[a];
        const maxRank = st.isPhone ? 3 : 2;
        if (rank !== 0 && Math.abs(rank) <= maxRank) {
          b.removeAttribute("aria-hidden");
          if (hit) hit.tabIndex = 0;
        } else {
          b.setAttribute("aria-hidden", "true");
          if (hit) hit.tabIndex = -1;
        }
      }

      const look = baseLooks[nextIdx];
      React.startTransition(() => {
        setActiveIndex(nextIdx);
        setHotPin(null);
        setOpenPickerKey(null);
        setBundleMsg("");
        if (!silent) {
          setLiveText(`Look ${nextIdx + 1}: ${look.title}`);
        }
      });

      if (!silent && !st.reduced) {
        stage.classList.remove("is-sweep");
        if (sweepTimer) clearTimeout(sweepTimer);
        requestAnimationFrame(() => {
          stage.classList.add("is-sweep");
        });
        sweepTimer = setTimeout(() => stage.classList.remove("is-sweep"), 1550);
      }

      restartBarAndTimer();
      kick();
    };

    const moveTo = (T: number) => {
      const wasStill = st.still;
      st.target = T;
      setStill(false);
      if (wasStill) renderAll();
      setIndexState(T);
      kick();
    };

    const goShortest = (i: number) => {
      let d = wrapMod(i - st.index, n);
      if (d > n / 2) d -= n;
      moveTo(Math.round(st.target) + d);
    };

    (root as unknown as { __rwActions?: { next: () => void; prev: () => void; go: (i: number) => void; togglePlay: () => void; engage: () => void; moveByRank: (k: number) => void } }).__rwActions = {
      next: () => moveTo(Math.round(st.target) + 1),
      prev: () => moveTo(Math.round(st.target) - 1),
      go: goShortest,
      togglePlay: () => {
        if (!st.playing) st.engaged = false;
        setPlay(!st.playing);
      },
      engage: () => {
        st.engaged = true;
        setPlay(false);
      },
      moveByRank: (k: number) => {
        moveTo(Math.round(st.target) + k);
      },
    };

    let pDown = false;
    let pId = -1;
    let startX = 0;
    let startY = 0;
    let startTarget = 0;
    let samples: Array<{ x: number; t: number }> = [];

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      pDown = true;
      st.dragging = false;
      pId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startTarget = st.target;
      samples = [{ x: e.clientX, t: performance.now() }];
    };

    const onPointerMove = (e: PointerEvent) => {
      if (mqCursor.matches && e.pointerType === "mouse" && cursorRef.current) {
        const rect = stage.getBoundingClientRect();
        st.ctx = e.clientX - rect.left;
        st.cty = e.clientY - rect.top;
        if (!st.cursorActive) {
          st.cursorActive = true;
          st.cx = st.ctx;
          st.cy = st.cty;
          cursorRef.current.classList.add("is-on");
        }
        const target = e.target as HTMLElement;
        if (!st.dragging) {
          cursorRef.current.classList.toggle("is-view", Boolean(target.closest(".rw__zoom")));
          cursorRef.current.classList.toggle(
            "is-link",
            Boolean(target.closest(".rw__pin, .rw__hit"))
          );
        }
        if (!st.cursorRaf) {
          const tickCursor = () => {
            st.cursorRaf = 0;
            if (!cursorRef.current) return;
            const factor = st.reduced ? 1 : 0.18;
            st.cx += (st.ctx - st.cx) * factor;
            st.cy += (st.cty - st.cy) * factor;
            cursorRef.current.style.transform = `translate3d(${st.cx.toFixed(1)}px, ${st.cy.toFixed(1)}px, 0)`;
            if (
              Math.abs(st.ctx - st.cx) > 0.2 ||
              Math.abs(st.cty - st.cy) > 0.2
            ) {
              st.cursorRaf = window.requestAnimationFrame(tickCursor);
            }
          };
          st.cursorRaf = window.requestAnimationFrame(tickCursor);
        }
      }

      if (!pDown || e.pointerId !== pId) return;
      if (e.pointerType === "mouse" && (e.buttons & 1) === 0) {
        onPointerUp(e);
        return;
      }

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!st.dragging) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          pDown = false;
          return;
        }
        if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
          st.dragging = true;
          root.classList.add("is-dragging");
          setStill(false);
          try {
            stage.setPointerCapture(e.pointerId);
          } catch {}
        } else {
          return;
        }
      }

      const now = performance.now();
      samples.push({ x: e.clientX, t: now });
      if (samples.length > 6) samples.shift();
      st.target = startTarget - dx / st.unit;
      kick();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pDown || e.pointerId !== pId) return;
      pDown = false;
      if (!st.dragging) return;
      st.dragging = false;
      root.classList.remove("is-dragging");
      st.suppressClickUntil = performance.now() + 60;
      try {
        if (stage.hasPointerCapture(e.pointerId)) {
          stage.releasePointerCapture(e.pointerId);
        }
      } catch {}

      const first = samples[0];
      const last = samples[samples.length - 1];
      const dtMs = Math.max(1, last.t - first.t);
      const vx = (last.x - first.x) / dtMs;
      const dx = e.clientX - startX;
      const from = Math.round(startTarget);

      if (st.isPhone) {
        if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
          moveTo(from - (dx > 0 ? 1 : -1));
        } else {
          moveTo(from);
        }
      } else {
        let nextT = Math.round(st.target - (vx * 160) / st.unit);
        if (nextT === from && Math.abs(vx) > 0.3) {
          nextT = from - (vx > 0 ? 1 : -1);
        }
        nextT = clamp(nextT, from - 2, from + 2);
        moveTo(nextT);
      }
    };

    const onPointerLeaveStage = () => {
      if (cursorRef.current) {
        st.cursorActive = false;
        cursorRef.current.classList.remove("is-on", "is-view", "is-link");
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      if (now < wheelLockUntil) return;
      wheelAcc += e.deltaX;
      if (Math.abs(wheelAcc) > 45) {
        if (wheelAcc > 0) moveTo(Math.round(st.target) + 1);
        else moveTo(Math.round(st.target) - 1);
        wheelAcc = 0;
        wheelLockUntil = now + 520;
      }
    };

    const onCaptureClick = (e: MouseEvent) => {
      if (performance.now() < st.suppressClickUntil) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("pointerleave", onPointerLeaveStage);
    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("click", onCaptureClick, true);

    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 120);
    };
    window.addEventListener("resize", onResize);

    const ro = new ResizeObserver(() => measure());
    ro.observe(stage);

    const ioVis = new IntersectionObserver(
      (entries) => {
        st.visible = entries[0]?.isIntersecting ?? true;
        if (st.visible) kick();
      },
      { threshold: 0 }
    );
    ioVis.observe(root);

    const ioRev = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !st.revealed) {
          st.revealed = true;
          ioRev.disconnect();
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              root.classList.add("is-revealed");
              st.target = 0;
              kick();
            });
          });
        }
      },
      { threshold: 0, rootMargin: "0px 0px -22% 0px" }
    );
    ioRev.observe(root);

    const onVisChange = () => {
      if (!document.hidden) kick();
    };
    document.addEventListener("visibilitychange", onVisChange);

    measure();
    setIndexState(0, true);
    if (!st.reduced) {
      setPlay(true);
    }
    kick();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (st.cursorRaf) window.cancelAnimationFrame(st.cursorRaf);
      if (autoTimer) clearTimeout(autoTimer);
      if (sweepTimer) clearTimeout(sweepTimer);
      if (resizeTimer) clearTimeout(resizeTimer);
      ro.disconnect();
      ioVis.disconnect();
      ioRev.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("pointerleave", onPointerLeaveStage);
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("click", onCaptureClick, true);
    };
  }, [baseLooks, bodyCount, n]);

  // FLIP Lightbox Open / Close ("View details")
  const openLightbox = () => {
    const root = rootRef.current;
    const lbStage = lbStageRef.current;
    const hero = heroRefs.current[activeIndex];
    if (!root || !lbStage || !hero) return;

    const actions = (root as unknown as { __rwActions?: { engage: () => void } }).__rwActions;
    actions?.engage();

    const aRect = hero.querySelector(".rw__figure")?.getBoundingClientRect();
    lbStage.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "rw__lb-model";

    const stageRect = lbStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(stageRect.height || 520, (stageRect.width || 400) / 0.5625));
    wrapper.style.setProperty("--rw-model-h", `${Math.round(h)}px`);

    const shadow = hero.querySelector(".rw__shadow")?.cloneNode(true);
    const fig = hero.querySelector(".rw__figure")?.cloneNode(true) as HTMLElement | undefined;
    if (shadow) wrapper.appendChild(shadow);
    if (fig) {
      fig.querySelector(".rw__zoom")?.remove();
      fig.querySelectorAll<HTMLButtonElement>(".rw__pin").forEach((pin) => {
        pin.tabIndex = 0;
        pin.addEventListener("click", (ev) => {
          ev.stopPropagation();
          const pinNum = Number(pin.dataset.rwPin || "1");
          setHotPin(pinNum);
        });
      });
      fig.querySelectorAll("img").forEach((img) => {
        img.loading = "eager";
        img.classList.add("is-decoded");
      });
      wrapper.appendChild(fig);
    }

    lbStage.appendChild(wrapper);
    engineRef.current.zoomed = true;
    setIsZoomed(true);
    root.classList.add("rw--zoom");

    if (!engineRef.current.reduced && aRect && fig) {
      const bRect = fig.getBoundingClientRect();
      if (bRect.height > 0) {
        wrapper.style.transition = "none";
        wrapper.style.transformOrigin = "0 100%";
        wrapper.style.transform = `translate3d(${aRect.left - bRect.left}px, ${aRect.bottom - bRect.bottom}px, 0) scale(${aRect.height / bRect.height})`;
        void wrapper.offsetWidth;
        wrapper.style.transition = "";
        wrapper.style.transform = "";
      }
    }

    lbCloseRef.current?.focus();
  };

  const closeLightbox = () => {
    const root = rootRef.current;
    const lbStage = lbStageRef.current;
    if (!root || !lbStage) return;
    engineRef.current.zoomed = false;
    setIsZoomed(false);
    root.classList.remove("rw--zoom");
    setTimeout(() => {
      if (!engineRef.current.zoomed) {
        lbStage.innerHTML = "";
      }
    }, 950);
  };

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openPickerKey) setOpenPickerKey(null);
        else if (isZoomed) closeLightbox();
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [isZoomed, openPickerKey]);

  const currentLook = baseLooks[activeIndex] ?? baseLooks[0];
  const currentDetails = CLOTHING_LOOK_DETAILS[activeIndex] ?? CLOTHING_LOOK_DETAILS[0];
  const activePhotoSrc =
    urlFor(currentLook.image)?.width(900).url() ??
    FALLBACK_LOOK_IMAGES[activeIndex % FALLBACK_LOOK_IMAGES.length];
  const allAdded = currentDetails.every((p) => addedCards[p.id]);

  const handleConfirmPiece = (piece: ClothingDetailItem) => {
    const chosenSize = selectedSizes[piece.id] ?? piece.sizes[2]; // default M
    const chosenColor = selectedColors[piece.id] ?? piece.colors[0];
    const chosenQty = selectedQtys[piece.id] ?? 1;
    addItem(
      {
        id: piece.id,
        title: piece.name,
        slug: piece.slug,
        price: piece.price,
        size: chosenSize,
        color: chosenColor,
        image: activePhotoSrc,
        bgSheet: piece.bgSheet,
        bgPosition: piece.squareBgPos,
      },
      chosenQty
    );
    setTouchedCards((prev) => ({ ...prev, [piece.id]: true }));
    setAddedCards((prev) => ({ ...prev, [piece.id]: true }));
    setOpenPickerKey(null);
    setBundleMsg("");
  };

  const handleAddFullLook = () => {
    if (allAdded) return;
    setBundleMsg("");
    const pending = currentDetails.filter((p) => !addedCards[p.id]);
    const ready = pending.filter((p) => touchedCards[p.id] || p.sizes.length === 1);
    const needSize = pending.filter((p) => !touchedCards[p.id] && p.sizes.length > 1);

    ready.forEach((piece) => {
      addItem(
        {
          id: piece.id,
          title: piece.name,
          slug: piece.slug,
          price: piece.price,
          size: selectedSizes[piece.id] ?? piece.sizes[2],
          color: selectedColors[piece.id] ?? piece.colors[0],
          image: activePhotoSrc,
          bgSheet: piece.bgSheet,
          bgPosition: piece.squareBgPos,
        },
        selectedQtys[piece.id] ?? 1
      );
      setAddedCards((prev) => ({ ...prev, [piece.id]: true }));
    });

    if (needSize.length > 0) {
      setOpenPickerKey(needSize[0].id);
      setBundleMsg(`Pick a size for: ${needSize.map((p) => p.name).join(", ")}`);
    }
  };

  const bundleTotal = currentDetails.reduce((sum, p) => sum + p.price, 0);
  const bundleDiscounted = Math.round(bundleTotal * 0.9);

  if (n === 0) return null;

  return (
    <section
      ref={rootRef}
      id="Runway-the-mist"
      className="rw rw--add-icon rw--popup rw--list has-dividers has-border"
      data-feel="balanced"
      data-blur="true"
      data-style="ring"
      data-mstyle="classic"
      data-autoplay="true"
      data-speed="5000"
      aria-label="THE RUNWAY"
    >
      <div className="rw__sticky">
        <div className="rw__grid">
          {/* LEFT STAGE COLUMN */}
          <div className="rw__left">
            <div className="rw__head">
              <div className="rw__intro">
                <h2 className="rw__title">Find Your Fit.</h2>
                <p className="rw__sub">
                  Six signature silhouettes, crafted for daily form. Tap a
                  hotspot to inspect each garment.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection("collections")}
                className="font-sans text-xs uppercase tracking-[0.2em] text-obsidian underline underline-offset-4 hover:text-oxblood"
              >
                Explore Collections
              </button>
              <span className="rw__sr" aria-live="polite" aria-atomic="true">
                {liveText}
              </span>
            </div>

            <div
              ref={stageRef}
              className="rw__stage"
              data-rw-stage
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="THE RUNWAY — use arrow keys or swipe to change look"
              onKeyDown={(e) => {
                const actions = (rootRef.current as unknown as { __rwActions?: { next: () => void; prev: () => void } })?.__rwActions;
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  actions?.next();
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  actions?.prev();
                }
              }}
            >
              {/* 12 Ring Bodies (6 Originals + 6 Clones) */}
              <div className="rw__actors" data-rw-actors>
                {ringItems.map((entry) => {
                  const builder = urlFor(entry.look.image);
                  const src = builder
                    ? builder.width(640).url()
                    : FALLBACK_LOOK_IMAGES[entry.baseIndex % FALLBACK_LOOK_IMAGES.length];

                  return (
                    <div
                      key={`${entry.look._id}-body-${entry.bodyIndex}`}
                      ref={(el) => {
                        bodyRefs.current[entry.bodyIndex] = el;
                      }}
                      className="rw__model"
                      data-rw-model
                      data-index={entry.baseIndex}
                      data-rw-clone={entry.isClone ? "true" : "false"}
                      aria-hidden="true"
                    >
                      <span className="rw__shadow" />
                      <div className="rw__figure" style={{ "--rw-ar": "0.5625" } as React.CSSProperties}>
                        <div className="rw__art">
                          <img
                            src={src}
                            alt={entry.isClone ? "" : entry.look.title}
                            width={540}
                            height={960}
                            loading="eager"
                            decoding="sync"
                            draggable={false}
                            crossOrigin="anonymous"
                            className="is-decoded"
                            onLoad={(ev) => ev.currentTarget.classList.add("is-decoded")}
                          />
                          <button
                            ref={(el) => {
                              hitRefs.current[entry.bodyIndex] = el;
                            }}
                            type="button"
                            className="rw__hit"
                            data-rw-go={entry.baseIndex}
                            aria-label={`Look ${entry.baseIndex + 1}: ${entry.look.title}`}
                            tabIndex={-1}
                            onClick={() => {
                              const front = wrapMod(Math.round(engineRef.current.target), bodyCount);
                              let rank = wrapMod(entry.bodyIndex - front, bodyCount);
                              if (rank > bodyCount / 2) rank -= bodyCount;
                              if (rank === 0) {
                                openLightbox();
                              } else {
                                const actions = (rootRef.current as unknown as { __rwActions?: { moveByRank: (k: number) => void } })?.__rwActions;
                                actions?.moveByRank(rank);
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 6 Active Front Heroes */}
              <div className="rw__heroes" data-rw-heroes>
                {baseLooks.map((look, idx) => {
                  const builder = urlFor(look.image);
                  const src = builder
                    ? builder.width(1080).url()
                    : FALLBACK_LOOK_IMAGES[idx % FALLBACK_LOOK_IMAGES.length];
                  const details = CLOTHING_LOOK_DETAILS[idx] ?? CLOTHING_LOOK_DETAILS[0];

                  return (
                    <div
                      key={`${look._id}-hero`}
                      ref={(el) => {
                        heroRefs.current[idx] = el;
                      }}
                      className={`rw__hero ${idx === activeIndex ? "is-on" : ""}`}
                      data-rw-hero
                      data-index={idx}
                      data-name={look.title}
                      aria-hidden={idx !== activeIndex}
                    >
                      <span className="rw__shadow" />
                      <div className="rw__figure" style={{ "--rw-ar": "0.5625" } as React.CSSProperties}>
                        <div className="rw__art">
                          <img
                            src={src}
                            alt={look.title}
                            width={540}
                            height={960}
                            loading="eager"
                            decoding="async"
                            draggable={false}
                            crossOrigin="anonymous"
                            className="is-decoded"
                          />
                          <button
                            type="button"
                            className="rw__zoom"
                            data-rw-zoom
                            aria-label={`View details: ${look.title}`}
                            tabIndex={idx === activeIndex ? 0 : -1}
                            onClick={openLightbox}
                          />
                          <div className="rw__pins">
                            {details.map((p, pIdx) => (
                              <button
                                key={p.id}
                                type="button"
                                className={`rw__pin ${hotPin === pIdx + 1 ? "is-hot" : ""}`}
                                data-rw-pin={pIdx + 1}
                                data-tip={p.name}
                                style={{ left: p.pinLeft, top: p.pinTop, "--pi": pIdx + 1 } as React.CSSProperties}
                                aria-label={`${pIdx + 1}: ${p.name}`}
                                tabIndex={-1}
                              >
                                <span className="rw__pin-dot">{pIdx + 1}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <span className="rw__sweep" aria-hidden="true" />

              {/* Custom Drag / View Cursor */}
              <span ref={cursorRef} className="rw__cursor" data-rw-cursor aria-hidden="true">
                <span className="rw__cursor-in">
                  <span className="rw__cursor-label rw__cursor-drag">Drag</span>
                  <span className="rw__cursor-label rw__cursor-view">View</span>
                </span>
              </span>

              {/* Mobile Walk Progress Line */}
              <span className="rw__walk" aria-hidden="true">
                <span className="rw__walk-line" />
              </span>
            </div>

            {/* Desktop Controls & Ticks */}
            <div className="rw__controls">
              <button
                type="button"
                className="rw__icon"
                data-rw-prev
                aria-label="Previous look"
                onClick={() => {
                  const actions = (rootRef.current as unknown as { __rwActions?: { prev: () => void } })?.__rwActions;
                  actions?.prev();
                }}
              >
                <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M25 7H1M7 1L1 7l6 6" />
                </svg>
              </button>

              <div className="rw__ticks">
                {baseLooks.map((look, idx) => (
                  <button
                    key={look._id}
                    ref={(el) => {
                      tickRefs.current[idx] = el;
                    }}
                    type="button"
                    className={`rw__tick ${idx < activeIndex ? "is-past" : ""}`}
                    data-rw-tick={idx}
                    aria-current={idx === activeIndex ? "true" : "false"}
                    aria-label={`0${idx + 1} ${look.title}`}
                    onClick={() => {
                      const actions = (rootRef.current as unknown as { __rwActions?: { go: (i: number) => void } })?.__rwActions;
                      actions?.go(idx);
                    }}
                  >
                    <span className="rw__tick-bar" />
                    <span className="rw__tick-label">
                      0{idx + 1}
                      <span className="rw__tick-name">&nbsp;&nbsp;{look.title}</span>
                    </span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={`rw__icon rw__auto ${isPlaying ? "is-playing" : ""}`}
                data-rw-auto
                aria-pressed={isPlaying}
                aria-label="Autoplay"
                onClick={() => {
                  const actions = (rootRef.current as unknown as { __rwActions?: { togglePlay: () => void } })?.__rwActions;
                  actions?.togglePlay();
                }}
              >
                <svg className="rw__play" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 4.5v15l12.5-7.5z" />
                </svg>
                <svg className="rw__pause" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.5 4.5h3.5v15H6.5zM14 4.5h3.5v15H14z" />
                </svg>
              </button>

              <button
                type="button"
                className="rw__icon"
                data-rw-next
                aria-label="Next look"
                onClick={() => {
                  const actions = (rootRef.current as unknown as { __rwActions?: { next: () => void } })?.__rwActions;
                  actions?.next();
                }}
              >
                <svg width="26" height="14" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 7h24M19 1l6 6-6 6" />
                </svg>
              </button>
            </div>

            {/* Lightbox FLIP Popup ("View details") */}
            <div
              ref={lbRef}
              className="rw__lb"
              data-rw-lb
              role="region"
              aria-label="View details"
              aria-hidden={!isZoomed}
            >
              <div
                ref={lbStageRef}
                className="rw__lb-stage"
                data-rw-lb-stage
                onClick={(e) => {
                  if (e.target === lbStageRef.current) closeLightbox();
                }}
              />
              <div className="rw__lb-top">
                <p className="rw__lb-cap">
                  <span className="rw__lb-kicker">
                    Look 0{activeIndex + 1} · View details
                  </span>
                  <span className="rw__lb-name">{currentLook.title}</span>
                </p>
                <button
                  ref={lbCloseRef}
                  type="button"
                  className="rw__lb-close"
                  data-rw-zoom-close
                  aria-label="Close"
                  onClick={closeLightbox}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 5l14 14M19 5L5 19" />
                  </svg>
                </button>
              </div>
              <p className="rw__lb-hint">Tap a hotspot to inspect clothing details</p>
            </div>
          </div>

          {/* RIGHT PANEL COLUMN ("Product details") */}
          <aside
            className="rw__panel has-rule"
            aria-label="Product details"
            onMouseEnter={() => {
              engineRef.current.panelHover = true;
            }}
            onMouseLeave={() => {
              engineRef.current.panelHover = false;
            }}
          >
            <div className="rw__panel-inner">
              <div className="rw__panel-head">
                <h3 className="rw__panel-title">Product details</h3>
                <span className="rw__label is-swap">{currentDetails.length} pieces</span>
              </div>

              <div
                key={activeIndex}
                className="rw__look-panel is-in"
              >
                <div className="rw__mhead">
                  <span className="rw__mhead-title">{currentLook.title}</span>
                  <span className="rw__label">{currentDetails.length} pieces</span>
                </div>

                <ul className="rw__items" role="list">
                  {currentDetails.map((piece, pIdx) => {
                    const cardNum = pIdx + 1;
                    const isPicking = openPickerKey === piece.id;
                    const isAdded = Boolean(addedCards[piece.id]);
                    const isHot = hotPin === cardNum;
                    const currentSize = selectedSizes[piece.id] ?? piece.sizes[2];
                    const currentColor = selectedColors[piece.id] ?? piece.colors[0];
                    const currentQty = selectedQtys[piece.id] ?? 1;

                    return (
                      <li
                        key={piece.id}
                        className={`rw__item ${isHot ? "is-hot" : ""} ${isPicking ? "is-picking" : ""} ${isAdded ? "is-added" : ""}`}
                        style={{ "--i": cardNum } as React.CSSProperties}
                        onMouseEnter={() => setHotPin(cardNum)}
                        onMouseLeave={() => setHotPin(null)}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            const matched =
                              SHOWROOM_GARMENTS.find((g) => g.slug === piece.slug) ??
                              SHOWROOM_GARMENTS[activeIndex % SHOWROOM_GARMENTS.length];
                            if (matched) setFocusedGarment(matched);
                            scrollToSection("focused-garment");
                          }}
                          className="rw__media"
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          <span
                            className="rw__cell"
                            style={{
                              backgroundImage: `url(${piece.bgSheet})`,
                              backgroundSize: "auto 300%",
                              backgroundPosition: piece.panelBgPos,
                            }}
                          />
                          <span className="rw__num">{cardNum}</span>
                        </button>

                        <div className="rw__info">
                          <span className="rw__type">{piece.role}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const matched =
                                SHOWROOM_GARMENTS.find((g) => g.slug === piece.slug) ??
                                SHOWROOM_GARMENTS[activeIndex % SHOWROOM_GARMENTS.length];
                              if (matched) setFocusedGarment(matched);
                              scrollToSection("focused-garment");
                            }}
                            className="rw__name text-left"
                          >
                            {piece.name}
                          </button>
                          <span className="rw__desc">{piece.summary}</span>
                          <span className="rw__price">{formatINR(piece.price)}</span>
                        </div>

                        <button
                          type="button"
                          className="rw__add"
                          aria-expanded={isPicking}
                          aria-label={isAdded ? `Added to bag: ${piece.name}` : `Add to bag: ${piece.name}`}
                          onClick={() => {
                            const actions = (rootRef.current as unknown as { __rwActions?: { engage: () => void } })?.__rwActions;
                            actions?.engage();
                            if (isAdded) return;
                            setOpenPickerKey(isPicking ? null : piece.id);
                          }}
                        >
                          <svg className="rw__ico-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
                            <path d="M12 4v16M4 12h16" />
                          </svg>
                          <svg className="rw__ico-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M4.5 12.5l5 5L19.5 7" />
                          </svg>
                        </button>

                        {isPicking && !isAdded && (
                          <div className="rw__picker">
                            <fieldset className="rw__opt">
                              <legend className="rw__opt-name">Color: {currentColor}</legend>
                              <div className="rw__pills">
                                {piece.colors.map((clr) => (
                                  <label key={clr} className="rw__pill">
                                    <input
                                      type="radio"
                                      name={`color-${piece.id}`}
                                      value={clr}
                                      checked={currentColor === clr}
                                      onChange={() => {
                                        setSelectedColors((prev) => ({ ...prev, [piece.id]: clr }));
                                        setTouchedCards((prev) => ({ ...prev, [piece.id]: true }));
                                      }}
                                    />
                                    <span className="rw__pill-label">{clr}</span>
                                  </label>
                                ))}
                              </div>
                            </fieldset>

                            <fieldset className="rw__opt">
                              <legend className="rw__opt-name">Clothing Size</legend>
                              <div className="rw__pills">
                                {piece.sizes.map((sz) => (
                                  <label key={sz} className="rw__pill">
                                    <input
                                      type="radio"
                                      name={`opt-${piece.id}`}
                                      value={sz}
                                      checked={currentSize === sz}
                                      onChange={() => {
                                        setSelectedSizes((prev) => ({ ...prev, [piece.id]: sz }));
                                        setTouchedCards((prev) => ({ ...prev, [piece.id]: true }));
                                      }}
                                    />
                                    <span className="rw__pill-label">{sz}</span>
                                  </label>
                                ))}
                              </div>
                            </fieldset>

                            <div className="rw__qty-row">
                              <span className="rw__opt-name" style={{ marginBottom: 0 }}>
                                Quantity
                              </span>
                              <div className="rw__qty">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  onClick={() =>
                                    setSelectedQtys((prev) => ({
                                      ...prev,
                                      [piece.id]: Math.max(1, currentQty - 1),
                                    }))
                                  }
                                >
                                  −
                                </button>
                                <span>{currentQty}</span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() =>
                                    setSelectedQtys((prev) => ({
                                      ...prev,
                                      [piece.id]: Math.min(10, currentQty + 1),
                                    }))
                                  }
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            <button
                              type="button"
                              className="rw__confirm"
                              onClick={() => handleConfirmPiece(piece)}
                            >
                              Add to bag — {currentSize} ({currentQty})
                            </button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                <div className={`rw__bundle has-rule ${allAdded ? "is-complete" : ""}`}>
                  {bundleMsg && (
                    <p className="rw__msg" role="status" aria-live="polite">
                      {bundleMsg}
                    </p>
                  )}

                  <div className="rw__bundle-row">
                    <div className="rw__bundle-copy">
                      <span className="rw__bundle-title">{currentLook.title}</span>
                      <span className="rw__bundle-note">
                        Complete clothing look · Sample editorial pricing
                      </span>
                    </div>
                    <div className="rw__bundle-price">
                      <s>{formatINR(bundleTotal)}</s>
                      <strong>{formatINR(bundleDiscounted)}</strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="rw__cta"
                    disabled={allAdded}
                    onClick={handleAddFullLook}
                  >
                    <span className="rw__cta-add">
                      {allAdded ? "Full look in your bag" : "Add to bag"}
                    </span>
                    <span className="rw__cta-m">
                      {allAdded ? "Full look in your bag" : `Add to bag — ${formatINR(bundleDiscounted)}`}
                    </span>
                    {!allAdded && (
                      <svg className="rw__cta-arr" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" strokeWidth="1.4">
                        <path d="M1 7h24M19 1l6 6-6 6" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

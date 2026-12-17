# MAISON ÉLAN — Motion & Interaction Specification (`MOTION_SPEC.md`)

**Version:** 1.0  
**Status:** `PROPOSED` (Awaiting user approval before implementation)  
**Motion Engines:** GSAP + ScrollTrigger (scroll choreography & timelines), Framer Motion (UI state, drawers, modals, route/component transitions)  
**Design Direction:** Luxury, editorial, understated, unhurried, compositor-first.

---

## 1. Global Motion Tokens (Proposed)

All motion across MAISON ÉLAN MUST reference these approved tokens. Do not improvise durations or easing curves in components.

| Token Name | Value | Status | Rationale |
|---|---|---|---|
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | `PROPOSED` | Smooth, decelerating "atelier" curve—quick initial response with a long, graceful settle. |
| `--ease-mask` | `cubic-bezier(0.77, 0, 0.175, 1)` | `PROPOSED` | Symmetric, authoritative curve for cinematic `clip-path` image mask reveals. |
| `--ease-ui` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | `PROPOSED` | Clean, restrained ease for drawers, modals, and micro-interactions. |
| `--ease-linear` | `cubic-bezier(0, 0, 1, 1)` | `PROPOSED` | Used exclusively for continuous scroll-linked parallax (`scrub`). |
| `--dur-instant` | `150ms` | `PROPOSED` | Hover states, focus rings, button feedback. |
| `--dur-ui` | `320ms` | `PROPOSED` | Drawers, search overlay, dropdowns, variant switches. |
| `--dur-editorial` | `750ms` | `PROPOSED` | Typography reveals, card entrances, section headings. |
| `--dur-cinematic` | `1100ms` | `PROPOSED` | Hero mask reveals, editorial feature imagery. |
| `--stagger-tight` | `50ms` | `PROPOSED` | Split-text lines, navigation links. |
| `--stagger-grid` | `80ms` | `PROPOSED` | Product discovery grid items, lookbook frames. |

---

## 2. Section-by-Section & Component Motion Specification

### 2.1 HeroSection (`01`) — Cinematic Hero / Brand Introduction
- **Trigger:** Page mount (immediate, non-blocking).
- **Target & Properties:**
  1. **Hero Media (`img` / `video`):** `clip-path` + `transform: scale(...)`
     - Start: `clipPath: "inset(6% 0% 6% 0%)"`, `scale(1.06)`, `opacity: 0.85`
     - End: `clipPath: "inset(0% 0% 0% 0%)"`, `scale(1.0)`, `opacity: 1`
     - Duration: `1100ms` (`--dur-cinematic`)
     - Easing: `cubic-bezier(0.77, 0, 0.175, 1)` (`--ease-mask`)
     - Delay: `0ms`
  2. **Campaign Headline (Cormorant Garamond):** `transform: translateY(...)` + `opacity`
     - Start: `translateY(24px)`, `opacity: 0`
     - End: `translateY(0px)`, `opacity: 1`
     - Duration: `750ms` (`--dur-editorial`)
     - Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-editorial`)
     - Delay: `180ms` (staggered `60ms` per line)
  3. **Campaign CTA:** `opacity` + `translateY`
     - Start: `translateY(12px)`, `opacity: 0`
     - End: `translateY(0px)`, `opacity: 1`
     - Duration: `500ms`
     - Delay: `360ms`
- **Reduced Motion:** Immediate `opacity: 0 -> 1` over `200ms`, no `scale`, no `clipPath`, no `translateY`.

### 2.2 RunwayCarousel (`02`) — Interactive Runway Showcase
- **Trigger:** Drag/swipe gesture, Previous/Next button click, or keyboard arrow.
- **Target:** Track container `translateX` + active slide `scale` / `opacity`.
  - Track slide transition: `550ms`, `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-editorial`).
  - Active slide: `scale(1.0)`, `opacity: 1`; adjacent slides: `scale(0.96)`, `opacity: 0.72`.
  - Progress bar: `transform: scaleX(...)` over `550ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** Instant slide switch (`150ms` crossfade, no lateral translation or scale).

### 2.3 EditorialFeature (`03`) — Editorial Collection Story
- **Trigger:** ScrollTrigger (`start: "top 80%"`, `end: "top 30%"`, `toggleActions: "play none none none"`).
- **Target:**
  - Editorial image: `clipPath: "inset(0 0 100% 0)" -> "inset(0 0 0% 0)"`, `1000ms`, `cubic-bezier(0.77, 0, 0.175, 1)`.
  - Story copy & link: `translateY(20px) -> 0`, `opacity: 0 -> 1`, `750ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, `150ms` delay.
- **Reduced Motion:** `opacity: 0 -> 1` over `200ms` when entering viewport.

### 2.4 ShopTheLook (`04`) — Outfit Hotspots
- **Trigger:** Hotspot click / focus / hover.
- **Target:**
  - Hotspot pulse ring (idle): `scale(1) -> scale(1.35)`, `opacity: 0.6 -> 0`, `2200ms` infinite `cubic-bezier(0.25, 0.1, 0.25, 1)`.
  - Product preview popover: `opacity: 0 -> 1`, `translateY(8px) -> 0`, `260ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** Disable idle pulse ring; popover uses `150ms` `opacity` fade only.

### 2.5 ProductGridFeature (`05`) — Premium Product Discovery Grid
- **Trigger:** ScrollTrigger (`start: "top 82%"`, `toggleActions: "play none none none"`).
- **Target:** Product cards (`stagger: 80ms` (`--stagger-grid`)).
  - Start: `translateY(24px)`, `opacity: 0`
  - End: `translateY(0)`, `opacity: 1`
  - Duration: `650ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Hover (Desktop):** Secondary image crossfade `opacity: 0 -> 1` over `320ms` (`--dur-ui`), `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- **Reduced Motion:** `opacity: 0 -> 1` over `200ms`, no stagger/translate.

### 2.6 ProductFeatureSection (`06`) — Immersive Product Feature
- **Trigger:** Color/variant selection or gallery thumbnail click.
- **Target:** Main product image crossfade `opacity: 0 -> 1` over `320ms` (`--dur-ui`), `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- **3D Model Viewer (if enabled for featured accessory):** Continuous smooth orbit damping (`dampingFactor: 0.05`), auto-rotate `0.4 rad/s` paused on user interaction.
- **Reduced Motion:** Instant swap (`150ms` fade), auto-rotate disabled.

### 2.7 BrandStorySection (`07`) — Editorial Scrolltelling
- **Trigger:** ScrollTrigger (`start: "top bottom"`, `end: "bottom top"`, `scrub: 0.6`).
- **Target:** Atelier imagery parallax `translateY(-4% -> 4%)`, `cubic-bezier(0, 0, 1, 1)` (`--ease-linear`).
- **Text blocks:** `start: "top 78%"`, `translateY(20px) -> 0`, `opacity: 0 -> 1`, `750ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** Parallax disabled (`translateY(0)`), text fades in over `200ms`.

### 2.8 CampaignFilmSection (`08`) — Fashion Campaign Film
- **Trigger:** ScrollTrigger (`start: "top 85%"`, `toggleActions: "play none none none"`).
- **Target:** Video container `opacity: 0 -> 1`, `scale(0.98) -> 1.0`, `800ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Controls:** Play/Pause/Mute button hover `150ms` (`--dur-instant`).
- **Reduced Motion:** `opacity: 0 -> 1` over `200ms`, no `scale`, video does not autoplay.

### 2.9 NewArrivalsRail (`09`) — Horizontal Product Rail
- **Trigger:** Horizontal scroll / drag / arrow buttons.
- **Target:** Smooth scroll snap; card entrance `opacity: 0 -> 1`, `translateX(16px) -> 0`, `600ms`, `stagger: 60ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** Instant visibility, standard scroll without momentum animation.

### 2.10 LookbookSection (`10`) — Interactive Lookbook
- **Trigger:** Look navigation (prev/next/index click).
- **Target:** Active look frame `opacity: 0 -> 1`, `scale(1.02) -> 1.0`, `650ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** `150ms` `opacity` crossfade.

### 2.11 Shared UI: CartDrawer, MobileMenu, SearchOverlay (`11` & Layout)
- **Trigger:** Open/Close state change (Framer Motion `AnimatePresence`).
- **Backdrop:** `opacity: 0 -> 1`, `280ms`, `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- **CartDrawer / MobileMenu:** `translateX(100%) -> translateX(0%)`, `320ms` (`--dur-ui`), `cubic-bezier(0.22, 1, 0.36, 1)`. Exit: `260ms`, `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- **SearchOverlay:** `opacity: 0 -> 1`, `translateY(-12px) -> 0`, `300ms`, `cubic-bezier(0.22, 1, 0.36, 1)`.
- **Reduced Motion:** `opacity: 0 -> 1` over `150ms`, no slide/translate.

### 2.12 FooterSection (`12`) — Signature Footer & Newsletter
- **Trigger:** ScrollTrigger (`start: "top 90%"`, `toggleActions: "play none none none"`) — deliberate minimal motion so footer links and newsletter remain immediately accessible.
- **Target:** Footer container `opacity: 0 -> 1` over `500ms`, `cubic-bezier(0.25, 0.1, 0.25, 1)` (`--ease-ui`). No `translateY` or staggered columns.
- **Interactive States:** Link underlines and newsletter submit button hover/focus `150ms` (`--dur-instant`); validation feedback message `opacity: 0 -> 1` over `200ms`.
- **Reduced Motion:** Immediate static render (`opacity: 1`).

---

## 3. Performance & Lifecycle Rules
1. **Compositor-Only Properties:** Animate only `transform`, `opacity`, and `clip-path`. Never animate `width`, `height`, `top`, `left`, or `margin`.
2. **No Dual-Engine Conflicts:** Never animate the same DOM element's `transform` or `opacity` with both GSAP and Framer Motion simultaneously.
3. **Cleanup:** All GSAP `ScrollTrigger` instances and timelines MUST be wrapped in `gsap.context()` inside `useEffect` and reverted on unmount.
4. **Tab Visibility:** Pause non-essential ambient animations (e.g., 3D auto-rotate, hotspot pulse) when `document.hidden === true`.

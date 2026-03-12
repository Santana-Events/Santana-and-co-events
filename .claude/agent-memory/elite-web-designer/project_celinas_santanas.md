---
name: Celina's Santanas Project
description: Production website for Celina's Santanas event planning business — design direction, palette, stack, and business context
type: project
---

"Celina's Santanas" is an event planning business run by Celina. She plans events for families, catering to their budgets, with heart in every event.

**Services:** Weddings, birthdays, quinceañeras, corporate events, family gatherings, baby showers, anniversaries, graduations.

**Design Direction:**
- Warm, celebratory palette: golds (#C9A84C, #D4A947, #EDD07A), deep roses (#C2185B, #E05585), warm whites (#FDF8F3, #FAF0E6), plums (#7B1FA2), near-black (#120B0E)
- Cinematic typography — large bold headlines, elegant serif/display fonts
- Glassmorphism and soft shadows for depth
- Smooth cubic-bezier easing on all animations (ease-out-expo, ease-spring)
- Scroll-driven narrative storytelling feel

**Tech Stack (MIGRATED March 2026):** Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP 3 with ScrollTrigger (ScrollSmoother REMOVED for performance)
- All GSAP animation components are 'use client'
- SmoothScrollProvider still wraps content but now renders children directly (no wrapper divs) — handles anchor clicks, magnetic buttons, and ScrollTrigger resize refresh only
- ScrollSmoother was removed because normalizeScroll:true intercepted native scroll events, fighting the browser compositor and causing jank
- API route at /api/enquiry for form submissions (console logs, ready for email/DB integration)

**Performance Architecture (optimized March 2026, second pass March 2026):**
- Native scroll — compositor-thread driven, zero JS involvement on scroll
- backdrop-filter removed from nav, calculator, contact form (causes per-frame repaint)
- content-visibility:auto on all below-fold sections (browser skips layout/paint for off-screen sections)
- All infinite CSS animations (badge spin, marquee, floater, value pills, scroll indicator) paused by default, viewport-gated via IntersectionObserver
- will-change:transform scoped to hover-only on image cards (not permanently promoted)
- All ScrollTrigger instances use lazy:true
- Parallax scrub values reduced (2 → 1) across all sections
- 5 perpetual GSAP tweens (floater + 4 value pills) replaced with CSS keyframe animations
- touch-action:pan-y + overscroll-behavior-y:none on body for mobile scroll performance
- Second performance pass (scroll jank fix, March 2026):
  - SVG feTurbulence noise overlay replaced with static PNG tile (zero per-frame GPU cost)
  - noise-overlay z-index lowered from 9999 to 100 (was incorrectly occluding cursor)
  - Hero crossfade interval replaced GSAP tweens with CSS opacity transitions (compositor-only)
  - hero-title-line will-change removed permanently; clearProps:'willChange' added to enter animation
  - testimonials-track permanent will-change:transform removed (GSAP sets it during tween automatically)
  - scroll-progress bar will-change:transform added (only element that legitimately needs it — scrubbed every tick)
  - Custom cursor rAF loop now runs only when mouse is moving (dirty flag + 150ms idle timeout) — eliminates 60fps main-thread work when user is idle or scrolling
  - Cursor ring/dot size transitions changed from width/height to scale transforms (compositor-only, no layout)
  - 3 decorative JS-driven scrub parallax tweens (services watermark, testimonials watermark, footer watermark) replaced with CSS scroll-driven animations using animation-timeline:scroll() — zero JS per frame, @supports fallback for Safari < 17.4
  - contact-bg-img given will-change:transform (the one remaining scrubbed parallax — now GPU-composited)
  - service-card-overlay background transition replaced with ::before/::after opacity pattern (opacity is compositor-only, background transition was paint)
  - service-desc max-height animation removed (layout-triggering); kept opacity+transform only
  - transition:all replaced with explicit property lists on checkbox-custom and estimate-amount
  - gsap.config({ autoSleep:60 }) pattern noted — should be added to shared init

**Components:**
- Loader, CustomCursor, ScrollProgress, Navbar, SmoothScrollProvider (global)
- Hero, Marquee, About, Services, Process, Gallery (sections)
- BudgetCalculator, Testimonials, FAQ, Contact, Footer (sections)

**Key Sections:** Hero (crossfade + stat counters), About Celina, Services (3D tilt cards), Process (timeline), Gallery (masonry), Budget Calculator (reactive), Testimonials (carousel + autoplay), FAQ (accordion), Contact (enhanced enquiry form with 9 fields), Footer

**Fonts:** Playfair Display (headings, display), Inter (body), Cormorant Garamond (elegant/quote text) — via next/font/google

**Stock images:** Unsplash URLs used as placeholders — user will replace with real event photos.

**Contact form fields:** firstName, lastName, email, phone, eventType, eventDate, guestCount, budgetRange, message
**Event types:** Wedding, Birthday, Quinceañera, Corporate Event, Family Gathering, Baby Shower, Anniversary, Other
**Budget ranges:** Under $500, $500-$1,000, $1,000-$2,500, $2,500-$5,000, $5,000-$10,000, $10,000+

**Animation Upgrade (March 2026 — Awwwards-level pass):**
All 10 animated components upgraded from mediocre fade-up patterns to Awwwards-caliber motion:
- **Hero:** Eyebrow lines grow from center (scaleX), title lines are clip-mask wipes (overflow:hidden + y:105%), subtitle blur-in (filter:blur 8px→0), CTAs spring-scale (back.out 2.2), stats blur-slide, counter overshoot+elastic-settle. Hero BG blur-to-sharp on load.
- **About:** Diagonal clip-path image reveal (polygon wipe from left), image scale-breathe on reveal, floater spring-cascades in, badge elastic.out pop, content alternates x-direction (weaving rhythm), value pills have randomised slight rotation on scale-in.
- **Services:** Section header has x-slide eyebrow + blur title. Cards each have UNIQUE entry configs (varied y/x/rotation/scale) for wave feel. Card hover: snappier tilt (0.25s vs 0.4s) + cursor-following radial shine overlay (injected div with gradient). Cards cleaned up properly on unmount.
- **Process:** Alt x-direction per step (zig-zag), step number circles spring-pop in, icons rotate-in from alternating angles, connectors draw left-to-right sequentially.
- **Gallery:** Diagonal wave stagger (col×0.06 + row×0.1 delay), grayscale+blur start clearing to full color/sharp, scale+rotation settle. Hover: hovered item scales 1.03, neighbours dim to 0.72 opacity (depth effect). Hover cleanup stored properly.
- **Testimonials:** Carousel entrance scale from 0.97. goTo() upgraded: content fade-out (staggered), track slides, content fade-in on next card (layered crossfade). CSS transition removed from track (GSAP owns it). Quote mark stamps in with rotation+scale spring.
- **FAQ:** Clip-path wipe from right on items (like curtains). Answer reveal: outer div wipes down via clipPath, inner text blurs+slides up simultaneously (layered motion).
- **Contact:** Info side: blur+x slide stagger. Form: clip-path envelope wipe. Field focus: scale-spring + label letterSpacing + color shift. Submit: squish-spring (scaleX+scaleY keyframe). Success: scale+elastic icon + blur-cascade text.
- **Footer:** Brand blurs up, nav cols wave-stagger, nav links x-offset stagger, social icons spring-pop with rotation, hover: individual rotation personality per icon. Full cleanup on unmount.
- **Loader:** Logo spans clip-path wipe-reveal. Bar gets shimmer ::after overlay. Exit: logo scales+fades (zoom-into-site feel) via GSAP timeline before setIsDone.
- **ScrollProgress:** GSAP ScrollTrigger.create onUpdate drives gradient color shift (gold→rose→plum) as you scroll — stop positions interpolate with progress.

**CSS additions (March 2026 animation upgrade):**
- .hero-title-line: overflow:hidden (enables clip-mask wipe reveal)
- .service-card-shine: injected div, mix-blend-mode:overlay, backgroundImage set dynamically
- .gallery-item: isolation:isolate + transform-origin:center for hover depth effect
- .faq-item: overflow:hidden (enables clip-path wipe entrance, cleared by clearProps)
- .loader-logo-text/.loader-logo-accent: display:inline-block for clip-path
- .loader-bar: shimmer ::after keyframe (loaderShimmer)
- .testimonials-track: CSS transition removed (GSAP owns all track animation now)
- .testimonial-card: overflow removed to allow quote mark spring to breathe during entrance

**Why:** Site was originally a static HTML/CSS/JS + GSAP site. Migrated to Next.js for scalability, SEO, and API routes (enquiry form). Old static files removed.

**How to apply:** Use Next.js App Router patterns. All animation code lives in 'use client' components. Reference existing component patterns for new sections. The API route at app/api/enquiry/route.ts is ready for email/database integration.

---
name: Santana V2 — Ground-up Rebuild
description: New project at /Users/satvikverma/Workspace/santana-v2 — complete redesign, different stack, different design language
type: project
---

A brand-new project built from scratch at `/Users/satvikverma/Workspace/santana-v2`. This is NOT a modification of the old santana-events project — it is a total reimagining.

**Stack:** Next.js 15, TypeScript, Tailwind CSS v4, GSAP 3 + ScrollTrigger, next/font Google fonts

**Design Language:** "Lavender Editorial" — Apple.com product page aesthetic, Awwwards editorial sites, luxury fashion. Deep midnight purple backgrounds, soft lavender primary, rose-gold CTAs. Large editorial typography with DM Serif Display.

**Color Palette:**
- Background void: `#07050F`, base: `#0C0A14`, mid: `#13102A`, surface: `#1A1635`, raised: `#221E40`
- Lavender: `#B8A9C9` (300), `#9B88BD` (400), `#7E67B0` (500)
- Rose-gold: `#D4849A` (400), `#E8B8CA` (300)
- Text primary: `#F0EDF5`, secondary: `#C8C2D8`, muted: `#8E87A0`

**Typography:**
- Display (headings): DM Serif Display — `--font-display`
- Body/UI: DM Sans — `--font-body`
- Accent (decorative): Italiana — `--font-accent`

**Key Design Decisions (different from old site):**
- NO loader, NO custom cursor, NO marquee, NO budget calculator
- Navbar: transparent floating pill (centered, not full-width), appears after 80px scroll
- Hero: cinematic split screen — 60% left text, 40% right image with diagonal clip-path. Pinned with scroll-parallax out
- Services: full-screen horizontal slideshow, each panel is full viewport, outline numbers, grayscale-to-color activation
- About: pull-quote spanning 80% width, then 2-col asymmetric (image left, text right), inline stat counters
- Gallery: masonry/mosaic grid, scroll-reveal with grayscale+blur start, hover depth effect (dims siblings)
- Process: vertical timeline, line draws itself on scroll, steps fade from alternating x-direction
- Testimonials: one per full viewport, GSAP crossfade transition, autoplay 5.5s
- Contact: single centered column, bottom-border-only inputs, no box styling
- Footer: ultra minimal — single row with logo, nav links, social icons

**Components (all in src/components/):**
Navbar, Hero, About, Services, Gallery, Process, Testimonials, Contact, Footer

**API route:** `src/app/api/enquiry/route.ts` — POST handler, console logs, ready for email/DB integration

**Build status:** Clean build (2026-03-18). Dev server runs on port 3001 (3000 taken by old project).

**Why:** User wanted complete reimagining, not a modification. Different project, different directory.

**How to apply:** For new work on this project, use santana-v2 directory. All patterns follow this new design system, not the old gold/noir or lavender v1 system from santana-events.

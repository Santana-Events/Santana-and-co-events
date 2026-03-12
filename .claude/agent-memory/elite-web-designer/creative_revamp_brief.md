---
name: Creative Revamp Brief — Awwwards-Level Redesign
description: Full creative vision document for the Santana & Co. site revamp — "The Unwrapping" concept, section-by-section animation plan, palette evolution, and technical blueprint
type: project
---

## THE CREATIVE CONCEPT: "THE UNWRAPPING"

Every event Celina plans is a gift — wrapped with care, tied with a bow, and revealed to a room full of people who gasp when it opens. The website must feel exactly like that: a sequence of beautifully orchestrated reveals. Nothing is "on the page" until it is meant to be seen. Every scroll is an unwrapping. Every section is a new gift being opened. The visitor is the guest of honour arriving at a party planned just for them.

This is not just a metaphor. It is the literal visual language of the site:
- Ribbons and bow silhouettes as section dividers and transitional elements
- Silk curtain pulls between sections (clip-path driven)
- Gold foil shimmer effects on key typography
- Deep, rich darkness that makes reveals pop (like turning on the lights in a decorated venue)
- Silhouettes of dancers, figures, and celebrations that "unravel" as you scroll — going from flat black silhouette to full-colour photography using a clip-path mask that grows outward from the figure's core

---

## A. OVERALL CREATIVE DIRECTION

### The New Visual Concept
The site is structured like the inside of a luxury gift box. You open it (the Loader/Hero) and find layered tissue paper — each layer you pull back (each section) reveals something more beautiful underneath. The metaphor lives in:

1. **Silhouettes-to-life**: Key hero and section images begin as pure black silhouettes (CSS mask or clip-path on a dark background). As the user scrolls, a warm golden light appears to pour from the silhouette's edges inward, and the photograph emerges from the dark — colour bleeding through from the center outward. This is achieved with a radial clip-path or mask-image on the real photo, scrubbed to scroll position.

2. **Ribbon dividers**: Between sections, a decorative SVG ribbon/bow acts as the transition divider. On scroll, the ribbon "unties" — the two loops of the bow animate outward (GSAP split tween, each loop rotates and scales outward) while the knot dissolves, and the next section ascends from beneath.

3. **Curtain reveals**: Several sections use a two-panel vertical split (left panel, right panel) that "parts" like stage curtains as the section enters the viewport. Each panel has clip-path: `inset(0 50% 0 0)` and `inset(0 0 0 50%)` which animate to `inset(0 0 0 0)` via scrub. The sections feel theatrical, like a stage being unveiled.

4. **Depth layers**: The palette shifts from pitch dark at the edges of the viewport to warm gold and rose at the center of focal content. This creates a spotlight feeling — as if every section is being lit by a single overhead theatrical light.

### Color Palette Evolution
Keep the emotional warmth but add drama. Shift from "warm wedding" to "luxury event house."

**Keep:**
- Deep near-blacks (#0D0709, #120B0E) — now used more aggressively, as the dominant background (previously light warm-white was dominant). Flip the polarity.
- Gold (#C9A84C, #D4A947) — now reserved for accent moments only, making them land harder.
- Rose (#E05585, #C2185B) — kept as accent, now with more saturation for visual punch.

**Add:**
- Champagne (#F5E6C8) — a warmer, more muted gold for body text on dark backgrounds. Less harsh than white.
- Noir (#08040A) — a near-pure black with a warm undertone. Used as the truest dark, for the "box" feeling.
- Gold Foil (#FFD700, via shimmer animation) — a brief shimmer sweep on key words in headings, 1-2 seconds after the text reveals. Not constant — a one-shot glimmer, like catching a candle's light.

**Invert the palette:** The site goes dark-background-first. This makes each golden reveal feel like a lit stage. The current site is warm-cream-dominant — it reads "wedding blog." The new site should read "cinematic event house."

### Typography Evolution
Keep Playfair Display and Cormorant Garamond but change how they are treated.

**New typographic moves:**
- Headlines set in Cormorant Garamond (not just quotes) at very large scale — `clamp(72px, 10vw, 160px)`. The thin strokes of Cormorant at display size are breathtaking on dark.
- Playfair Display used for mid-weight subheadings and UI elements.
- Inter kept for body text only — very small tracking on dark backgrounds for legibility.
- Introduce a **variable weight** transition on hero titles: characters begin at weight 100 (hairline) and animate to weight 700 as they reveal. Cormorant Garamond has this variable axis. The text physically "gains body" as it materializes. This is the single most striking typographic moment on the site.
- **Masking typography**: Key words like "Magic," "Joy," "Unforgettable" have a background-clip gradient mapped to them — the word is transparent and shows a gold-to-rose gradient beneath. On scroll, this gradient animates from desaturated to fully saturated.

---

## B. SECTION-BY-SECTION PLAN

---

### 1. LOADER — "The Box Lid Lifts"

**Visual Concept:**
The loader is the gift box lid being lifted. The screen is noir black (#08040A). A decorative rectangular frame (SVG — four thin gold lines forming a box) assembles itself from the center outward, line by line. Inside the frame, the wordmark appears.

**Animation Sequence (precisely timed):**
- T+0.0s: Noir black screen.
- T+0.2s: Top horizontal line of the gold frame draws in from center → both edges simultaneously (scaleX from 0 to 1, transformOrigin center). Duration 0.6s, expo.out.
- T+0.5s: Left and right vertical lines draw in downward (scaleY from 0 to 1, transformOrigin top). Duration 0.5s, expo.out. Staggered 0.05s.
- T+0.8s: Bottom line draws from center → edges. Duration 0.4s.
- T+1.0s: "Santana & Co." clips in from left (clip-path: inset(0 100% 0 0) → inset(0 0 0 0)). Duration 0.55s, expo.out.
- T+1.3s: "Events" does the same, but from right (inset(0 0 0 100%) → inset(0 0 0 0)). Duration 0.4s.
- T+1.6s: A single thin gold progress line draws across the *bottom* edge of the frame (same line, re-used as a progress bar). It grows from 0% to 100% width over the loading duration.
- T+loading complete: The four frame lines retract back toward center simultaneously (reverse of their entry, but faster — power3.in, 0.4s). The wordmark fades and scales to 1.06 (zoom-into-site). The entire loader box scales DOWN and the box edges close inward, then the whole panel cuts to the hero on black.

**Transition to Hero:**
The loader does not cross-fade. Instead the top and bottom halves of the loader screen split apart — top panel moves to `translateY(-100%)` and bottom panel to `translateY(100%)`, each over 0.6s with `expo.out`. Behind them, the hero is waiting. The hero's background image is already compositing beneath. This split-panel reveal is the "lid lifting" moment.

**Interactive elements:** None — it's a one-shot sequence.

---

### 2. HERO — "The Ballroom Doors Open"

**Visual Concept:**
The hero is a full-bleed dark scene. Behind the text is not a typical photo — it is a photograph viewed through two silhouettes: a dancing couple on the left, a figure with raised arms on the right. These silhouettes are SVG shapes with `mask-image`. The photo bleeds through their shapes only. As the hero loads, the silhouettes are filled with black (matching the background). Then a warm golden glow radiates outward from the center of each figure — like stage lighting finding them — and the photograph emerges within their outlines. The rest of the background remains very dark.

**Scroll Animation (as user scrolls DOWN from hero):**
- The two silhouette figures slowly separate laterally — moving apart like stage curtains being drawn. Their `translateX` values are scrubbed to scroll position: left figure moves -15vw, right figure +15vw. The gap between them reveals the full photograph behind. By the time the hero is 60% scrolled past, the figures have "parted" and the full image is visible.
- The hero title parallaxes upward at 0.3x scroll speed.
- The hero stats section parallaxes upward at 0.5x scroll speed (faster — disappears quicker).

**Hero title treatment:**
- Title words are set in Cormorant Garamond variable at weight 100 initially.
- On reveal, each word's font-weight animates to 700 over 1.2s, staggered by word (not character — word-level is sufficient for this effect and doesn't need SplitText).
- Simultaneously, the letter-spacing collapses from `0.3em` to `0.01em`, creating the feeling of words being "formed" from loose letters gathering themselves.
- The word "Magic." has the gold gradient background-clip treatment.

**Transition to Marquee:**
The hero section's bottom edge has a very thin scalloped or rippled SVG wave shape (like the edge of a torn piece of paper or the hem of a silk gown). As the hero scrolls out, this wave becomes the "tearing edge" and the Marquee rises from beneath it.

**Interactive elements:**
- CTA buttons: on hover, a shimmer of gold light sweeps diagonally across the button face (::after pseudo-element, `background: linear-gradient(105deg, transparent 40%, rgba(255,215,0,0.3) 50%, transparent 60%)` animating `backgroundPosition` from -200% to 200% over 0.6s). This is the "foil wrapping paper" shimmer.
- Custom cursor on hero: expands to show text "Explore" inside the ring. The ring fills with a semi-transparent gold on hover of the CTA.
- Stats: when the hero's stats scroll into view, each number uses the existing overshoot counter — but now the numbers are set in a monospaced variant of the display font, and the digit-by-digit increment is visible in the DOM (font-variant-numeric: tabular-nums).

---

### 3. MARQUEE — "The Gold Ribbon"

**Visual Concept:**
This is no longer a plain text marquee. It is a physical gold ribbon — a horizontal band across the page. The background of the marquee strip is a gold-foil texture (a CSS linear-gradient simulating foil: `repeating-linear-gradient(105deg, #C9A84C 0%, #EDD07A 15%, #D4A947 30%, #FFD700 50%, #C9A84C 65%)`). The text is set in deep noir (#08040A) in Playfair Display italic. The decorative separator between items is not `✦` but a small SVG bow/ribbon icon.

**Animation:**
The marquee strip animates in from below as a scroll reveal — the entire strip enters via `translateY(100%)` → `translateY(0)` on enter, like a banner being unfurled. On hover, the scroll speed halves (existing behaviour, kept).

**Transition to About:**
The marquee acts as a natural divider. No special transition needed here — the gold ribbon is the visual separator.

---

### 4. ABOUT — "Unwrapping the Story"

**Visual Concept:**
The About section is dark-dominant. The image of Celina (or a celebratory photo) is NOT in a frame. Instead, it is revealed through a large decorative SVG shape — the outline of a gift tag. The image exists behind a transparent area cut from the tag shape, with a warm glow bleeding out from the edges of the tag. On the content side, the text feels like reading the card that comes with the gift.

**Scroll Animation (very specific):**
- As the About section enters the viewport (trigger at 75% of viewport), the gift-tag SVG outline draws in via stroke-dashoffset animation — the single continuous stroke of the tag outline travels around the shape counterclockwise over 1.4s, expo.out. The stroke is gold, 1.5px.
- Once the stroke completes (0.8s into the animation), the image inside the tag begins its own reveal: a radial clip-path expanding from the tag's center outward. It goes from `circle(0%)` to `circle(75%)` over 1.0s, expo.out. The photograph bleeds into the tag shape as if developing in a darkroom.
- Content side: The eyebrow slides up with a gold underline that draws in simultaneously (scaleX from 0 to 1). The title words drop in with staggered y offsets at `expo.out`. Critically — the italic word in the title ("We make families feel") uses Cormorant Garamond at an extreme size and its `font-weight` animates from 200 to 700 on reveal (the variable font trick).
- Value pills: redesigned as small ribbon-like chips with rounded ends and a subtle foil shimmer background. They animate in with `scale(0.5) → scale(1)` + slight rotation, existing approach kept.

**Transition to Services:**
A vertical ribbon bow SVG is positioned at the boundary between About and Services. On scroll, as About exits and Services enters, the bow "unties" — the two loops of the bow animate outward (each loop rotates ~45deg away from center and translates 30px outward) while the knot center dissolves. This reveals the Services section header rising from beneath. The bow untie animation is triggered by a ScrollTrigger scrub at `start: "bottom 60%"` of the About section, with `scrub: 1.5` for a luxuriously slow feel.

**Interactive elements:**
- The gift-tag image has a subtle hover state: on mouseenter, the stroke of the tag glows brighter (box-shadow analog for SVG — filter: drop-shadow with a gold glow), and the image inside very slightly scale up (1.03). On mouseleave, spring back via `back.out(1.5)`.

---

### 5. SERVICES — "Six Gifts on the Table"

**Visual Concept:**
The services are NOT a grid of standard cards. They are a pinned horizontal scroll — the section pins for the duration of the horizontal scroll. The six service items sit as a horizontal "table of gifts": large, luxurious, dark-background items with full-bleed images that are initially desaturated, each item separated by ribbon-and-bow decorative dividers. As the horizontal scroll advances, each item "unwraps" — the service image transitions from greyscale to full color, and a descriptive label slides upward from the bottom edge of the item.

**Scroll Animation (precisely):**
- The section pins when its top hits the viewport top. Total horizontal scroll distance = `(6 items * 90vw)`.
- GSAP `ScrollTrigger` with `pin: true`, `scrub: 1`, animating `x` on the horizontal track: `gsap.to('.services-track', { x: '-500vw', ease: 'none', scrollTrigger: { pin: true, scrub: 1 } })`.
- Each individual item has its own nested ScrollTrigger (using `containerAnimation`) that fires when that item enters the center of the viewport:
  - Image desaturation clears: `filter: grayscale(100%)` → `grayscale(0%)` over a scrub range of 20% of the item's visible window.
  - Item number (01–06) is set in enormous Cormorant Garamond (font-size: 20vw, opacity: 0.07, white) as a background watermark. As the item scrolls to center, this number grows from opacity 0.02 to 0.12 and from scale(0.9) to scale(1).
  - Service title clips up from beneath a hidden overflow wrapper (existing clip approach, kept).
- Ribbon dividers between items: each ribbon SVG is in the gap between items. As the horizontal scroll approaches each gap, the ribbon's bow unties (loops rotate outward, matching the About transition pattern for visual consistency).

**Transition back to vertical:**
When horizontal scroll completes, the last service item stays in frame for a beat (0.5s), then the section unpins. The transition back to vertical is smooth — no jarring jump.

**Interactive elements:**
- Each item on hover (for desktop, non-scrubbed): the service image scales to 1.05 and the grayscale clears fully even before scroll gets there.
- The existing card tilt is removed (incompatible with horizontal layout). Replace with a more subtle: on mouseenter, a gold spotlight (radial gradient overlay) follows the cursor within the card. This is the `service-card-shine` behavior, kept but rebased on the new layout.

---

### 6. PROCESS — "The Invitation is Sent"

**Visual Concept:**
The four process steps are displayed as a vertical sequence of opened envelopes. Each step looks like an unsealed envelope with a card pulled halfway out. The envelope flap is a CSS shape (clip-path triangle at the top). As each step enters the viewport, the envelope opens — the flap rotates backward (CSS `rotateX` + `perspective`) and the step card "slides up" from inside the envelope. This is the most literal gift/reveal metaphor on the page.

**Scroll Animation (precisely):**
- Each envelope starts with flap closed (a triangular clip-path covers the top of the envelope shape).
- On ScrollTrigger entry (`start: "top 75%"`), a timeline fires:
  - T+0: Envelope appears via scale(0.9, opacity 0) → scale(1, opacity 1), 0.5s, expo.out.
  - T+0.2s: Envelope flap opens — the triangular top portion rotates from `rotateX(0deg)` to `rotateX(-150deg)` around the `top center` transform-origin, with `perspective: 400px`. Duration 0.7s, `expo.out`. This lifts the flap backward and away.
  - T+0.6s: The card inside slides up from `translateY(60px)` to `translateY(0)` with the step content. Duration 0.8s, `back.out(1.4)`.
  - T+0.8s: The step number stamped on the card flickers in via opacity — like ink dried after stamping. Three rapid flickers (opacity 0 → 0.8 → 0.2 → 1) over 0.3s, giving the impression of a rubber stamp being used.
- Each envelope is staggered by 0.15s from the one above.
- The connecting line between envelopes draws via `scaleY` (existing behavior, kept but now it is a gold wax-seal string rather than a plain line — just styling change).

**Transition to Gallery:**
A "wax seal" decorative element sits at the boundary. On scroll, the wax seal cracks and falls apart (two halves translate away from each other diagonally), and the Gallery section rises beneath. The wax seal is a circular SVG with a decorative star/monogram. The two-half split uses `clip-path: inset(0 50% 0 0)` and the reverse, both animating away.

---

### 7. GALLERY — "The Photo Album Opens"

**Visual Concept:**
The gallery transforms from a masonry grid into something far more cinematic: a stacked-cards reveal. Initially, all gallery images are stacked on top of each other (z-axis, CSS perspective transform — front card is full visible, behind it stack at increasing scale reduction and y-offset). As the user scrolls through this pinned section, each card in the stack "flips away" — rotating forward and away on the y-axis (like turning the page of a photo album) — to reveal the one beneath.

**Scroll Animation (precisely):**
- Section pins for `(8 cards * 120vh)` of scroll space.
- Cards are absolutely positioned on top of each other. Each card is `width: 65vw, height: 75vh`, centered.
- The stack depth is set at render: `card[i].style.transform = scale(1 - i*0.04) translateZ(-i * 30px)`.
- As scroll progresses, GSAP scrub animates the front card: first `rotateY(0deg)` → `rotateY(-90deg)` (the "page flip" — card turns on its left edge), then once it's perpendicular, it snaps out of the stack and translates to `x: -120%` while the next card "comes forward" via its scale increasing to 1.0.
- Each gallery item's image label (event name) peeks in from the bottom of the card via an upward clip-path reveal as the card comes to the front.
- Timeline snap: each card flip takes 25% of the total scroll distance, with GSAP snap.

**Alternative (if stacked cards feel too complex for the timeline):**
Keep the masonry grid but add a dramatic "darkroom development" entrance: every image begins as a pure white-washed flat (filter: brightness(3) saturate(0)) and as the grid scrolls in, each image "develops" from white-washed → saturated over 1.5s with a scrubbed easing. This uses `filter` scrub which is not ideal for 60fps but acceptable for a one-shot entrance (not a continuous scrub).

**Transition to Budget Calculator:**
The last gallery card has an oversized decorative "ribbon and bow" printed on its reverse side (revealed during the flip). As the section unpins and scrolls into the calculator, this ribbon-print card exits the frame, and the calculator section rises with a curtain-pull reveal.

---

### 8. BUDGET CALCULATOR — "Name Your Wish"

**Visual Concept:**
The calculator redesigned as a luxury "Event Wish Card." Imagine a beautifully printed card you fill out at a high-end event: "Event type: ___. Guests: ___. Your wish: ___." The dark background continues. The card element itself is a rotated-slightly (2deg) paper-like surface — warm champagne (#F5E6C8) on noir background — with a subtle drop shadow suggesting real depth. It is the one warm-light element in an otherwise dark section, so it glows.

**Scroll Animation:**
The card enters from a scale of 0.7 and a slight negative y-rotation: `rotateY(-12deg) scale(0.7)` → `rotateY(0deg) scale(1)`, duration 1.2s, `expo.out`. It is as if the card is being held out to you and turned toward you to be read.

**Interactive elements:**
- The slider for guest count becomes a custom visual: a horizontal line of tiny bow/dot decorations that fills with gold as the slider increases. Each dot "pops" with a scale spring when the slider passes it.
- The estimate number: still has the existing overshoot counter, but now the `$` symbol has the gold gradient text treatment, and the background behind the number has a subtle pulse animation — a radial glow that expands and fades each time the number changes.
- The event type selector becomes a visual grid of icon-buttons (6 icons in a grid) — clicking highlights the icon with a gold glow and a spring-scale animation.

---

### 9. TESTIMONIALS — "Reading the Thank-You Notes"

**Visual Concept:**
The testimonials are redesigned as physical handwritten notes on warm paper, pinned to a dark background. They do not slide horizontally anymore — they rotate in from off-screen and "pin" in place, layering over each other slightly, like a corkboard of thank-you letters. Each testimonial card has a slight random rotation (-2deg to +2deg).

**Scroll Animation:**
- Initial entrance: the three visible stacked cards animate in via `gsap.from` with staggered timing. Each card enters from `y: 40, rotation: currentRotation + 8, opacity: 0` → target position. Duration 0.9s, `back.out(1.4)`.
- Carousel navigation: on "next," the front card rotates forward and out (`rotation: +25deg, y: -60, opacity: 0, scale: 0.8`) as the next card scales up and rotates to 0. Duration 0.65s, `expo.out`.
- On "previous," the inverse — current card rotates backward and exits, previous card comes back from `-25deg`.
- The quote mark (`"`) redesigned as an enormous stylized open-quote, semi-transparent gold, positioned absolutely behind the text. On card entry, it scales from 2.0 down to 1.0 (the quote mark "lands" on the card).

**Interactive elements:**
- Navigation arrows redesigned as ribbon-end shapes — gold, elegant. On hover, a silk ribbon trails behind the cursor briefly (a small afterimage of the arrow position that fades via opacity 0.5 → 0 over 200ms, set with CSS transition).
- Autoplay pause on hover: when cursor enters a card, the card very slightly lifts (scale 1.02, translateY -4px, `back.out(1.4)`, 0.3s) and a subtle "pen scratch" sound could be considered (optional — audio is a discussion with Satvik).

---

### 10. FAQ — "Opening the Final Envelope"

**Visual Concept:**
FAQ questions are displayed as sealed envelope-flaps. Each `<details>` summary looks like a sealed envelope: the question is on the front, and a stylized wax seal icon sits on the right edge (replacing the `+`). When the summary is clicked, the envelope unseals — the wax seal cracks (scale up briefly then splits into two pieces that slide apart), and the answer card slides up from within.

**Animation:**
- Question seal click → wax seal element: `scale(1.2)` over 0.1s, then two halves split via clip-path (`inset(0 50% 0 0)` and `inset(0 0 0 50%)`) translating apart. Duration 0.3s, `power2.out`.
- Answer reveal: `max-height` approach avoided (layout-triggering). Instead, the answer container is revealed via `clip-path: inset(100% 0 0 0)` → `clip-path: inset(0% 0 0 0)`. Inside, the text translates from `y: 20` to `y: 0` simultaneously. Duration 0.45s, `expo.out`.
- On close: reverse — clip-path closes upward, wax seal pieces snap back together (spring ease).

**Scroll entrance:**
Envelopes stagger in with the existing fade-up pattern but now from `x: -30, rotation: -2` for odd and `x: 30, rotation: 2` for even — they "arrive" from slightly off-angle like letters being dropped on a table.

---

### 11. CONTACT — "Write the Invitation"

**Visual Concept:**
The contact form becomes the final gift to Celina's team — the visitor's request, written on a beautiful card and "sealed" by the submit button. The background is darkest, with the full-bleed photo parallaxing behind (kept). The form panel is now a real card: warm champagne background, slight rotation (1.5deg), with an ornamental border drawn around it (CSS outline with a gold rule, or an SVG decorative corner flourish at each corner).

**Scroll Animation:**
The form card enters as if being placed on a table — it scales from `0.8, rotateY(-8deg)` → `1, rotateY(0deg)` over 1.1s, `expo.out`. The info side enters from the left with the existing stagger, kept.

**Interactive elements:**
- Input focus: the existing scale-spring and label color shift is kept, but additionally a gold rule (`border-bottom` only) glows — the border color transitions from `rgba(201,168,76,0.2)` to `rgba(201,168,76,1)` on focus.
- Submit button: the existing squish-spring is kept. On hover, the foil shimmer sweep happens (same as CTA buttons in hero).
- Success state: instead of a plain checkmark, a small SVG animation plays — a ribbon ties itself into a bow in 1s (30-frame SVG morphing animation or a Lottie file). Text cascades in beneath as before.

---

### 12. FOOTER — "The Gift Box Closes"

**Visual Concept:**
The footer is the interior of the gift box lid closing. The background is absolute noir. Decorative corner flourishes (thin gold SVG ornaments) sit in the four corners of the footer top. A thin gold rule separates the top and bottom sections. The "Santana & Co." watermark text now runs vertically on the left edge (90deg rotation, very large, very low opacity).

**Scroll Animation:**
All existing entrance animations are kept. Additionally: as the footer fully enters the viewport, the four corner flourishes draw in simultaneously — each is an SVG path with stroke-dashoffset animation, drawing from the corner inward. Duration 1.0s, `expo.out`. This is the "box closing" — the decorative corners of the gift box lid locking into place.

---

## C. SIGNATURE "WOW" MOMENTS (the five jaw-drops)

### Wow #1: The Loader Curtain Split
The split-panel exit from the Loader (top half slides up, bottom half slides down in 0.6s expo.out) revealing the fully-rendered hero beneath. Nobody expects this. It feels like a stage curtain tearing open. Implementation: two absolutely-positioned divs overlay the loader, both `height: 50vh`, one at top and one at bottom. On loader complete, `gsap.to()` on each in parallel. The hero is behind them and has already started its own entrance animation (title weight animation begins 0.2s before the curtain finishes).

### Wow #2: The Silhouette-to-Life Hero Reveal
Two SVG dancer silhouettes (simple solid-fill SVGs sourced from a vector library, matching "celebration" theme) act as `mask-image` sources. The hero photograph is `mask-image: url('#silhouette-left'), url('#silhouette-right')`. On load, the photograph starts at opacity 0 within the masks. A GSAP timeline first fills the silhouettes with a gold gradient (animated as a sweep from bottom to top), then cross-fades the silhouettes from gold fill → the photograph. The photographic content of dancing/celebration aligns with the silhouette shapes. Duration: 2.0s total. This is the single most visually stunning moment of the site.

### Wow #3: The Services Horizontal Bow-Untie Sequence
As each service panel scrolls into view (horizontal scroll, pinned section), the ribbon divider between panels "unties" in real time. The bow untie is scrubbed to the horizontal scroll position. As the divider crosses the 50% viewport line, the bow loops rotate outward at scrub speed. This continuous, physica-feeling untying of ribbons as you explore services is something nobody has seen on an event planning site. It directly embodies the brand metaphor in the most literal, delightful way.

### Wow #4: The Gallery Card Flip Stack
The stacked-cards gallery with `rotateY` page-flip transitions creates a real sense of an album being browsed. Each card flip has a very brief "flash" of white (a 50ms opacity flash at `rotateY: -90deg`, the midpoint of the flip) — simulating the light reflecting off a photograph as you turn it. This detail makes the flip feel physical.

### Wow #5: The Contact Submit — The Bow Ties Itself
On successful form submission, instead of a simple success state, a full-screen overlay appears for 2.5s. On it: a single SVG ribbon end-to-bow animation (the two ribbon ends fly in from left and right, loop around each other, and tie into a bow at center). Text beneath: "Your event is being gifted." Then the overlay fades out, leaving the success card. This is the payoff of the entire metaphor — submitting a booking request is wrapping the gift. The animation should take roughly 1.8s and be built with GSAP morphSVG or a carefully crafted GSAP timeline with SVG path animation (no Lottie required if using GSAP).

---

## D. TECHNICAL APPROACH

### GSAP Features to Use

| Feature | Where |
|---|---|
| `ScrollTrigger` with `pin: true` + `scrub` | Services horizontal scroll, Gallery card stack |
| `ScrollTrigger` with `containerAnimation` | Nested triggers inside horizontal scroll (per-service-item desaturation) |
| `ScrollTrigger` with `scrub: 1.5` | Bow untie dividers, silhouette separation, curtain pulls |
| `gsap.timeline()` | Loader sequence, envelope open, card flip, loader curtain |
| `motionPath` plugin | Ribbon-end-to-bow animation on submit success (optional) |
| `DrawSVG` plugin | Gift tag stroke, footer corner flourishes, wax seal crack |
| Variable font tweening | Font-weight via `gsap.to(el, { fontWeight: 700 })` — GSAP can tween CSS custom properties and non-standard properties if registered |
| `snap` in ScrollTrigger | Gallery card flip (snap per card) |
| `stagger` with `from: "edges"` | Value pills entrance, gallery card entrance |

**Note on variable font weight animation:** CSS `font-variation-settings: 'wght' 700` can be tweened with GSAP using `gsap.to(el, { '--font-weight': 700 })` if the property is registered, or via direct style property assignment. Cormorant Garamond supports `wght` axis (100–900).

### CSS Techniques

| Technique | Where |
|---|---|
| `mask-image` with SVG shapes | Silhouette-to-life hero effect |
| `clip-path: polygon/inset/circle()` scrubbed | Section curtain pulls, image reveals, FAQ answers, envelope flaps |
| `background-clip: text` | Gold gradient word treatment ("Magic," "Joy") |
| `perspective` + `rotateY` | Envelope flap open, gallery card flip, form card entrance |
| `stroke-dashoffset` animation | Gift tag outline draw, corner flourishes |
| `scroll-driven animation` (`animation-timeline: scroll()`) | Continued use for watermark parallax (kept from current implementation) |
| `font-variation-settings` | Variable font weight animation on headings |
| `mix-blend-mode: overlay` | Gold shimmer on buttons and images (kept) |
| `filter: grayscale() saturate()` | Services item desaturation-to-color on horizontal scroll |
| `backdrop-filter` | AVOIDED — as per existing feedback/performance decisions |

### HTML/Structure Changes Needed

1. **New wrapper `<div class="loader-panel-top">` and `<div class="loader-panel-bottom">`** inside the Loader — these are the two curtain halves for the split exit.
2. **SVG silhouettes added to Hero** — two inline SVGs with `id="silhouette-left"` and `id="silhouette-right"`. The hero background `div` uses `mask-image: url('#silhouette-left')`. A second `.hero-img-full` div shows the full photo after the reveal.
3. **`<div class="bow-divider">` components** — placed between About→Services, between each horizontal service panel, at the Process→Gallery boundary. These are inline SVGs.
4. **Services section restructured** — `<div class="services-track">` holds `<div class="services-item">` × 6 in a flex row. The section wrapper has `overflow: hidden` to hide the off-screen items.
5. **Gallery restructured** — `<div class="gallery-stack">` holds all cards absolutely positioned. The section wrapper pins via ScrollTrigger.
6. **Process steps restructured** — each `<div class="process-step">` gains an `<div class="envelope-flap">` child for the 3D open effect.
7. **Contact form card** — gains `.contact-card` wrapper with the rotation treatment and ornamental SVG corner elements.
8. **FAQ items** — `.faq-icon` (the `+`) is replaced with a `.wax-seal-icon` SVG component.

### Performance Considerations

**Critical constraints (inherited from existing setup):**
- No `backdrop-filter` — already decided.
- No `ScrollSmoother` — native scroll only.
- All infinite animations viewport-gated.
- `will-change: transform` only on actively animated elements (not permanent).

**New concerns for revamp:**
- `filter: grayscale()` scrubbed continuously on 6 horizontal items: this is a paint operation. Mitigate by using `filter` only during the 20% scroll window when each item is entering center. Outside that window, set `filter: grayscale(0)` or `grayscale(1)` as a final static state (no scrub). Use `onLeave` and `onEnter` callbacks.
- SVG `stroke-dashoffset` animations: GPU-composited on modern browsers (treated as `opacity`-level cheapness by the compositor). Fine for all reveal animations.
- Variable font weight animation: this triggers text re-render and layout potentially. Test carefully. If it causes jank, replace with an opacity-fade from a pre-set light weight to the bold weight (simpler, same effect at a distance).
- Gallery card flip (`rotateY`): each card should have `will-change: transform` applied only during active flip animation and cleared immediately after via `clearProps: 'willChange'`.
- Horizontal scroll section: the track (`services-track`) needs `will-change: transform` during the pinned section and cleared on unpin.
- Total JS budget: with DrawSVG and variable font tweens added, audit bundle size. Consider lazy-importing GSAP plugins: `const { DrawSVGPlugin } = await import('gsap/DrawSVGPlugin')`.

---

## E. INSPIRATION REFERENCE POINTS

**For the silhouette-to-life effect:** Study how Apple reveals products — they use similar "form-in-darkness" introductions where a product is lit dramatically from darkness. The technical approach differs (Apple uses 3D renders), but the emotional beat is identical.

**For the horizontal ribbon-untie scroll:** Reference locomotive.ca's horizontal scroll sections. The ribbon-untie is unique to this site — nobody has done this in the event space.

**For the envelope process steps:** Reference sites like resn.co.nz or activetheory.net for how physical metaphors are implemented in scroll storytelling. The envelope opening is achievable without 3D modeling via CSS `perspective` + `rotateX`.

**For the stacked gallery flip:** Reference Obys Agency's portfolio format — card stacks with page-flip transitions appear in several of their SOTD-winning builds. The flash-of-light at the midpoint of the flip is a specifically GSAP-achievable version of this.

**For the loader curtain split:** Reference Epicurrence.com's site reveal, and Zach Leatherman's (CSS-Tricks era) split-screen entry animations. The curtain split is a classic theatrical device done rarely in web — most sites just fade.

**For the variable font heading animation:** Reference the Fontsmith or Monotype specimen pages where variable font axes are demonstrated. Applied to an event site, this is entirely unexpected.

---

## F. IMPLEMENTATION PRIORITY ORDER

If implementing incrementally, do in this order (highest impact first):

**PHASE 1 — COMPLETED (2026-03-11):**
1. ✅ **Palette inversion (dark-dominant)** — Done. `--noir`, `--noir-light`, `--noir-mid`, `--champagne`, `--champagne-muted` added to :root. body bg → `var(--noir)`. All section backgrounds, text colors, nav, buttons, forms, cards fully inverted to dark-noir-dominant. About, Process, FAQ, Testimonials, Gallery, Marquee, Footer, mobile menu all updated.
2. ✅ **Loader curtain split** — Done. Two `.loader-curtain` panels (top/bottom) added to Loader.tsx. Exit animation: content fades → both curtains split with `yPercent: -100 / +100` at `expo.inOut` over 0.85s. `curtainTopRef` and `curtainBottomRef` used for GSAP targeting.
3. ✅ **Gold shimmer on buttons** — Done. `.btn--primary::after` and `.btn--gold::after` shimmer sweep via `background-position` transition. Also revamped `.btn--primary` to gold gradient (was dark-900). Ghost button updated for dark context.
4. ✅ **Variable font weight + blur reveal on hero title** — Done. Hero title now uses `var(--font-elegant)` (Cormorant Garamond) at `clamp(4rem, 11vw, 10rem)`. GSAP animation: `fontWeight: 300 → 700`, `letterSpacing: 0.15em → -0.02em`, `opacity: 0 → 1`, `y: 40% → 0`, `filter: blur(6px) → none`, `expo.out`, stagger 0.15s. `.hero-title-line` `overflow:hidden` removed (not needed for blur-based reveal). Cormorant weights expanded to 300–700 in layout.tsx.
5. ✅ **Section title em gradient** — Done. `.section-title em` now uses gold-to-rose `background-clip: text` gradient treatment.
6. ✅ **Font variable mapping** — Done. `--font-display`, `--font-body`, `--font-elegant` now use `var(--font-playfair)`, `var(--font-inter)`, `var(--font-cormorant)` with the Next.js font variables from layout.tsx.
7. ✅ **Nav scrolled state** — Updated to dark translucent (`rgba(10,5,7,0.94)`) instead of light cream. Logo, links, CTA all stay champagne/gold on dark nav.

**PHASE 2 — COMPLETED (2026-03-12):**
5. ✅ **Services horizontal scroll** — Done. `Services.tsx` fully restructured from 3×2 grid to pinned horizontal scroll. `.services-track` translates via `gsap.to(x)` scrubbed to scroll. 6 `.service-panel` items (85vw wide, 80vh tall) with full-bleed images. Per-panel grayscale→color reveal via `containerAnimation` on individual ScrollTriggers. Content (title/desc) reveals as each panel enters focus. Live "01/06" counter in `.services-panel-counter`. Mobile: panels collapse to near-100vw. `content-visibility: auto` removed from `.services` to prevent pin calculation breakage.
6. ✅ **Gallery card stack reveal** — Done. `Gallery.tsx` restructured to stacked card deck. All 6 cards absolutely stacked (z-index = galleryItems.length - i). Section pins for `(totalCards-1) × 80vh`. Each card (except last) dismissed via scale(0.82) + opacity(0) + alternating rotation/x-drift. Progress dots (`gallery-dot`) toggle `.is-active` class as cards flip. `content-visibility: auto` also removed from `.gallery`.
7. ✅ **Gold diamond section dividers** — Done. `<SectionDivider>` component added to `page.tsx` between every major section pair. CSS: flex row with `::before`/`::after` pseudo-element gradient lines + `.section-divider-icon` (7px square, rotate 45deg, gold with glow shadow).
8. ✅ **Scroll progress gradient shift** — Already implemented in Phase 1 (ScrollProgress.tsx had the gold→rose→plum shift logic). No changes needed.

**PHASE 3 — IN PROGRESS:**
9. ✅ **Silhouette curtain panels (hero)** — Done (2026-03-12). Two `.hero-silhouette--left` and `.hero-silhouette--right` noir panels added inside `.hero-bg` at z-index:3. Both use `clip-path: polygon()` with organic S-curve wavy inner edges — the left and right polygon points interlock like puzzle pieces leaving a ~4% centre gap "keyhole peek" of the hero photo. GSAP ScrollTrigger scrubs `xPercent: -105` (left) and `xPercent: 105` (right) with `scrub: 1.5` from `top top` to `80% top`. `.hero-content` bumped to z-index:4. Hidden on mobile (<768px) and `prefers-reduced-motion`. The approach uses solid-panel clip-path, not SVG mask — simpler, cross-browser, zero paint per frame (only transform during scrub).
10. **Envelope process steps** — 4 hours. Satisfying but more contained.
11. **Wax seal FAQ** — 2 hours. Delightful detail.
12. **Contact submit bow-ties animation** — 4 hours. The big payoff moment.
13. ✅ **SVG ribbon bow section dividers** — Done (2026-03-12). New `SectionDivider.tsx` component created at `/components/SectionDivider.tsx`. Renders an inline SVG bow (viewBox 0 0 240 90) with: two closed cubic-bezier loop petals (left/right, mirrored across x=120), a solid gold knot circle with halo ring, two open cubic-bezier ribbon tails flowing downward, and subtle inner crease highlight lines for dimensionality. Three-layer GSAP entrance: (1) whole wrapper scale+fade back.out(2.4), (2) loop petals stagger scale back.out(3) from knot centre, (3) tails strokeDashoffset draw-in power3.out. All ScrollTrigger once:true (self-destroys after firing). Lazy-imported in page.tsx. CSS in `.section-divider--bow` block; old diamond variant preserved as `.section-divider--diamond` for reference.
14. **Footer corner flourishes** — 1 hour. Small but perfect finish.

---

## G. SECTIONS TO KEEP MOSTLY INTACT

- **Navbar**: structure is fine. Visual treatment (dark glass, gold logo) fits the new palette.
- **Marquee**: gold ribbon treatment is an upgrade, not a full rebuild.
- **Budget Calculator**: the card-on-dark visual treatment is the main change. Core interaction logic is solid.
- **Testimonials**: the stacked-notes visual treatment replaces the carousel but reuses goTo() logic.
- **Footer**: structure kept entirely. Visual upgrades only (corner flourishes, vertical watermark).

---

## SUMMARY PITCH

The current site is a polished, well-animated website that looks like many high-quality wedding/event sites. The revamp transforms it into something nobody has done before: a site where the entire vocabulary of event planning — ribbons, bows, unwrapping, revealing, gifting — is built directly into the scroll experience. Every transition is a product of the metaphor. Every animation serves the brand narrative. Visitors do not experience a website. They experience an event being planned for them.

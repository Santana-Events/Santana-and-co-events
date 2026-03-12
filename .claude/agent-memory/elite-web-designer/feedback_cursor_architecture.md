---
name: Custom cursor architecture — single JS position source
description: Cursor dot/ring must share one JS position; trailing effect must come from CSS transition only, not independent JS lerp
type: feedback
---

The custom cursor previously used independent JS lerp positions for the dot (lerp=1, instant) and ring (lerp=0.45, trailing). This caused hundreds-of-pixels of drift during fast mouse sweeps over nav links and interactive elements.

**Why:** Accumulated lerp lag is unbounded — each frame the ring is 55% of the remaining distance behind, and on fast sweeps that remaining distance keeps growing faster than the lerp closes it.

**How to apply:** If cursor animation is ever revisited:
- JS sets BOTH dot and ring to the exact same `transform` string on every rAF tick (single source of truth, no separate ringX/ringY state)
- The ring's trailing luxury feel comes from `transition: transform 70ms ease-out` in CSS only
- Hover state uses CSS `scale` property (separate from `transform`) so it never interferes with the JS-driven translate
- Dot has NO transform transition — it snaps instantly to act as the precise anchor
- Maximum drift with this approach is ~10–15px (distance mouse travels in 70ms) vs the previous 200–400px

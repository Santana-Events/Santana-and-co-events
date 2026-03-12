'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!cursor || !dot || !ring) return;

    // Hide on touch/mobile — no hover support
    if (!window.matchMedia('(hover: hover)').matches) {
      cursor.style.display = 'none';
      return;
    }

    // Activate custom cursor — hides system cursor via CSS
    document.body.classList.add('cursor-active');

    let mouseX = 0, mouseY = 0;
    let animFrameId: number;
    // Dirty flag: only run the rAF loop while the mouse is moving.
    // Prevents 60–120fps CPU burn when the cursor is stationary.
    let isMoving = false;
    let stillTimer: ReturnType<typeof setTimeout> | undefined;

    // --- Architecture change ---
    // Previously: dot and ring each had independent JS lerp positions (dotX/dotY,
    // ringX/ringY). With lerp(0.45), the ring still fell 200–400px behind during
    // fast sweeps because the lag compounds across frames.
    //
    // New approach: JS moves both elements to the *exact same* pixel position on
    // every frame (single source of truth). The ring's trailing "luxury" feel
    // comes entirely from a CSS transition on its `transform` property — a
    // 60–80ms ease-out delay applied by the browser's compositor. This gives a
    // maximum drift of only a few pixels (the distance covered in 60–80ms at
    // typical mouse speed) rather than hundreds of pixels of accumulated lerp lag.
    //
    // Hover scaling uses CSS `scale` (a separate property from `transform`) so
    // the scale transition and the translate transition never interact or cause
    // positional drift.

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isMoving) {
        isMoving = true;
        animFrameId = requestAnimationFrame(animateCursor);
      }
      // Mark idle after 150ms of no movement — lets rAF loop stop
      clearTimeout(stillTimer);
      stillTimer = setTimeout(() => { isMoving = false; }, 150);
    };

    document.addEventListener('mousemove', onMouseMove);

    // Move the CONTAINER to the mouse position. Dot and ring are centered
    // within it via top/left offsets in CSS. This way CSS `scale` on the
    // ring only affects its visual size, never its position — because
    // scale and translate live on different elements.
    function animateCursor() {
      if (cursor) cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

      if (isMoving) {
        animFrameId = requestAnimationFrame(animateCursor);
      }
    }

    // Kick off at first render so both elements start at 0,0 (off-screen
    // top-left, invisible until the first real mousemove)
    animFrameId = requestAnimationFrame(animateCursor);

    // Cursor state changes on interactive elements
    const addHoverListeners = () => {
      const hoverEls = document.querySelectorAll(
        'a, button, .service-card, .gallery-item, .faq-question, .calc-checkbox, .calc-slider, .carousel-btn, .calc-select'
      );
      const textEls = document.querySelectorAll('p, h1, h2, h3, blockquote');

      hoverEls.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor--hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--hover'));
      });

      textEls.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor--text'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor--text'));
      });
    };

    // Small delay to let the DOM render fully
    const timer = setTimeout(addHoverListeners, 500);

    // Hide cursor when leaving / entering window
    const onMouseLeave = () => { cursor.style.opacity = '0'; };
    const onMouseEnter = () => { cursor.style.opacity = '1'; };
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      cancelAnimationFrame(animFrameId);
      clearTimeout(timer);
      clearTimeout(stillTimer);
      document.body.classList.remove('cursor-active');
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  return (
    <div className="cursor" id="cursor" ref={cursorRef}>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </div>
  );
}

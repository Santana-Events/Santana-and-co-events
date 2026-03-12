'use client';

import { useEffect, useRef } from 'react';

const items = [
  'Weddings', 'Quinceañeras', 'Birthdays', 'Family Gatherings',
  'Corporate Events', 'Baby Showers', 'Anniversaries', 'Graduations',
];

type MarqueeNode = { type: 'text'; text: string; key: string } | { type: 'dot'; key: string };

function buildNodes(): MarqueeNode[] {
  const nodes: MarqueeNode[] = [];
  // Two copies for seamless looping
  for (let copy = 0; copy < 2; copy++) {
    items.forEach((item, i) => {
      nodes.push({ type: 'text', text: item, key: `text-${copy}-${i}` });
      nodes.push({ type: 'dot', key: `dot-${copy}-${i}` });
    });
  }
  return nodes;
}

const nodes = buildNodes();

export default function Marquee() {
  const stripRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track) return;

    // Gate marquee animation to viewport — paused by default (CSS), resumed
    // only when visible. Saves GPU compositor work during scroll through other sections.
    const viewportObserver = new IntersectionObserver(
      ([entry]) => {
        strip.classList.toggle('is-visible', entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    viewportObserver.observe(strip);

    // Pause on hover — pause via inline style (overrides the CSS class)
    const onEnter = () => { track.style.animationPlayState = 'paused'; };
    const onLeave = () => { track.style.animationPlayState = ''; }; // fall back to CSS class

    track.addEventListener('mouseenter', onEnter);
    track.addEventListener('mouseleave', onLeave);

    return () => {
      viewportObserver.disconnect();
      track.removeEventListener('mouseenter', onEnter);
      track.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div className="marquee-strip" ref={stripRef} aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        <div className="marquee-content">
          {nodes.map(node =>
            node.type === 'text'
              ? <span key={node.key}>{node.text}</span>
              : <span key={node.key} className="marquee-dot">✦</span>
          )}
        </div>
      </div>
    </div>
  );
}

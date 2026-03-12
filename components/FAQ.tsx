'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'For weddings and quinceañeras, we recommend booking 6–12 months in advance. For smaller events like birthdays or showers, 2–3 months is usually enough. However, we do take last-minute bookings when our schedule allows — just reach out!',
  },
  {
    q: "What's your minimum budget?",
    a: "Every event is different. We work with budgets starting from $1,500 for smaller gatherings, and can scale to any size. Our philosophy is that your budget is a tool, not a barrier — we'll make the most of every dollar you have.",
  },
  {
    q: 'Do you handle vendor coordination?',
    a: 'Absolutely. We have a trusted network of caterers, photographers, florists, DJs, and venues. We handle all vendor communication, contracts, and day-of coordination so you can relax and enjoy your event.',
  },
  {
    q: 'Are you available on weekends?',
    a: "Yes! Most events happen on weekends and we're fully available. We're also available for weekday events, holiday events, and pretty much any time you need us. Celebrating has no off days!",
  },
  {
    q: 'What areas do you serve?',
    a: 'We primarily serve the local area and surrounding cities. For destination events or events beyond our usual area, we love to travel! Travel fees may apply — contact us to discuss your location.',
  },
  {
    q: 'What happens if something goes wrong on the day?',
    a: "We handle it — and you'll likely never even know it happened. With 12+ years of experience, we have contingency plans for everything. Our job is to ensure your event is perfect, no matter what unfolds behind the scenes.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // FAQ answer reveal: wax seal cracks, flap lifts, content slides up.
    const faqItems = document.querySelectorAll<HTMLDetailsElement>('.faq-item');
    const toggleHandlers: Array<() => void> = [];
    faqItems.forEach(item => {
      const handler = () => {
        if (item.open && !prefersReducedMotion) {
          // Wax seal crack animation
          const seal = item.querySelector<HTMLElement>('.faq-seal');
          if (seal) {
            gsap.to(seal, {
              scale: 1.3,
              opacity: 0,
              rotation: 15,
              duration: 0.4,
              ease: 'power3.in',
              clearProps: 'all',
            });
          }

          // Envelope flap lifts — the summary border acts as the fold line
          const answerWrap = item.querySelector<HTMLElement>('.faq-answer');
          if (answerWrap) {
            gsap.from(answerWrap, {
              height: 0,
              opacity: 0,
              duration: 0.5,
              ease: 'power3.out',
              clearProps: 'height',
            });
          }

          // Answer text slides out like a letter
          const answerText = item.querySelector<HTMLElement>('.faq-answer-inner');
          if (answerText) {
            gsap.from(answerText, {
              y: 16,
              opacity: 0,
              filter: 'blur(3px)',
              duration: 0.5,
              delay: 0.1,
              ease: 'power3.out',
              clearProps: 'all',
            });
          }
        } else if (!item.open && !prefersReducedMotion) {
          // Reset seal for next open
          const seal = item.querySelector<HTMLElement>('.faq-seal');
          if (seal) {
            gsap.set(seal, { scale: 1, opacity: 1, rotation: 0 });
          }
        }
      };
      item.addEventListener('toggle', handler);
      toggleHandlers.push(handler);
    });

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header: staggered with varied motion for depth
      gsap.from('.faq-header > *', {
        y: 36,
        opacity: 0,
        filter: 'blur(4px)',
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.1,
        clearProps: 'filter',
        scrollTrigger: { trigger: '.faq', start: 'top 75%', fastScrollEnd: true },
      });

      // FAQ items: alternating x-offsets (odd from left, even from right).
      const faqItemEls = document.querySelectorAll<HTMLElement>('.faq-item');
      faqItemEls.forEach((item, i) => {
        gsap.from(item, {
          x: i % 2 === 0 ? -20 : 20,
          y: 12,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: { trigger: '.faq-list', start: 'top 80%', fastScrollEnd: true },
          delay: i * 0.07,
        });
      });

      // Wax seals: staggered stamp-in after items appear
      const seals = document.querySelectorAll<HTMLElement>('.faq-seal');
      seals.forEach((seal, i) => {
        gsap.from(seal, {
          scale: 0,
          rotation: -30,
          opacity: 0,
          duration: 0.5,
          ease: 'back.out(3)',
          clearProps: 'all',
          scrollTrigger: { trigger: '.faq-list', start: 'top 80%', fastScrollEnd: true },
          delay: 0.3 + i * 0.06,
        });
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      faqItems.forEach((item, i) => {
        item.removeEventListener('toggle', toggleHandlers[i]);
      });
    };
  }, []);

  return (
    <section className="faq" id="faq" ref={sectionRef} aria-label="Frequently asked questions">
      <div className="container">
        <div className="faq-grid">

          <div className="faq-header">
            <div className="section-eyebrow">
              <span className="eyebrow-dot" />
              <span>Got Questions?</span>
            </div>
            <h2 className="section-title">
              Everything<br />you need<br /><em>to know.</em>
            </h2>
            <p className="section-subtitle">
              Can&apos;t find your answer? Reach out — we love to talk events.
            </p>
            <a href="#contact" className="btn btn--primary">Ask Us</a>
          </div>

          <div className="faq-list">
            {faqs.map((faq, i) => (
              <details key={i} className="faq-item faq-envelope">
                <summary className="faq-question">
                  <span className="faq-question-text">{faq.q}</span>
                  <span className="faq-seal" aria-hidden="true">
                    {/* Wax seal SVG — a circle with an ornamental S monogram */}
                    <svg className="faq-seal-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="14" fill="var(--rose-500)" opacity="0.85" />
                      <circle cx="16" cy="16" r="14" stroke="var(--rose-400)" strokeWidth="0.8" fill="none" opacity="0.5" />
                      {/* Wavy edge — simulates wax drip */}
                      <circle cx="16" cy="16" r="12" stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" fill="none" />
                      {/* S monogram */}
                      <text
                        x="16"
                        y="21"
                        textAnchor="middle"
                        fontFamily="var(--font-elegant)"
                        fontSize="14"
                        fontWeight="700"
                        fontStyle="italic"
                        fill="rgba(255,255,255,0.9)"
                      >
                        S
                      </text>
                    </svg>
                  </span>
                </summary>
                <div className="faq-answer">
                  <div className="faq-answer-inner">
                    <p>{faq.a}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

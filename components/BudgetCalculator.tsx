'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const basePrices: Record<string, number> = {
  birthday: 1500,
  quinceanera: 4000,
  wedding: 5000,
  corporate: 3000,
  family: 2000,
  baby: 1200,
  graduation: 1000,
  anniversary: 1800,
};

const addonCosts: Record<string, number> = {
  catering: 800,
  decor: 400,
  photography: 600,
  entertainment: 500,
};

export default function BudgetCalculator() {
  const sectionRef = useRef<HTMLElement>(null);
  const estimateRef = useRef<HTMLSpanElement>(null);
  const [eventType, setEventType] = useState('birthday');
  const [guestCount, setGuestCount] = useState(75);
  const [addons, setAddons] = useState<Record<string, boolean>>({
    catering: false,
    decor: true,
    photography: false,
    entertainment: false,
  });

  const calculateEstimate = useCallback(() => {
    const base = basePrices[eventType] || 1500;
    const guestMultiplier = 1 + (guestCount - 10) * 0.008;
    const addonTotal = Object.entries(addons).reduce((sum, [key, checked]) => {
      return checked ? sum + (addonCosts[key] || 0) : sum;
    }, 0);
    return Math.round((base * guestMultiplier + addonTotal) / 100) * 100;
  }, [eventType, guestCount, addons]);

  // Animate the number when it changes
  useEffect(() => {
    const el = estimateRef.current;
    if (!el) return;

    const target = calculateEstimate();
    const current = parseInt(el.textContent?.replace(/,/g, '') || '0');

    gsap.to({ val: current }, {
      val: target,
      duration: 0.6,
      ease: 'power2.out',
      onUpdate: function () {
        if (el) {
          el.textContent = Math.round(this.targets()[0].val).toLocaleString();
        }
      },
    });
  }, [calculateEstimate]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.calculator-content > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.calculator',
          start: 'top 75%',
          fastScrollEnd: true,
        },
      });

      gsap.from('.calculator-form', {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.calculator',
          start: 'top 70%',
          fastScrollEnd: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="calculator" id="calculator" ref={sectionRef} aria-label="Budget estimator">
      <div className="calculator-bg" />
      <div className="container">
        <div className="calculator-inner">
          <div className="calculator-content">
            <div className="section-eyebrow section-eyebrow--light">
              <span className="eyebrow-dot" />
              <span>Budget Estimator</span>
            </div>
            <h2 className="section-title section-title--light">
              What&apos;s your<br /><em>celebration</em> vision?
            </h2>
            <p className="section-subtitle section-subtitle--light">
              Get an instant estimate. No commitment, just a starting point for our conversation.
            </p>

            <div className="estimate-display">
              <span className="estimate-label">Estimated Starting From</span>
              <div className="estimate-price">
                <span className="estimate-currency">$</span>
                <span className="estimate-amount" ref={estimateRef} id="estimateAmount">
                  {calculateEstimate().toLocaleString()}
                </span>
              </div>
              <span className="estimate-note">Final quote customized to your exact vision</span>
            </div>
          </div>

          <div className="calculator-form">
            <div className="calc-field">
              <label className="calc-label" htmlFor="eventType">Event Type</label>
              <div className="calc-select-wrap">
                <select
                  className="calc-select"
                  id="eventType"
                  name="eventType"
                  value={eventType}
                  onChange={e => setEventType(e.target.value)}
                >
                  <option value="birthday">Birthday Party</option>
                  <option value="quinceanera">Quinceañera</option>
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="family">Family Gathering</option>
                  <option value="baby">Baby Shower</option>
                  <option value="graduation">Graduation</option>
                  <option value="anniversary">Anniversary</option>
                </select>
                <span className="calc-select-arrow" aria-hidden="true">↓</span>
              </div>
            </div>

            <div className="calc-field">
              <label className="calc-label" htmlFor="guestCount">Number of Guests</label>
              <div className="calc-slider-wrap">
                <input
                  type="range"
                  className="calc-slider"
                  id="guestCount"
                  name="guestCount"
                  min={10}
                  max={500}
                  value={guestCount}
                  step={5}
                  aria-valuetext={`${guestCount} guests`}
                  onChange={e => setGuestCount(parseInt(e.target.value))}
                />
                <div className="calc-slider-value">
                  <span id="guestCountDisplay">{guestCount}</span> guests
                </div>
              </div>
            </div>

            <div className="calc-field">
              <label className="calc-label">Add-Ons</label>
              <div className="calc-checkboxes">
                {[
                  { id: 'catering', label: 'Catering' },
                  { id: 'decor', label: 'Décor & Florals' },
                  { id: 'photography', label: 'Photography' },
                  { id: 'entertainment', label: 'Entertainment / DJ' },
                ].map(addon => (
                  <label key={addon.id} className="calc-checkbox">
                    <input
                      type="checkbox"
                      name={addon.id}
                      value={addon.id}
                      checked={addons[addon.id]}
                      onChange={e => setAddons(prev => ({ ...prev, [addon.id]: e.target.checked }))}
                    />
                    <span className="checkbox-custom" aria-hidden="true" />
                    <span>{addon.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <a href="#contact" className="btn btn--gold btn--full">
              <span className="btn-text">Get My Full Quote</span>
              <span className="btn-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

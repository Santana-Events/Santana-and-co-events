'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/*
  Footer corner flourish — an ornamental SVG swirl drawn via
  stroke-dashoffset as the footer scrolls into view.
  Four instances (one per corner, rotated via CSS transforms).
*/
function CornerFlourish({ className }: { className: string }) {
  return (
    <svg
      className={`footer-flourish ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Main spiral swirl — starts tight, opens outward */}
      <path
        className="flourish-stroke"
        d="M 8 8 C 8 60, 60 60, 60 32 C 60 16, 40 8, 24 20 C 12 30, 20 48, 36 48 C 48 48, 52 36, 44 28"
        stroke="var(--gold-400)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="260"
        strokeDashoffset="0"
        opacity="0.3"
      />
      {/* Short accent curl branching off */}
      <path
        className="flourish-stroke flourish-accent"
        d="M 36 48 C 52 56, 68 44, 56 28"
        stroke="var(--gold-400)"
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="80"
        strokeDashoffset="0"
        opacity="0.2"
      />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Corner flourish stroke-draw — the signature footer entrance
      gsap.from('.flourish-stroke', {
        strokeDashoffset: 260,
        duration: 1.8,
        ease: 'power2.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.footer', start: 'top 90%', once: true, fastScrollEnd: true },
      });
      gsap.from('.flourish-accent', {
        strokeDashoffset: 80,
        duration: 1.2,
        delay: 0.6,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.footer', start: 'top 90%', once: true, fastScrollEnd: true },
      });

      // Brand column: wipes up from bottom with blur
      gsap.from('.footer-brand', {
        y: 50,
        opacity: 0,
        filter: 'blur(6px)',
        duration: 0.9,
        ease: 'expo.out',
        clearProps: 'filter',
        scrollTrigger: { trigger: '.footer', start: 'top 88%', fastScrollEnd: true },
      });

      // Nav columns: each slides in with progressive delay — creates a wave
      const navCols = document.querySelectorAll<HTMLElement>('.footer-nav-col');
      navCols.forEach((col, i) => {
        gsap.from(col, {
          y: 40,
          opacity: 0,
          duration: 0.75,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.footer', start: 'top 88%', fastScrollEnd: true },
          delay: 0.1 + i * 0.1,
        });
      });

      // Footer nav links: cascade in with a slight x-offset
      gsap.from('.footer-nav a', {
        x: -12,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.03,
        delay: 0.3,
        scrollTrigger: { trigger: '.footer-nav', start: 'top 90%', fastScrollEnd: true },
      });

      // Social icons: scale-pop in with spring
      const socialLinks = document.querySelectorAll<HTMLElement>('.footer-social .social-link--sm');
      socialLinks.forEach((link, i) => {
        gsap.from(link, {
          scale: 0,
          rotation: i % 2 === 0 ? 15 : -15,
          opacity: 0,
          duration: 0.5,
          ease: 'back.out(2.5)',
          clearProps: 'rotation,scale',
          scrollTrigger: { trigger: '.footer', start: 'top 88%', fastScrollEnd: true },
          delay: 0.4 + i * 0.08,
        });
      });

      // Footer bottom: slides up last
      gsap.from('.footer-bottom-inner > *', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.footer-bottom', start: 'top 95%', fastScrollEnd: true },
      });

      // Divider line between footer-top and footer-bottom: scaleX draw
      gsap.from('.footer-divider-line', {
        scaleX: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.footer-bottom', start: 'top 95%', fastScrollEnd: true },
      });
    }, footerRef);

    // Social icon hover rotations
    const socialIconCleanups: Array<() => void> = [];
    if (window.matchMedia('(hover: hover)').matches) {
      const socialLinks = document.querySelectorAll<HTMLElement>('.footer-social .social-link--sm');
      socialLinks.forEach((link, i) => {
        const hoverRot = [12, -12];
        const onEnter = () => {
          gsap.to(link, { rotation: hoverRot[i % 2], scale: 1.1, duration: 0.3, ease: 'back.out(2)' });
        };
        const onLeave = () => {
          gsap.to(link, { rotation: 0, scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)', clearProps: 'rotation,scale' });
        };
        link.addEventListener('mouseenter', onEnter);
        link.addEventListener('mouseleave', onLeave);
        socialIconCleanups.push(() => {
          link.removeEventListener('mouseenter', onEnter);
          link.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      ctx.revert();
      socialIconCleanups.forEach(fn => fn());
    };
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" ref={footerRef} role="contentinfo">
      {/* Corner flourishes — decorative SVG swirls at each corner */}
      <CornerFlourish className="footer-flourish--tl" />
      <CornerFlourish className="footer-flourish--tr" />
      <CornerFlourish className="footer-flourish--bl" />
      <CornerFlourish className="footer-flourish--br" />

      <div className="footer-top">
        <div className="container">
          <div className="footer-inner">

            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-text">Santana &amp; Co.</span>
                <span className="logo-accent">Events</span>
              </div>
              <p className="footer-tagline">
                Planning events with heart,<br />tailored to your budget.
              </p>
              <div className="footer-social">
                <a href="#" className="social-link social-link--sm" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#" className="social-link social-link--sm" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            <nav className="footer-nav" aria-label="Footer navigation">
              <div className="footer-nav-col">
                <h3 className="footer-nav-title">Services</h3>
                <ul role="list">
                  <li><a href="#services">Weddings</a></li>
                  <li><a href="#services">Quinceañeras</a></li>
                  <li><a href="#services">Birthdays</a></li>
                  <li><a href="#services">Corporate Events</a></li>
                  <li><a href="#services">Family Gatherings</a></li>
                </ul>
              </div>
              <div className="footer-nav-col">
                <h3 className="footer-nav-title">Company</h3>
                <ul role="list">
                  <li><a href="#about">About Us</a></li>
                  <li><a href="#process">How It Works</a></li>
                  <li><a href="#gallery">Gallery</a></li>
                  <li><a href="#testimonials">Testimonials</a></li>
                  <li><a href="#faq">FAQ</a></li>
                </ul>
              </div>
              <div className="footer-nav-col">
                <h3 className="footer-nav-title">Contact</h3>
                <ul role="list">
                  <li><a href="#contact">Book an Event</a></li>
                  <li><a href="tel:+15551234567">(555) 123-4567</a></li>
                  <li><a href="mailto:hello@santanacoevents.com">hello@santanacoevents.com</a></li>
                </ul>
              </div>
            </nav>

          </div>
        </div>
      </div>

      {/* Animated divider line between top and bottom footer */}
      <div className="footer-divider-line" aria-hidden="true" />

      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copy">
              &copy; {currentYear} Santana &amp; Co. Events. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-watermark" aria-hidden="true">Santana & Co.</div>
    </footer>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const isOpenRef = useRef(false);

  useEffect(() => {
    const nav = navRef.current;
    const toggle = toggleRef.current;
    const mobileMenu = mobileMenuRef.current;
    if (!nav) return;

    // Scroll state — add/remove scrolled class
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 80,
        onEnter: () => nav.classList.add('nav--scrolled'),
        onLeaveBack: () => nav.classList.remove('nav--scrolled'),
      });
    });

    // Mobile hamburger toggle
    const openMenu = () => {
      if (!toggle || !mobileMenu) return;
      isOpenRef.current = true;
      mobileMenu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';

      const spans = toggle.querySelectorAll('span');
      gsap.to(spans[0], { y: 7, rotate: 45, duration: 0.3, ease: 'power2.out' });
      gsap.to(spans[1], { opacity: 0, duration: 0.15 });
      gsap.to(spans[2], { y: -7, rotate: -45, duration: 0.3, ease: 'power2.out' });
    };

    const closeMenu = () => {
      if (!toggle || !mobileMenu) return;
      isOpenRef.current = false;
      mobileMenu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';

      const spans = toggle.querySelectorAll('span');
      gsap.to(spans[0], { y: 0, rotate: 0, duration: 0.3, ease: 'power2.out' });
      gsap.to(spans[1], { opacity: 1, duration: 0.25, delay: 0.05 });
      gsap.to(spans[2], { y: 0, rotate: 0, duration: 0.3, ease: 'power2.out' });
    };

    const handleToggleClick = () => {
      isOpenRef.current ? closeMenu() : openMenu();
    };

    toggle?.addEventListener('click', handleToggleClick);

    // Close on mobile link click
    const mobileLinks = mobileMenu?.querySelectorAll('.mobile-nav-link');
    mobileLinks?.forEach(link => link.addEventListener('click', closeMenu));

    // Close on Escape key
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpenRef.current) closeMenu();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      ctx.revert();
      toggle?.removeEventListener('click', handleToggleClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <nav className="nav" id="nav" ref={navRef} role="navigation" aria-label="Main navigation">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo" aria-label="Santana & Co. Events home">
            <span className="logo-text">Santana &amp; Co.</span>
            <span className="logo-accent">Events</span>
          </a>
          <button
            className="nav-toggle"
            id="navToggle"
            ref={toggleRef}
            aria-label="Toggle menu"
            aria-expanded="false"
          >
            <span />
            <span />
            <span />
          </button>
          <ul className="nav-links" role="list">
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#process" className="nav-link">Process</a></li>
            <li><a href="#gallery" className="nav-link">Gallery</a></li>
            <li><a href="#testimonials" className="nav-link">Stories</a></li>
            <li><a href="#contact" className="nav-link nav-link--cta">Book Now</a></li>
          </ul>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className="mobile-menu"
        id="mobileMenu"
        ref={mobileMenuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="mobile-menu-inner">
          <ul className="mobile-nav-links" role="list">
            <li><a href="#about" className="mobile-nav-link">About</a></li>
            <li><a href="#services" className="mobile-nav-link">Services</a></li>
            <li><a href="#process" className="mobile-nav-link">Process</a></li>
            <li><a href="#gallery" className="mobile-nav-link">Gallery</a></li>
            <li><a href="#testimonials" className="mobile-nav-link">Stories</a></li>
            <li><a href="#contact" className="mobile-nav-link">Book Now</a></li>
          </ul>
          <div className="mobile-menu-footer">
            <p>Creating unforgettable moments<br />for families everywhere.</p>
          </div>
        </div>
      </div>
    </>
  );
}

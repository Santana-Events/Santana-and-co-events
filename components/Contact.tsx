'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  budgetRange: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  budgetRange: '',
  message: '',
};

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Info side: staggered elements wipe in from left with blur
      const infoEls = document.querySelectorAll<HTMLElement>('.contact-info > *');
      infoEls.forEach((el, i) => {
        gsap.from(el, {
          x: -48,
          opacity: 0,
          filter: 'blur(6px)',
          duration: 0.85,
          delay: i * 0.09,
          ease: 'expo.out',
          clearProps: 'filter',
          scrollTrigger: { trigger: '.contact', start: 'top 72%', fastScrollEnd: true },
        });
      });

      // Form: clip-path wipe from left to right — like an envelope opening
      gsap.from('.contact-form', {
        clipPath: 'inset(0 100% 0 0)',
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        clearProps: 'clipPath',
        scrollTrigger: { trigger: '.contact', start: 'top 72%', fastScrollEnd: true },
      });

      // Form fields: stagger reveal after form container wipes in
      gsap.from('.form-field, .form-row', {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.06,
        delay: 0.4,
        scrollTrigger: { trigger: '.contact-form', start: 'top 80%', fastScrollEnd: true },
      });

      // Submit button: scale-spring in
      gsap.from('.btn--full', {
        scale: 0.88,
        opacity: 0,
        duration: 0.7,
        ease: 'back.out(2)',
        clearProps: 'scale',
        delay: 0.85,
        scrollTrigger: { trigger: '.contact-form', start: 'top 80%', fastScrollEnd: true },
      });

      // Background parallax — scrub keeps it compositor-friendly
      gsap.to('.contact-bg-img', {
        yPercent: 20, ease: 'none',
        scrollTrigger: {
          trigger: '.contact',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          fastScrollEnd: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validateField = (name: string, value: string): string => {
    if (!value.trim()) {
      const labels: Record<string, string> = {
        firstName: 'First name', lastName: 'Last name', email: 'Email address',
      };
      if (labels[name]) return `${labels[name]} is required.`;
    }
    if (name === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    // Subtle scale-up with spring — the field "breathes" when you click it
    gsap.to(e.target, {
      scale: 1.015,
      duration: 0.25,
      ease: 'back.out(2)',
    });
    // Animate the parent label down slightly for floating-label feel
    const label = e.target.closest('.form-field')?.querySelector('.form-label');
    if (label) {
      gsap.to(label, {
        color: 'rgba(201, 168, 76, 0.8)',
        letterSpacing: '0.12em',
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    gsap.to(e.target, {
      scale: 1,
      duration: 0.3,
      ease: 'power3.out',
      clearProps: 'scale',
    });
    const label = e.target.closest('.form-field')?.querySelector('.form-label');
    if (label) {
      gsap.to(label, {
        color: 'rgba(253,248,243,0.5)',
        letterSpacing: '0.1em',
        duration: 0.25,
        ease: 'power2.out',
        clearProps: 'color,letterSpacing',
      });
    }
  };

  const shakeField = (el: HTMLElement) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    gsap.to(el, {
      keyframes: [
        { x: -6 }, { x: 6 }, { x: -4 }, { x: 4 }, { x: 0 },
      ],
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email'];
    const newErrors: FormErrors = {};
    let isValid = true;

    requiredFields.forEach(field => {
      const error = validateField(field, formData[field as keyof FormData]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
        // Shake the errored field
        const el = formRef.current?.querySelector(`[name="${field}"]`) as HTMLElement;
        if (el) shakeField(el);
      }
    });

    setErrors(newErrors);
    if (!isValid) return;

    // Submit animation
    const btn = submitBtnRef.current;
    const btnTextEl = btn?.querySelector('.btn-text');
    if (btnTextEl) btnTextEl.textContent = 'Sending...';
    if (btn) btn.disabled = true;
    setIsSubmitting(true);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && btn) {
      // Satisfying press: squish down then spring back with elastic overshoot
      gsap.to(btn, {
        scaleX: 0.96,
        scaleY: 0.93,
        duration: 0.12,
        ease: 'power3.in',
        yoyo: true,
        repeat: 1,
        clearProps: 'scaleX,scaleY',
      });
    }

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        // First: form fades to ghost state — visually "disappears" before success appears
        if (!prefersReducedMotion && formRef.current) {
          gsap.to(formRef.current, {
            opacity: 0.3,
            scale: 0.98,
            duration: 0.4,
            ease: 'power2.in',
          });
        }

        // Small delay so the fade-out is perceptible before the state switch
        await new Promise(resolve => setTimeout(resolve, 380));

        setIsSuccess(true);

        // Success overlay: bow ties around the success circle, then text cascades in.
        if (!prefersReducedMotion && successRef.current) {
          const tl = gsap.timeline();

          // Container drops in from slight elevation
          tl.from(successRef.current, {
            scale: 0.94,
            opacity: 0,
            y: 20,
            duration: 0.5,
            ease: 'power3.out',
            clearProps: 'scale,y',
          });

          // Gold circle: expands from 0 with elastic overshoot
          const iconEl = successRef.current.querySelector('.success-circle');
          if (iconEl) {
            tl.from(iconEl, {
              scale: 0,
              rotation: -20,
              duration: 0.75,
              ease: 'elastic.out(1, 0.55)',
              clearProps: 'rotation,scale',
            }, '-=0.2');
          }

          // Checkmark draws in after circle settles
          const checkEl = successRef.current.querySelector('.success-check');
          if (checkEl) {
            tl.from(checkEl, {
              scale: 0,
              opacity: 0,
              duration: 0.35,
              ease: 'back.out(2)',
              clearProps: 'scale',
            }, '-=0.3');
          }

          // SVG bow ties itself around the success — loops bloom, tails draw
          const bowLoops = successRef.current.querySelectorAll('.success-bow-loop');
          if (bowLoops.length) {
            tl.from(bowLoops, {
              scale: 0,
              opacity: 0,
              transformOrigin: '50px 20px',
              duration: 0.5,
              ease: 'back.out(3)',
              stagger: 0.1,
            }, '-=0.1');
          }
          const bowTails = successRef.current.querySelectorAll('.success-bow-tail');
          if (bowTails.length) {
            tl.from(bowTails, {
              strokeDashoffset: 60,
              duration: 0.6,
              ease: 'power3.out',
              stagger: 0.08,
            }, '-=0.3');
          }

          // "Your event journey begins!" + body fade-up with blur clear
          const textEls = successRef.current.querySelectorAll('h3, p, button');
          tl.from(textEls, {
            y: 20,
            opacity: 0,
            filter: 'blur(6px)',
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.1,
            clearProps: 'filter',
          }, '-=0.2');
        }
      } else {
        // Re-enable button on error
        if (btn) btn.disabled = false;
        if (btnTextEl) btnTextEl.textContent = 'Send My Vision';
        setIsSubmitting(false);
      }
    } catch {
      if (btn) btn.disabled = false;
      if (btnTextEl) btnTextEl.textContent = 'Send My Vision';
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact" ref={sectionRef} aria-label="Contact and booking">
      <div className="contact-bg">
        <div
          className="contact-bg-img"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=80')" }}
        />
        <div className="contact-bg-overlay" />
      </div>

      <div className="container">
        <div className="contact-inner">

          <div className="contact-info">
            <div className="section-eyebrow section-eyebrow--light">
              <span className="eyebrow-dot" />
              <span>Let&apos;s Create Something</span>
            </div>
            <h2 className="section-title section-title--light">
              Ready to plan<br />your <em>perfect event?</em>
            </h2>
            <p className="section-subtitle section-subtitle--light">
              Tell us about your dream event. We&apos;ll respond within 24 hours with ideas,
              availability, and next steps.
            </p>

            <div className="contact-details">
              <a href="tel:+15551234567" className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M16.72 13.06l-2.32-.27a1.88 1.88 0 00-1.55.54l-1.68 1.68a14.15 14.15 0 01-6.18-6.18l1.69-1.69c.41-.41.6-.98.54-1.55l-.27-2.32A1.88 1.88 0 005.07 1.5H2.92C1.85 1.5 .97 2.38 1.04 3.45c.49 7.72 6.8 14.02 14.51 14.51 1.07.07 1.95-.81 1.95-1.88v-2.14c0-1-.75-1.84-1.78-1.88z" fill="currentColor" />
                  </svg>
                </span>
                <span>(555) 123-4567</span>
              </a>
              <a href="mailto:hello@santanacoevents.com" className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M17 3H3a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm0 2l-7 4.5L3 5h14zm0 10H3V7l7 4.5L17 7v8z" fill="currentColor" />
                  </svg>
                </span>
                <span>hello@santanacoevents.com</span>
              </a>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 1a7 7 0 100 14A7 7 0 0010 1zm0 2a5 5 0 110 10A5 5 0 0110 3zm0 2a3 3 0 100 6 3 3 0 000-6zm7 12H3v-1c0-2.67 4.67-4 7-4s7 1.33 7 4v1z" fill="currentColor" />
                  </svg>
                </span>
                <span>Mon–Sat: 9am – 7pm</span>
              </div>
            </div>

            <div className="contact-social">
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Pinterest">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Enhanced Enquiry Form */}
          {isSuccess ? (
            <div
              ref={successRef}
              className="contact-form contact-form--success"
              role="alert"
              aria-live="polite"
            >
              {/* Gold circle with bow — the elastic spring star of the success sequence */}
              <div className="success-icon-wrap">
                <div className="success-circle">
                  <span className="success-check" aria-hidden="true">✓</span>
                </div>
                {/* Mini bow that ties around the success circle */}
                <svg className="success-bow" viewBox="0 0 100 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path
                    className="success-bow-loop"
                    d="M 50 20 C 40 4, 14 4, 8 16 C 4 24, 20 28, 50 20 Z"
                    stroke="var(--gold-400)"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    fill="rgba(201, 168, 76, 0.08)"
                  />
                  <path
                    className="success-bow-loop"
                    d="M 50 20 C 60 4, 86 4, 92 16 C 96 24, 80 28, 50 20 Z"
                    stroke="var(--gold-400)"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                    fill="rgba(201, 168, 76, 0.08)"
                  />
                  <circle cx="50" cy="20" r="3" fill="var(--gold-500)" opacity="0.7" />
                  <path
                    className="success-bow-tail"
                    d="M 48 22 C 38 32, 28 36, 18 38"
                    stroke="var(--gold-400)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="60"
                    strokeDashoffset="0"
                  />
                  <path
                    className="success-bow-tail"
                    d="M 52 22 C 62 32, 72 36, 82 38"
                    stroke="var(--gold-400)"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="60"
                    strokeDashoffset="0"
                  />
                </svg>
              </div>
              <div className="success-body">
                <h3 className="success-title">Your event journey begins!</h3>
                <p className="success-message">
                  Our team will be in touch within 24 hours to start planning your perfect event. Get ready to celebrate!
                </p>
              </div>
              <button
                className="btn btn--ghost"
                onClick={() => { setIsSuccess(false); setFormData(initialFormData); setIsSubmitting(false); }}
              >
                Submit Another Enquiry
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              id="contactForm"
              ref={formRef}
              noValidate
              onSubmit={handleSubmit}
            >
              {/* Name Row */}
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="firstName">First Name *</label>
                  <input
                    className={`form-input${errors.firstName ? ' is-error' : ''}`}
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Maria"
                    required
                    autoComplete="given-name"
                    value={formData.firstName}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  {errors.firstName && <span className="form-error" role="alert">{errors.firstName}</span>}
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="lastName">Last Name *</label>
                  <input
                    className={`form-input${errors.lastName ? ' is-error' : ''}`}
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Santos"
                    required
                    autoComplete="family-name"
                    value={formData.lastName}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  {errors.lastName && <span className="form-error" role="alert">{errors.lastName}</span>}
                </div>
              </div>

              {/* Email */}
              <div className="form-field">
                <label className="form-label" htmlFor="email">Email Address *</label>
                <input
                  className={`form-input${errors.email ? ' is-error' : ''}`}
                  type="email"
                  id="email"
                  name="email"
                  placeholder="maria@example.com"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
                {errors.email && <span className="form-error" role="alert">{errors.email}</span>}
              </div>

              {/* Phone */}
              <div className="form-field">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input
                  className="form-input"
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="(555) 000-0000"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                />
              </div>

              {/* Event Type & Date Row */}
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="eventType">Event Type</label>
                  <div className="form-select-wrap">
                    <select
                      className="form-input form-select"
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                    >
                      <option value="">Select event type</option>
                      <option value="wedding">Wedding</option>
                      <option value="quinceanera">Quinceañera</option>
                      <option value="birthday">Birthday</option>
                      <option value="corporate">Corporate Event</option>
                      <option value="family">Family Gathering</option>
                      <option value="baby">Baby Shower</option>
                      <option value="anniversary">Anniversary</option>
                      <option value="other">Other</option>
                    </select>
                    <span className="form-select-arrow" aria-hidden="true">↓</span>
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="eventDate">Event Date</label>
                  <input
                    className="form-input"
                    type="date"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Guest Count & Budget Row */}
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="guestCount">Estimated Guest Count</label>
                  <input
                    className="form-input"
                    type="number"
                    id="guestCount"
                    name="guestCount"
                    placeholder="75"
                    min="1"
                    value={formData.guestCount}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="budgetRange">Budget Range</label>
                  <div className="form-select-wrap">
                    <select
                      className="form-input form-select"
                      id="budgetRange"
                      name="budgetRange"
                      value={formData.budgetRange}
                      onChange={handleChange}
                    >
                      <option value="">Select budget range</option>
                      <option value="under500">Under $500</option>
                      <option value="500-1000">$500 – $1,000</option>
                      <option value="1000-2500">$1,000 – $2,500</option>
                      <option value="2500-5000">$2,500 – $5,000</option>
                      <option value="5000-10000">$5,000 – $10,000</option>
                      <option value="10000+">$10,000+</option>
                    </select>
                    <span className="form-select-arrow" aria-hidden="true">↓</span>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="form-field">
                <label className="form-label" htmlFor="message">Tell Me About Your Dream Event</label>
                <textarea
                  className="form-input form-textarea"
                  id="message"
                  name="message"
                  placeholder="Describe your vision, theme ideas, special requests, anything that makes your event uniquely yours..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={handleFocus as React.FocusEventHandler<HTMLTextAreaElement>}
                  onBlur={handleBlur as React.FocusEventHandler<HTMLTextAreaElement>}
                />
              </div>

              <button
                type="submit"
                className="btn btn--primary btn--full"
                id="submitBtn"
                ref={submitBtnRef}
                disabled={isSubmitting}
              >
                <span className="btn-text">
                  {isSubmitting ? 'Sending...' : 'Send My Vision'}
                </span>
                <span className="btn-arrow" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </form>
          )}

        </div>
      </div>
    </section>
  );
}

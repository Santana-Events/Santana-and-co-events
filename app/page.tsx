'use client';

import { useState, useCallback, lazy, Suspense } from 'react';
import Loader from '@/components/Loader';

// Lazy load all GSAP-dependent components
const CustomCursor = lazy(() => import('@/components/CustomCursor'));
const ScrollProgress = lazy(() => import('@/components/ScrollProgress'));
const Navbar = lazy(() => import('@/components/Navbar'));
const SmoothScrollProvider = lazy(() => import('@/components/SmoothScrollProvider'));
const Hero = lazy(() => import('@/components/Hero'));
const Marquee = lazy(() => import('@/components/Marquee'));
const About = lazy(() => import('@/components/About'));
const Services = lazy(() => import('@/components/Services'));
const Process = lazy(() => import('@/components/Process'));
const Gallery = lazy(() => import('@/components/Gallery'));
const BudgetCalculator = lazy(() => import('@/components/BudgetCalculator'));
const Testimonials = lazy(() => import('@/components/Testimonials'));
const FAQ = lazy(() => import('@/components/FAQ'));
const Contact = lazy(() => import('@/components/Contact'));
const Footer = lazy(() => import('@/components/Footer'));

// SVG ribbon bow divider with scroll-triggered entrance animation.
// Lazy-loaded to keep it out of the initial bundle; GSAP only runs client-side.
// The old inline SectionDivider (gold diamond) is replaced by this component.
const SectionDivider = lazy(() => import('@/components/SectionDivider'));

export default function Home() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  return (
    <>
      {/* Page Loader */}
      {!loaderDone && <Loader onComplete={handleLoaderComplete} />}

      {/* Rest of site loads after loader completes */}
      {loaderDone && (
        <Suspense fallback={null}>
          <CustomCursor />
          <div className="noise-overlay" aria-hidden="true" />
          <ScrollProgress />
          <Navbar />
          <SmoothScrollProvider>
            <Hero />
            <SectionDivider />
            <Marquee />
            <SectionDivider />
            <About />
            <SectionDivider />
            <Services />
            <SectionDivider />
            <Process />
            <SectionDivider />
            <Gallery />
            <SectionDivider />
            <BudgetCalculator />
            <SectionDivider />
            <Testimonials />
            <SectionDivider />
            <FAQ />
            <SectionDivider />
            <Contact />
            <Footer />
          </SmoothScrollProvider>
        </Suspense>
      )}
    </>
  );
}

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Estimator from "@/components/Estimator";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <About />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <Services />
      <Gallery />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <Process />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <Testimonials />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <FAQ />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <Estimator />
      <div className="h-32 md:h-40 bg-[var(--bg-base)]" />
      <Contact />
      <div className="h-20 bg-[var(--bg-base)]" />
      <Footer />
    </main>
  );
}

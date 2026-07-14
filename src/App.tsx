import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Layout & Common
import Header from './components/layout/Header';
import CinematicBackground from './components/layout/CinematicBackground';
import CustomCursor from './components/common/CustomCursor';
import CameraLensIntro from './components/layout/CameraLensIntro';

// Sections (in corrected order)
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Approach from './components/sections/Approach';
import SelectedWork from './components/sections/SelectedWork';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Tools from './components/sections/Tools';
import Contact from './components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Initialize smooth scroll
    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.2 : 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      syncTouch: true,
    });

    const updateScrollTrigger = () => ScrollTrigger.update();
    lenis.on('scroll', updateScrollTrigger);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      lenis.off('scroll', updateScrollTrigger);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="portfolio-app bg-portfolio-bg">
      {/* Intro camera lens animation */}
      <CameraLensIntro />

      {/* Interactive global custom cursor & liquid filters */}
      <CustomCursor />
      
      {/* Background layer */}
      <CinematicBackground />
      
      {/* Navigation header */}
      <Header />

      <main className="page-shell">
        <Hero />
        <About />
        <Approach />
        <SelectedWork />
        <Skills />
        <Experience />
        <Tools />
        <Contact />
      </main>
    </div>
  );
};

export default App;

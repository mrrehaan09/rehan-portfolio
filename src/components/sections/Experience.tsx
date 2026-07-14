import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlitchText from '../common/GlitchText';
import { useCinematicSection } from '../../hooks/useCinematicSection';

gsap.registerPlugin(ScrollTrigger);

const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scanRef = useRef<HTMLSpanElement>(null);

  useCinematicSection(sectionRef);

  useEffect(() => {
    const section = sectionRef.current;
    const scan = scanRef.current;
    if (!section || !scan) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        id: 'experience-number-scan',
        trigger: section,
        start: 'top 68%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            scan,
            { xPercent: -140, autoAlpha: 0 },
            { xPercent: 145, autoAlpha: 1, duration: 0.34, ease: 'power2.inOut' },
          );
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="site-section experience-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10">
      <div className="section-shell max-w-[1280px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start w-full">
          
          {/* Left Column: Big Number & Label - spans 4 cols */}
          <div className="w-full lg:col-span-4 flex flex-col items-start text-left">
            <div className="cinematic-reveal section-number mb-3 text-portfolio-accent">05 / EXPERIENCE</div>
            <div className="experience-number-wrap resolve-text relative overflow-visible inline-block">
              <GlitchText text="01+" className="experience-number text-8xl md:text-[9.5rem] font-extrabold text-portfolio-cream leading-none block liquid-target font-sans" start="top 78%" />
              <span ref={scanRef} className="number-scan absolute left-0 bottom-0 w-full h-[2px] bg-portfolio-accent" aria-hidden="true" />
            </div>
            <span className="text-[9px] tracking-[0.4em] font-extrabold text-portfolio-textMuted uppercase mt-4 block">
              YEAR OF EDITING
            </span>
          </div>

          {/* Right Column: Statement, copy & tags - spans 8 cols */}
          <div className="w-full lg:col-span-8 flex flex-col items-start text-left lg:pt-14">
            <h3 className="cinematic-reveal text-2xl md:text-3xl font-extrabold tracking-tight text-portfolio-cream uppercase leading-snug mb-6" data-delay="0.1">
              ONE YEAR OF LEARNING,<br />
              EXPERIMENTING<br />
              AND BUILDING VISUAL STORIES.
            </h3>

            <p className="cinematic-reveal body-copy text-left text-portfolio-textMuted font-medium max-w-xl mb-8" data-delay="0.2">
              My experience has been built through hands-on freelance work, documentary editing and motion graphics — learning through real footage, real creative decisions and constant experimentation.
            </p>

            <div className="cinematic-reveal flex flex-wrap gap-3 mt-4" data-delay="0.28">
              {['FREELANCE CLIENT WORK', 'DOCUMENTARY EDITING', 'MOTION GRAPHICS', 'DELHI, INDIA'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 border border-portfolio-cream/10 rounded text-[10px] tracking-[0.2em] font-bold text-portfolio-textMuted uppercase hover:border-portfolio-accent/40 hover:text-portfolio-accent transition-colors duration-300 select-none"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;

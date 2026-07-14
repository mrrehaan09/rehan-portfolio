import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lightStates = [
  {
    id: 'hero',
    primary: { xPercent: 12, yPercent: -10, scale: 1.05, opacity: 0.8 },
    secondary: { xPercent: -15, yPercent: 15, scale: 1, opacity: 0.6 },
    bloom: { xPercent: 20, yPercent: -5, scale: 1.1, opacity: 0.5 },
  },
  {
    id: 'about',
    primary: { xPercent: -20, yPercent: 55, scale: 1.15, opacity: 0.75 },
    secondary: { xPercent: 20, yPercent: 70, scale: 1.25, opacity: 0.65 },
    bloom: { xPercent: -15, yPercent: 45, scale: 1.05, opacity: 0.4 },
  },
  {
    id: 'approach',
    primary: { xPercent: 25, yPercent: 110, scale: 1.3, opacity: 0.85 },
    secondary: { xPercent: -12, yPercent: 105, scale: 1.1, opacity: 0.7 },
    bloom: { xPercent: 30, yPercent: 95, scale: 1.2, opacity: 0.7 },
  },
  {
    id: 'selected-work',
    primary: { xPercent: -5, yPercent: 160, scale: 1.4, opacity: 0.8 },
    secondary: { xPercent: 25, yPercent: 165, scale: 1.2, opacity: 0.6 },
    bloom: { xPercent: 5, yPercent: 155, scale: 1.15, opacity: 0.55 },
  },
  {
    id: 'capabilities',
    primary: { xPercent: -15, yPercent: 215, scale: 1.1, opacity: 0.8 },
    secondary: { xPercent: 25, yPercent: 225, scale: 1.1, opacity: 0.65 },
    bloom: { xPercent: -8, yPercent: 205, scale: 1.2, opacity: 0.75 },
  },
  {
    id: 'experience',
    primary: { xPercent: 15, yPercent: 260, scale: 1.3, opacity: 0.75 },
    secondary: { xPercent: -20, yPercent: 270, scale: 1.2, opacity: 0.6 },
    bloom: { xPercent: 2, yPercent: 255, scale: 1.05, opacity: 0.6 },
  },
  {
    id: 'tools',
    primary: { xPercent: -10, yPercent: 310, scale: 1.15, opacity: 0.75 },
    secondary: { xPercent: 15, yPercent: 315, scale: 1.1, opacity: 0.6 },
    bloom: { xPercent: -5, yPercent: 305, scale: 1.1, opacity: 0.6 },
  },
  {
    id: 'contact',
    primary: { xPercent: 0, yPercent: 360, scale: 1.5, opacity: 0.85 },
    secondary: { xPercent: -10, yPercent: 370, scale: 1.25, opacity: 0.8 },
    bloom: { xPercent: 2, yPercent: 355, scale: 1.5, opacity: 0.85 },
  },
];

const CinematicBackground: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const primary = root.querySelector<HTMLElement>('.cinematic-light--primary');
    const secondary = root.querySelector<HTMLElement>('.cinematic-light--secondary');
    const bloom = root.querySelector<HTMLElement>('.cinematic-light--bloom');
    const sweep = root.querySelector<HTMLElement>('.cinematic-sweep');

    if (!primary || !secondary || !bloom || !sweep) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const applyState = (state: (typeof lightStates)[number], immediate = false) => {
        const duration = immediate ? 0 : 2.5;
        const ease = immediate ? 'none' : 'power2.out';

        gsap.to(primary, { ...state.primary, duration, ease });
        gsap.to(secondary, { ...state.secondary, duration: duration + 0.3, ease });
        gsap.to(bloom, { ...state.bloom, duration: duration + 0.15, ease });
      };

      applyState(lightStates[0], true);

      if (prefersReducedMotion) return;

      lightStates.forEach((state) => {
        const section = document.getElementById(state.id);
        if (!section) return;

        ScrollTrigger.create({
          id: `cinematic-light-${state.id}`,
          trigger: section,
          start: 'top 70%',
          end: 'bottom 30%',
          onEnter: () => applyState(state),
          onEnterBack: () => applyState(state),
        });
      });

      // Ambient light sweep across screen driven by scroll
      gsap.fromTo(
        sweep,
        { xPercent: -110, yPercent: -15, rotate: 8, opacity: 0.25 },
        {
          xPercent: 100,
          yPercent: 35,
          rotate: 14,
          opacity: 0.55,
          ease: 'none',
          scrollTrigger: {
            id: 'cinematic-light-sweep',
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.8,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="cinematic-background" aria-hidden="true">
      <div className="cinematic-base" />
      <div className="cinematic-light cinematic-light--primary" />
      <div className="cinematic-light cinematic-light--secondary" />
      <div className="cinematic-light cinematic-light--bloom" />
      <div className="cinematic-sweep" />
      <div className="cinematic-vignette" />
      <div className="cinematic-grain" />
      <div className="paper-fiber-overlay" />
      <div className="paper-crease-overlay" />
    </div>
  );
};

export default CinematicBackground;

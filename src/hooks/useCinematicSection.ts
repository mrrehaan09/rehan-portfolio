import { useEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useCinematicSection = (sectionRef: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      section.querySelectorAll<HTMLElement>('.cinematic-reveal, .resolve-text').forEach((element) => {
        gsap.set(element, { autoAlpha: 1, y: 0, x: 0, filter: 'blur(0px)' });
      });
      section.querySelectorAll<HTMLElement>('.section-divider').forEach((element) => {
        gsap.set(element, { scaleX: 1 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      const revealDistance = window.innerWidth < 760 ? 22 : 36;

      gsap.utils.toArray<HTMLElement>('.cinematic-reveal').forEach((element, index) => {
        const delay = Number(element.dataset.delay ?? index * 0.045);

        gsap.fromTo(
          element,
          { autoAlpha: 0, y: revealDistance, filter: 'blur(12px)' },
          {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.resolve-text').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0.36, x: -12, filter: 'blur(7px)' },
          {
            autoAlpha: 1,
            x: 0,
            filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: element,
              start: 'top 92%',
              end: 'top 64%',
              scrub: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.section-divider').forEach((element) => {
        gsap.fromTo(
          element,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [sectionRef]);
};

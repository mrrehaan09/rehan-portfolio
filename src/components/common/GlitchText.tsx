import React, { useEffect, useImperativeHandle, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { triggerGlitch, type GlitchIntensity } from '../../utils/glitch';

gsap.registerPlugin(ScrollTrigger);

interface GlitchTextProps {
  text: string;
  children?: React.ReactNode;
  className?: string;
  initialDelay?: number;
  scroll?: boolean;
  start?: string;
  intensity?: GlitchIntensity;
  backIntensity?: GlitchIntensity;
}

const GlitchText = React.forwardRef<HTMLSpanElement, GlitchTextProps>(
  (
    {
      text,
      children,
      className = '',
      initialDelay,
      scroll = true,
      start = 'top 82%',
      intensity = 'strong',
      backIntensity = 'soft',
    },
    forwardedRef,
  ) => {
    const internalRef = useRef<HTMLSpanElement>(null);

    useImperativeHandle(forwardedRef, () => internalRef.current as HTMLSpanElement);

    useEffect(() => {
      if (initialDelay == null) return;
      const timer = window.setTimeout(() => triggerGlitch(internalRef.current, intensity), initialDelay);
      return () => window.clearTimeout(timer);
    }, [initialDelay, intensity]);

    useEffect(() => {
      const element = internalRef.current;
      if (!element || !scroll) return;

      let playedDown = false;
      let playedBack = false;

      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          id: `glitch-${text.replace(/\W+/g, '-').toLowerCase()}`,
          trigger: element,
          start,
          onEnter: () => {
            if (playedDown) return;
            playedDown = true;
            triggerGlitch(element, intensity);
          },
          onEnterBack: () => {
            if (playedBack) return;
            playedBack = true;
            triggerGlitch(element, backIntensity);
          },
        });
      });

      return () => ctx.revert();
    }, [backIntensity, intensity, scroll, start, text]);

    return (
      <span ref={internalRef} className={`glitch-text ${className}`} data-text={text}>
        {children ?? text}
        <span className="glitch-scan" aria-hidden="true" />
      </span>
    );
  },
);

GlitchText.displayName = 'GlitchText';

export default GlitchText;

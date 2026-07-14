import React, { useEffect, useState, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { portfolioData } from '../../data/portfolio';

const CameraLensIntro: React.FC = () => {
  // Determine initial active state based on session storage and reduced motion preference
  const [isActive, setIsActive] = useState(() => {
    try {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hasSeenIntro = sessionStorage.getItem('rehan_lens_intro_seen');
      return hasSeenIntro !== 'true' && !prefersReducedMotion;
    } catch (e) {
      // Graceful fallback if storage is blocked
      return true;
    }
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const bladesRef = useRef<SVGGElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const reflectionRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Restore scroll and hide overlay safely
  const dismissIntro = useCallback(() => {
    setIsActive(false);
    try {
      sessionStorage.setItem('rehan_lens_intro_seen', 'true');
    } catch (e) {
      // Ignore storage errors
    }
    
    // Explicitly restore document body and html scrolling
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    
    // Kill any active GSAP animations
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
  }, []);

  // Handle Skip Intro action
  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    dismissIntro();
  };

  useEffect(() => {
    if (!isActive) return;

    // 1. Lock document scrolling while loading screen is active
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    // 2. Setup hard fail-safe timeout (2.8 seconds maximum blocking time)
    const fallbackTimer = window.setTimeout(() => {
      dismissIntro();
    }, 2800);

    // 3. Setup GSAP animation timeline
    const container = containerRef.current;
    const blades = bladesRef.current;
    const text = textRef.current;
    const reflection = reflectionRef.current;

    if (container) {
      const tl = gsap.timeline({
        onComplete: dismissIntro
      });
      timelineRef.current = tl;

      // Initial fade-in of text and reflection sweep
      tl.to(text, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' });
      
      if (reflection) {
        tl.fromTo(reflection, 
          { xPercent: -100, yPercent: -100, opacity: 0 },
          { xPercent: 100, yPercent: 100, opacity: 0.15, duration: 1.2, ease: 'power1.inOut' },
          '-=0.3'
        );
      }

      // Animate aperture blades opening (rotate and scale out)
      if (blades) {
        const bladePaths = blades.querySelectorAll('path');
        tl.to(bladePaths, {
          transformOrigin: '50% 50%',
          rotation: 45,
          scale: 0,
          opacity: 0,
          stagger: 0.05,
          duration: 0.9,
          ease: 'power3.inOut'
        }, '+=0.2');
      }

      // Zoom-in of the entire lens reveal (expanding beyond viewport)
      tl.to(container, {
        scale: 3.5,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power2.in'
      }, '-=0.4');
    }

    // Cleanup: restore scroll and clear fallback timer
    return () => {
      window.clearTimeout(fallbackTimer);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isActive, dismissIntro]);

  if (!isActive) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#0c0b0a] flex flex-col justify-center items-center select-none overflow-hidden"
      style={{ pointerEvents: 'auto' }}
    >
      
      {/* Skip Button - positioned top right */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 md:top-8 md:right-8 z-[1000] font-mono text-[9px] md:text-xs tracking-[0.25em] font-black text-[#807B72] hover:text-portfolio-accent transition-colors duration-300 pointer-events-auto cursor-pointer"
        aria-label="Skip Introduction Animation"
      >
        [ SKIP INTRO ]
      </button>

      {/* Outer Lens Housing and Details */}
      <div className="relative w-[300px] h-[300px] md:w-[420px] md:h-[420px] rounded-full border-[12px] border-[#1f1d1b] flex items-center justify-center shadow-2xl">
        {/* Fine measurement tick lines inside housing */}
        <div className="absolute inset-2 rounded-full border border-[#3b3631]/40 border-dashed" />
        
        {/* Stylized lens specifications markings */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 font-mono text-[7px] text-[#5c544d] uppercase tracking-[0.3em] font-bold">
          ANAMORPHIC LENS &nbsp;•&nbsp; 50MM F/1.8
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[7px] text-[#5c544d] uppercase tracking-[0.3em] font-bold">
          CREATIVE ARCHIVE &nbsp;•&nbsp; DELHI, IN
        </div>

        {/* SVG Aperture Blades */}
        <svg 
          viewBox="0 0 100 100" 
          className="w-4/5 h-4/5 z-10 overflow-visible"
          style={{ transform: 'rotate(15deg)' }}
        >
          {/* Centered glass opening */}
          <circle cx="50" cy="50" r="28" fill="rgba(255,255,255,0.01)" />
          
          <g ref={bladesRef}>
            {/* 6 Overlapping Blade Paths that close off the center */}
            <path d="M 50,22 L 78,38 L 78,50 L 50,50 Z" fill="#1b1a18" stroke="#0c0b0a" strokeWidth="0.5" />
            <path d="M 78,38 L 78,66 L 66,78 L 50,50 Z" fill="#181715" stroke="#0c0b0a" strokeWidth="0.5" />
            <path d="M 78,66 L 50,78 L 38,78 L 50,50 Z" fill="#151412" stroke="#0c0b0a" strokeWidth="0.5" />
            <path d="M 50,78 L 22,62 L 22,50 L 50,50 Z" fill="#1b1a18" stroke="#0c0b0a" strokeWidth="0.5" />
            <path d="M 22,62 L 22,34 L 34,22 L 50,50 Z" fill="#181715" stroke="#0c0b0a" strokeWidth="0.5" />
            <path d="M 22,34 L 50,22 L 62,22 L 50,50 Z" fill="#151412" stroke="#0c0b0a" strokeWidth="0.5" />
          </g>
        </svg>

        {/* Soft flare/reflection highlight overlay */}
        <div 
          ref={reflectionRef}
          className="absolute inset-6 rounded-full bg-gradient-to-br from-white/10 via-transparent to-[#B88E3C]/10 z-20 pointer-events-none mix-blend-screen filter blur-[2px]" 
        />
        
        {/* Subtle glass bloom filter circle */}
        <div className="absolute inset-8 rounded-full border border-white/5 bg-radial-gradient from-white/[0.02] to-transparent pointer-events-none z-15" />
      </div>

      {/* Intro text labels */}
      <div 
        ref={textRef}
        className="mt-12 text-center opacity-0 -translate-y-4 z-30 font-mono text-[9px] tracking-[0.4em] text-[#807B72] uppercase font-bold"
      >
        <div className="text-portfolio-accent mb-1 animate-pulse">FOCUSING...</div>
        <div>{portfolioData.identity.fullName} // CREATIVE ARCHIVE</div>
      </div>
    </div>
  );
};

export default CameraLensIntro;

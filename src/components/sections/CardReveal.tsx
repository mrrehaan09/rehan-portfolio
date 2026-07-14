import React, { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import SceneLights from '../three/SceneLights';
import IdentityCard from '../three/IdentityCard';
import CameraRig from '../three/CameraRig';
import GlitchText from '../common/GlitchText';

gsap.registerPlugin(ScrollTrigger);

const CardReveal: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardWrapRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cardWrap = cardWrapRef.current;
    const spotlight = spotlightRef.current;
    const shine = shineRef.current;
    const label = labelRef.current;

    if (!section || !cardWrap || !spotlight || !shine || !label) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set([cardWrap, label, spotlight], { autoAlpha: 1, clearProps: 'transform,filter' });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cardWrap, {
        autoAlpha: 0,
        y: 100,
        scale: 0.72,
        rotateX: 10,
        rotateY: -12,
        filter: 'blur(18px)',
        transformPerspective: 1200,
      });
      gsap.set(label, { autoAlpha: 0, y: 24, filter: 'blur(8px)' });
      gsap.set(spotlight, { opacity: 0.15, scale: 0.86 });
      gsap.set(shine, { xPercent: -160, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: 'identity-reveal-main',
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });

      tl.to(spotlight, { opacity: 0.92, scale: 1.05, duration: 0.22, ease: 'power2.out' }, 0)
        .to(label, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'power2.out' }, 0.05)
        .to(
          cardWrap,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            filter: 'blur(0px)',
            duration: 0.38,
            ease: 'power3.out',
          },
          0.08,
        )
        .to(shine, { xPercent: 220, opacity: 0.82, duration: 0.14, ease: 'power2.out' }, 0.36)
        .to(shine, { opacity: 0, duration: 0.14, ease: 'power2.in' }, 0.5)
        .to(cardWrap, { autoAlpha: 1, y: 0, scale: 1, duration: 0.2, ease: 'none' }, 0.6)
        .to(spotlight, { opacity: 0.62, scale: 1.18, duration: 0.18, ease: 'power2.inOut' }, 0.78)
        .to(
          cardWrap,
          {
            y: -80,
            scale: 0.94,
            autoAlpha: 0,
            filter: 'blur(10px)',
            duration: 0.2,
            ease: 'power2.in',
          },
          0.82,
        )
        .to(label, { autoAlpha: 0, y: -18, filter: 'blur(6px)', duration: 0.12, ease: 'power2.in' }, 0.88);

      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="card-reveal" className="identity-section">
      <div className="identity-stage">
        <div ref={spotlightRef} className="identity-spotlight" aria-hidden="true" />

        <div ref={labelRef} className="identity-label">
          <GlitchText text="IDENTITY // 001" className="micro-label" start="top 76%" />
        </div>

        <div ref={cardWrapRef} className="identity-card-canvas">
          <div ref={shineRef} className="card-light-sweep" aria-hidden="true" />
          <Canvas
            shadows="basic"
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 2.75], fov: 45 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="r3f-card-canvas"
            style={{ background: 'transparent' }}
          >
            <SceneLights />
            <IdentityCard cardRef={cardRef} side="front" />
            <CameraRig />
          </Canvas>
        </div>
      </div>
    </section>
  );
};

export default CardReveal;

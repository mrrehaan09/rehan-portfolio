import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const velocity = useRef(0);
  const charsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', onMouseMove);

    // 1. Automatically split all .liquid-target elements into letter spans
    const splitElements = () => {
      const targets = document.querySelectorAll('.liquid-target');
      const charElements: HTMLElement[] = [];

      targets.forEach((target) => {
        // Prevent double splitting
        if (target.getAttribute('data-split') === 'true') {
          // If already split, gather the chars
          target.querySelectorAll('.liquid-char').forEach((c) => {
            charElements.push(c as HTMLElement);
          });
          return;
        }

        const text = target.textContent || '';
        target.innerHTML = '';
        target.setAttribute('data-split', 'true');

        // Split text character by character
        Array.from(text).forEach((char) => {
          const span = document.createElement('span');
          span.className = 'liquid-char inline-block transition-transform duration-300 ease-out origin-center';
          span.style.display = 'inline-block';
          span.style.whiteSpace = char === ' ' ? 'pre' : 'normal';
          span.textContent = char;
          target.appendChild(span);
          charElements.push(span);
        });
      });

      charsRef.current = charElements;
    };

    // Run splitting after fonts have loaded and DOM settles
    document.fonts?.ready.then(splitElements);
    setTimeout(splitElements, 100);
    setTimeout(splitElements, 1000); // Fallback for delayed loads

    // Setup Animation Loop
    let animationId = 0;
    const displacementMap = document.getElementById('liquid-displacement') as unknown as SVGFEDisplacementMapElement;

    const render = () => {
      // Calculate velocity
      const dx = mousePos.current.x - lastMousePos.current.x;
      const dy = mousePos.current.y - lastMousePos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      // Decay velocity slowly
      velocity.current = velocity.current * 0.95 + dist * 0.05;
      lastMousePos.current = { ...mousePos.current };

      // Update dot position immediately
      if (dotRef.current) {
        gsap.set(dotRef.current, {
          x: mousePos.current.x,
          y: mousePos.current.y,
        });
      }

      // Smooth lag on outer ring
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.12;

      if (ringRef.current) {
        // Stretch ring in direction of travel based on velocity
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        const scaleX = 1 + Math.min(velocity.current * 0.02, 0.45);
        const scaleY = 1 - Math.min(velocity.current * 0.015, 0.25);

        gsap.set(ringRef.current, {
          x: ringPos.current.x,
          y: ringPos.current.y,
          rotation: angle,
          scaleX,
          scaleY,
        });
      }

      // 2. Dynamic Liquid Ink effect on letters based on cursor proximity
      const mx = mousePos.current.x;
      const my = mousePos.current.y;
      const maxDistance = 140;

      charsRef.current.forEach((char) => {
        if (!char.isConnected) return; // Skip detached nodes

        const rect = char.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const distanceX = mx - cx;
        const distanceY = my - cy;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        if (distance < maxDistance) {
          // Calculate warp parameters
          const force = (maxDistance - distance) / maxDistance;
          const pullX = distanceX * force * 0.35;
          const pullY = distanceY * force * 0.35;
          const skew = (distanceX / maxDistance) * 20 * force;
          
          // Apply local organic distortion
          char.style.transform = `translate(${pullX}px, ${pullY}px) skewX(${skew}deg) scaleY(${1 + force * 0.2})`;
          char.style.filter = 'url(#liquid-filter)';
          
          // Increase displacement turbulence dynamically based on velocity
          if (displacementMap) {
            const currentScale = parseFloat(displacementMap.getAttribute('scale') || '0');
            const targetScale = Math.min(6 + velocity.current * 0.5, 20);
            displacementMap.setAttribute('scale', (currentScale + (targetScale - currentScale) * 0.1).toFixed(1));
          }
        } else {
          // Return smoothly to rest state
          if (char.style.transform !== '' && char.style.transform !== 'none') {
            char.style.transform = '';
            char.style.filter = 'none';
          }
        }
      });

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    // Hover detection for interactive elements (links, buttons, access cards)
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [role="button"], .card-container');
      if (isInteractive && ringRef.current) {
        ringRef.current.classList.add('cursor-ring--interactive');
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a, button, [role="button"], .card-container');
      if (isInteractive && ringRef.current) {
        ringRef.current.classList.remove('cursor-ring--interactive');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Core Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-[#1a1917] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-[9999]"
      />

      {/* Lagging Outer Distortion Field Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-[#1a1917]/25 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-[9998] cursor-ring"
      />

      {/* SVG Liquid Displacement Filter definition */}
      <svg className="absolute w-0 h-0 pointer-events-none select-none opacity-0" aria-hidden="true">
        <defs>
          <filter id="liquid-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.025"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              id="liquid-displacement"
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
};

export default CustomCursor;

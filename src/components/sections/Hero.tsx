import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// WebGL Liquid Displacement Background Canvas
// ==========================================
const LiquidCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) {
      console.warn('WebGL not supported, falling back to basic CSS ambient glows');
      return;
    }

    const vsSource = `
      attribute vec2 position;
      varying vec2 v_uv;
      void main() {
        v_uv = position * 0.5 + 0.5;
        v_uv.y = 1.0 - v_uv.y; // Flip Y for typical WebGL canvas UV mapping
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec3 u_trail[10];
      uniform vec2 u_trail_dir[10];
      uniform int u_trail_count;
      varying vec2 v_uv;

      void main() {
        vec2 uv = v_uv;
        float aspect = u_resolution.x / u_resolution.y;
        vec2 disp = vec2(0.0);

        // Process pointer history trail
        for (int i = 0; i < 10; i++) {
          if (i >= u_trail_count) break;
          vec3 pt = u_trail[i];
          vec2 p = pt.xy;
          float age = pt.z;
          vec2 dir = u_trail_dir[i];

          vec2 diff = uv - p;
          diff.y /= aspect; // Correct aspect ratio distortion

          float dist = length(diff);
          float radius = 0.20; // 200px displacement radius

          if (dist < radius) {
            float falloff = smoothstep(radius, 0.0, dist);
            // Push displacement vector along mouse direction
            disp += dir * falloff * age * 0.06;

            // Fluid ripple refraction waves
            float wave = sin(dist * 40.0 - u_time * 6.0) * 0.003 * falloff * age;
            disp += normalize(diff) * wave;
          }
        }

        vec2 distortedUv = clamp(uv + disp, 0.0, 1.0);

        // Base color - premium warm near-black tone (#050504)
        vec3 color = vec3(0.02, 0.018, 0.015);

        // 1. One large, extremely soft amber/golden radial glow behind central title area
        vec2 center = vec2(0.5, 0.45);
        vec2 diffCenter = distortedUv - center;
        diffCenter.y /= aspect;
        float distToCenter = length(diffCenter);
        vec3 centralGlow = vec3(0.835, 0.651, 0.17) * exp(-distToCenter * 4.2) * 0.18;
        color += centralGlow;

        // 2. Weaker warm radial glow behind the lower center area
        vec2 lowerCenter = vec2(0.5, 0.15);
        vec2 diffLower = distortedUv - lowerCenter;
        diffLower.y /= aspect;
        float distToLower = length(diffLower);
        vec3 lowerGlow = vec3(0.835, 0.651, 0.17) * exp(-distToLower * 6.0) * 0.08;
        color += lowerGlow;

        // 3. Faint abstract light leaks
        vec2 leak1 = vec2(0.18, 0.72);
        vec2 diffLeak1 = distortedUv - leak1;
        diffLeak1.y /= aspect;
        float distLeak1 = length(diffLeak1);
        color += vec3(0.788, 0.596, 0.11) * exp(-distLeak1 * 5.2) * 0.035;

        vec2 leak2 = vec2(0.82, 0.28);
        vec2 diffLeak2 = distortedUv - leak2;
        diffLeak2.y /= aspect;
        float distLeak2 = length(diffLeak2);
        color += vec3(0.788, 0.596, 0.11) * exp(-distLeak2 * 6.8) * 0.025;

        // 4. Soft Vignette around all viewport edges
        float vignette = uv.x * uv.y * (1.0 - uv.x) * (1.0 - uv.y);
        vignette = clamp(pow(16.0 * vignette, 0.26), 0.0, 1.0);
        color *= vignette;

        // 5. Subtle animated monochromatic film grain
        float noise = fract(sin(dot(uv * (u_time + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
        color += (noise - 0.5) * 0.015;

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compiler error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = createShader(gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Shader program linking error:', gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    // Quad geometry buffer
    const vertices = new Float32Array([
      -1, -1,
       1, -1,
      -1,  1,
      -1,  1,
       1, -1,
       1,  1
    ]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Get Uniform slots
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uTrail = gl.getUniformLocation(program, 'u_trail');
    const uTrailDir = gl.getUniformLocation(program, 'u_trail_dir');
    const uTrailCount = gl.getUniformLocation(program, 'u_trail_count');

    // Trail variables
    interface TrailPoint {
      x: number;
      y: number;
      dx: number;
      dy: number;
      age: number;
    }
    let trail: TrailPoint[] = [];
    let lastMouse = { x: 0.5, y: 0.5 };
    let hasMoved = false;

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      let dx = 0;
      let dy = 0;
      if (hasMoved) {
        dx = x - lastMouse.x;
        dy = y - lastMouse.y;
      }
      hasMoved = true;
      lastMouse = { x, y };

      const velocity = Math.sqrt(dx * dx + dy * dy);
      if (velocity > 0.0005) {
        const maxVel = 0.06;
        const scale = Math.min(maxVel, velocity) / velocity;
        trail.push({
          x,
          y,
          dx: dx * scale,
          dy: dy * scale,
          age: 1.0
        });

        if (trail.length > 10) {
          trail.shift();
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId = 0;
    const startTime = Date.now();

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }

      const time = (Date.now() - startTime) * 0.001;

      // Update pointer trail age decay
      trail.forEach(pt => {
        pt.age -= 0.02; // decay factor
      });
      trail = trail.filter(pt => pt.age > 0);

      // Pack active trail data into flat Float32Arrays
      const trailArray = new Float32Array(30);
      const dirArray = new Float32Array(20);

      for (let i = 0; i < 10; i++) {
        if (i < trail.length) {
          const pt = trail[i];
          trailArray[i * 3 + 0] = pt.x;
          trailArray[i * 3 + 1] = pt.y;
          trailArray[i * 3 + 2] = pt.age;

          dirArray[i * 2 + 0] = pt.dx;
          dirArray[i * 2 + 1] = pt.dy;
        } else {
          trailArray[i * 3 + 0] = 0;
          trailArray[i * 3 + 1] = 0;
          trailArray[i * 3 + 2] = 0;

          dirArray[i * 2 + 0] = 0;
          dirArray[i * 2 + 1] = 0;
        }
      }

      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform3fv(uTrail, trailArray);
      gl.uniform2fv(uTrailDir, dirArray);
      gl.uniform1i(uTrailCount, trail.length);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <canvas 
      id="liquid-bg-canvas"
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0" 
      style={{ mixBlendMode: 'normal' }}
    />
  );
};

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const goldGhostRef = useRef<HTMLDivElement>(null);
  const creamGhostRef = useRef<HTMLDivElement>(null);

  const handleScrollTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTitleMouseMove = () => {
    const dispElement = document.getElementById('svg-displacement-map') as any;
    if (dispElement) {
      gsap.to(dispElement, {
        attr: { scale: 12 },
        duration: 0.15,
        overwrite: 'auto'
      });
      gsap.to(dispElement, {
        attr: { scale: 0 },
        duration: 0.8,
        delay: 0.15
      });
    }
  };

  useEffect(() => {
    const goldX = gsap.quickTo(goldGhostRef.current, 'x', { duration: 0.4, ease: 'power2.out' });
    const goldY = gsap.quickTo(goldGhostRef.current, 'y', { duration: 0.4, ease: 'power2.out' });
    const creamX = gsap.quickTo(creamGhostRef.current, 'x', { duration: 0.5, ease: 'power2.out' });
    const creamY = gsap.quickTo(creamGhostRef.current, 'y', { duration: 0.5, ease: 'power2.out' });

    const onMouseMove = (e: MouseEvent) => {
      // Localized typography liquid displacement calculations
      const titleRect = titleContainerRef.current?.getBoundingClientRect();
      if (titleRect) {
        const centerX = titleRect.left + titleRect.width / 2;
        const centerY = titleRect.top + titleRect.height / 2;
        
        const dxTitle = e.clientX - centerX;
        const dyTitle = e.clientY - centerY;
        const distTitle = Math.sqrt(dxTitle * dxTitle + dyTitle * dyTitle);
        
        const maxDist = 450;
        if (distTitle < maxDist) {
          const factor = (1 - distTitle / maxDist) * 10;
          
          goldX(dxTitle * 0.015 * factor);
          goldY(dyTitle * 0.015 * factor);
          creamX(-dxTitle * 0.012 * factor);
          creamY(-dyTitle * 0.012 * factor);
        } else {
          goldX(0);
          goldY(0);
          creamX(0);
          creamY(0);
        }
      }
    };

    const onMouseLeave = () => {
      goldX(0);
      goldY(0);
      creamX(0);
      creamY(0);
    };

    window.addEventListener('mousemove', onMouseMove);
    sectionRef.current?.addEventListener('mouseleave', onMouseLeave);

    const section = sectionRef.current;
    if (!section) return;

    // --- Magnetic Buttons and Social icons ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    const magneticCleanups: { btn: HTMLElement; move: any; leave: any }[] = [];

    magneticBtns.forEach((btn) => {
      const el = btn as HTMLElement;
      const onBtnMouseMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = e.clientX - centerX;
        const dy = e.clientY - centerY;
        gsap.to(el, { x: dx * 0.12, y: dy * 0.15, duration: 0.3, ease: 'power2.out' });
      };
      const onBtnMouseLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      };
      el.addEventListener('mousemove', onBtnMouseMove);
      el.addEventListener('mouseleave', onBtnMouseLeave);
      magneticCleanups.push({ btn: el, move: onBtnMouseMove, leave: onBtnMouseLeave });
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        // Entrance sequence
        const introTl = gsap.timeline({ delay: 0.1 });

        // 0.0s: Fade in background canvas
        introTl.fromTo(
          '#liquid-bg-canvas',
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: 'power1.inOut' }
        );

        // 0.4s: badge reveals
        introTl.fromTo(
          '.hero-badge-reveal',
          { autoAlpha: 0, y: -15 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          0.3
        );

        // 0.55s: REHAN name reveals
        introTl.fromTo(
          '.hero-name-reveal',
          { autoAlpha: 0, y: 35 },
          { 
            autoAlpha: 1, 
            y: 0, 
            duration: 0.7, 
            ease: 'power3.out'
          },
          0.45
        );

        // 0.75s: script subtitle sweeps across
        introTl.fromTo(
          '.hero-title-reveal',
          { autoAlpha: 0, scale: 0.9, x: -30 },
          { autoAlpha: 1, scale: 1, x: 0, duration: 0.85, ease: 'back.out(1.2)' },
          0.65
        );

        // 0.95s: description fades upward
        introTl.fromTo(
          '.hero-left-desc',
          { autoAlpha: 0, y: 15 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.85
        );

        // 1.1s: CTA buttons reveal
        introTl.fromTo(
          '.hero-left-ctas',
          { autoAlpha: 0, y: 15 },
          { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          1.05
        );

        // 1.3s: statistics panel reveals
        introTl.fromTo(
          '.hero-info-strip',
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out' },
          1.25
        );

        // Sidebar annotations
        introTl.fromTo(
          '.hero-side-annotation, .social-links-left',
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power2.out' },
          1.05
        );

        // --- Master Parallax Scroll Timeline ---
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
            invalidateOnRefresh: true,
          }
        });

        // REHAN shifts up slightly
        scrollTl.to('.hero-name-reveal', {
          y: -50,
          ease: 'none',
        }, 0);

        // script subtitle moves at different speed
        scrollTl.to('.hero-title-reveal span', {
          y: -20,
          x: 40,
          ease: 'none',
        }, 0);

        // side metadata fades subtly
        scrollTl.to('.hero-side-annotation, .social-links-left', {
          opacity: 0.1,
          ease: 'none',
        }, 0);

        scrollTl.to('.hero-left-ctas', {
          y: -15,
          ease: 'none',
        }, 0);

        scrollTl.to('.hero-info-strip', {
          y: -10,
          ease: 'none',
        }, 0);
      }
    }, section);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
      magneticCleanups.forEach(({ btn, move, leave }) => {
        btn.removeEventListener('mousemove', move);
        btn.removeEventListener('mouseleave', leave);
      });
      ctx.revert();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="hero" 
      className="hero-section min-h-screen pt-36 pb-20 px-6 md:px-12 flex items-center justify-center relative overflow-hidden bg-[#050505] select-none"
    >
      {/* WebGL interactive background with dynamic cursor liquid distortion */}
      <LiquidCanvas />

      {/* Oversized background outline typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-[1] opacity-[0.03] overflow-hidden">
        <span 
          className="font-black text-transparent uppercase tracking-widest font-sans whitespace-nowrap"
          style={{
            fontSize: '26vw',
            WebkitTextStroke: '2px #D5A62B',
            letterSpacing: '0.15em'
          }}
        >
          REHAN
        </span>
      </div>

      {/* Side Annotations */}
      <div className="hero-side-annotation hidden lg:flex absolute left-8 top-[38%] flex-col gap-2 font-mono text-[8.5px] text-[#B8B0A3]/50 tracking-[0.25em] text-left select-none pointer-events-none z-20">
        <span>01 // PERSPECTIVE</span>
        <span>R.A. EST. 2025</span>
        <span className="w-8 h-[1px] bg-[#D5A62B]/20 mt-1" />
      </div>

      <div className="hero-side-annotation hidden lg:flex absolute right-8 top-[38%] flex-col gap-2 font-mono text-[8.5px] text-[#B8B0A3]/50 tracking-[0.25em] text-right select-none pointer-events-none z-20">
        <span>LENS // ANAMORPHIC</span>
        <span>24 FPS / DIRECTOR'S CUT</span>
        <span className="w-8 h-[1px] bg-[#D5A62B]/20 mt-1 ml-auto" />
      </div>

      {/* Left Social Links */}
      <div className="social-links-left hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-4 z-30">
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="magnetic-btn w-10 h-10 border border-[#D5A62B]/20 hover:border-[#D5A62B] rounded flex items-center justify-center text-[#EDE5D7]/65 hover:text-[#D5A62B] bg-[#050504]/40 backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-md">
          <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </a>
        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="magnetic-btn w-10 h-10 border border-[#D5A62B]/20 hover:border-[#D5A62B] rounded flex items-center justify-center text-[#EDE5D7]/65 hover:text-[#D5A62B] bg-[#050504]/40 backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-md">
          <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
          </svg>
        </a>
        <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="magnetic-btn w-10 h-10 border border-[#D5A62B]/20 hover:border-[#D5A62B] rounded flex items-center justify-center text-[10px] font-black tracking-tighter text-[#EDE5D7]/65 hover:text-[#D5A62B] bg-[#050504]/40 backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-md font-sans">
          Bē
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="magnetic-btn w-10 h-10 border border-[#D5A62B]/20 hover:border-[#D5A62B] rounded flex items-center justify-center text-[#EDE5D7]/65 hover:text-[#D5A62B] bg-[#050504]/40 backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-md">
          <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </a>
      </div>

      {/* Main Content Container - centered typography composition */}
      <div className="w-full max-w-[1240px] z-20 px-4 md:px-8 flex flex-col items-center text-center">
        
        {/* Eyebrow tag */}
        <div className="hero-badge-reveal border border-[#D5A62B]/30 rounded-full px-4 py-1 bg-[#D5A62B]/5 mb-8 flex items-center gap-1.5 select-none font-mono text-[9px] font-bold text-[#D5A62B] tracking-[0.25em] uppercase">
          <span>♦</span>
          <span>R.A. / CREATIVE EDITOR / EST. 2025</span>
        </div>

        {/* Center Title Layout */}
        <div 
          ref={titleContainerRef} 
          onMouseMove={handleTitleMouseMove}
          className="relative z-10 w-full flex flex-col items-center select-none mb-6 cursor-pointer"
        >
          {/* Main Name Heading with chromatic layers & distressed pattern overlay */}
          <div className="relative py-1 w-full flex items-center justify-center">
            <h1 
              className="hero-name-reveal font-black tracking-tighter text-[#F2EEE5] leading-[0.75] font-sans text-center relative" 
              style={{ 
                fontSize: 'clamp(5.5rem, 14vw, 13.5rem)',
                filter: 'url(#text-liquid-filter)',
              }}
            >
              {/* Textured gradient mask wrapper */}
              <span className="bg-gradient-to-b from-[#F2EEE5] via-[#EDE5D7] to-[#B8B0A3] bg-clip-text text-transparent relative block">
                REHAN
                {/* Micro distressed noise overlay */}
                <span 
                  className="absolute inset-0 bg-repeat opacity-[0.25] mix-blend-overlay pointer-events-none" 
                  style={{ 
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E")` 
                  }} 
                />
              </span>
              
              {/* Gold ghost layer */}
              <div 
                ref={goldGhostRef} 
                className="absolute inset-0 font-black tracking-tighter text-[#D5A62B] leading-[0.75] font-sans opacity-[0.3] mix-blend-screen pointer-events-none select-none blur-[0.5px] flex items-center justify-center"
                style={{ fontSize: 'clamp(5.5rem, 14vw, 13.5rem)' }}
              >
                REHAN
              </div>
              
              {/* Cream ghost layer */}
              <div 
                ref={creamGhostRef} 
                className="absolute inset-0 font-black tracking-tighter text-[#EDE5D7] leading-[0.75] font-sans opacity-[0.25] mix-blend-screen pointer-events-none select-none blur-[1px] flex items-center justify-center"
                style={{ fontSize: 'clamp(5.5rem, 14vw, 13.5rem)' }}
              >
                REHAN
              </div>
            </h1>
          </div>

          {/* Overlapping gold script subtitle */}
          <div className="hero-title-reveal -mt-8 md:-mt-12 lg:-mt-16 z-20 relative w-full flex justify-center pointer-events-none">
            <span 
              className="block text-[#D5A62B] leading-none whitespace-nowrap text-center drop-shadow-lg"
              style={{
                fontFamily: '"Mrs Saint Delafield", "Playfair Display", cursive',
                fontSize: 'clamp(3rem, 7.5vw, 7.8rem)',
                letterSpacing: '0.02em',
                transform: 'rotate(-4deg) translateY(-20%)',
                textShadow: '0 4px 15px rgba(0,0,0,0.8)',
              }}
            >
              Creative Video Editor.
            </span>
          </div>

        </div>

        {/* Editorial description statement */}
        <div className="hero-left-desc text-center max-w-3xl mt-10 mb-8 z-20">
          <p className="text-[10px] md:text-[12.5px] text-[#EDE5D7]/80 tracking-[0.3em] font-extrabold uppercase leading-[2] font-mono">
            I TURN <span className="text-[#D5A62B] drop-shadow-[0_0_8px_rgba(213,166,43,0.15)]">RAW FOOTAGE</span> INTO STORIES WORTH WATCHING — <br className="hidden md:inline" />
            BUILT AROUND <span className="text-[#D5A62B] drop-shadow-[0_0_8px_rgba(213,166,43,0.15)]">RHYTHM</span>, <span className="text-[#D5A62B] drop-shadow-[0_0_8px_rgba(213,166,43,0.15)]">EMOTION</span>, AND <span className="text-[#D5A62B] drop-shadow-[0_0_8px_rgba(213,166,43,0.15)]">PURPOSE</span>.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="hero-left-ctas flex flex-wrap gap-5 items-center justify-center mb-10 w-full font-mono text-[9.5px] tracking-[0.25em] font-black z-20">
          <button
            onClick={() => handleScrollTo('selected-work')}
            className="magnetic-btn px-10 py-4.5 bg-[#D5A62B] hover:bg-[#C38E18] text-[#050505] font-extrabold rounded transition-all duration-300 shadow-[0_4px_20px_rgba(213,166,43,0.3)] hover:shadow-[0_4px_30px_rgba(213,166,43,0.55)] cursor-pointer flex items-center gap-2 group transform active:scale-95"
          >
            VIEW SELECTED WORK <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
          </button>
          <button
            onClick={() => handleScrollTo('contact')}
            className="magnetic-btn px-10 py-4.5 border border-[#D5A62B]/35 hover:border-[#D5A62B] text-[#EDE5D7] hover:text-[#050505] rounded bg-transparent hover:bg-[#F2EEE5] transition-all duration-300 flex items-center gap-2 cursor-pointer transform active:scale-95 shadow-md"
          >
            START A PROJECT <span className="group-hover:translate-x-1.5 transition-transform duration-300">→</span>
          </button>
        </div>

        {/* Integrated Statistics panel */}
        <div className="hero-info-strip w-full max-w-[1050px] border border-[#D5A62B]/18 rounded-[20px] bg-[#050504]/30 backdrop-blur-sm px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center select-none font-mono mt-2 z-20 relative overflow-hidden">
          {/* Column 1 */}
          <div className="flex flex-col items-center border-r border-[#F2EEE5]/5 last:border-r-0 max-md:border-r-0 max-md:border-b max-md:pb-4 last:max-md:border-b-0 last:max-md:pb-0">
            <div className="w-8 h-8 rounded-full bg-[#D5A62B]/5 flex items-center justify-center mb-2.5">
              <svg className="w-3.5 h-3.5 text-[#D5A62B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </div>
            <span className="text-2xl md:text-3xl font-black text-[#D5A62B] leading-none tracking-tight">01+</span>
            <span className="text-[7.5px] font-bold text-[#EDE5D7] uppercase tracking-widest mt-2">YEAR EXPERIENCE</span>
            <span className="text-[7px] text-[#918B80] uppercase tracking-wider mt-1">Creative expertise that delivers.</span>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col items-center border-r border-[#F2EEE5]/5 last:border-r-0 max-md:border-r-0 max-md:border-b max-md:pb-4 last:max-md:border-b-0 last:max-md:pb-0">
            <div className="w-8 h-8 rounded-full bg-[#D5A62B]/5 flex items-center justify-center mb-2.5">
              <svg className="w-3.5 h-3.5 text-[#D5A62B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                <line x1="7" y1="2" x2="7" y2="22"></line>
                <line x1="17" y1="2" x2="17" y2="22"></line>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <line x1="2" y1="7" x2="7" y2="7"></line>
                <line x1="2" y1="7" x2="2" y2="7"></line>
                <line x1="2" y1="17" x2="7" y2="17"></line>
                <line x1="17" y1="17" x2="22" y2="17"></line>
                <line x1="17" y1="7" x2="22" y2="7"></line>
              </svg>
            </div>
            <span className="text-2xl md:text-3xl font-black text-[#D5A62B] leading-none tracking-tight">150+</span>
            <span className="text-[7.5px] font-bold text-[#EDE5D7] uppercase tracking-widest mt-2">PROJECTS COMPLETED</span>
            <span className="text-[7px] text-[#918B80] uppercase tracking-wider mt-1">Turning ideas into impactful stories.</span>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col items-center border-r border-[#F2EEE5]/5 last:border-r-0 max-md:border-b max-md:pb-4 last:max-md:border-b-0 last:max-md:pb-0">
            <div className="w-8 h-8 rounded-full bg-[#D5A62B]/5 flex items-center justify-center mb-2.5">
              <svg className="w-3.5 h-3.5 text-[#D5A62B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <span className="text-2xl md:text-3xl font-black text-[#D5A62B] leading-none tracking-tight">ACTIVE</span>
            <span className="text-[7.5px] font-bold text-[#EDE5D7] uppercase tracking-widest mt-2">FOR FREELANCE</span>
            <span className="text-[7px] text-[#918B80] uppercase tracking-wider mt-1">Available for exciting new projects.</span>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col items-center last:border-r-0">
            <div className="w-8 h-8 rounded-full bg-[#D5A62B]/5 flex items-center justify-center mb-2.5">
              <svg className="w-3.5 h-3.5 text-[#D5A62B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <span className="text-2xl md:text-3xl font-black text-[#D5A62B] leading-none tracking-tight">DELHI</span>
            <span className="text-[7.5px] font-bold text-[#EDE5D7] uppercase tracking-widest mt-2">NEW DELHI, IN</span>
            <span className="text-[7px] text-[#918B80] uppercase tracking-wider mt-1">Based in India, working globally.</span>
          </div>
        </div>

      </div>

      {/* Decorative Bottom Explore indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[7px] text-[#B8B0A3]/30 tracking-[0.4em] select-none uppercase z-20 pointer-events-none animate-bounce">
        SCROLL TO EXPLORE ↓
      </div>

      {/* SVG Liquid Refraction Filter for Typography */}
      <svg className="absolute w-0 h-0 pointer-events-none" style={{ visibility: 'hidden' }}>
        <defs>
          <filter id="text-liquid-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="1" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" id="svg-displacement-map" />
          </filter>
        </defs>
      </svg>

    </section>
  );
};

export default Hero;

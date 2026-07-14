import React, { useRef, useEffect, useState } from 'react';
import GlitchText from '../common/GlitchText';
import { useCinematicSection } from '../../hooks/useCinematicSection';
import { gsap } from 'gsap';

interface Project {
  id: string;
  category: string;
  platform: string;
  url: string;
  thumbnail: string;
  aspect: string; // "16:9" or "9:16"
}

const longFormProject: Project = {
  id: "01",
  category: "LONG-FORM EDIT",
  platform: "YOUTUBE",
  url: "https://youtu.be/ROmWYtXgrIk?si=8O8vpwblACP2X8-d",
  thumbnail: "https://img.youtube.com/vi/ROmWYtXgrIk/maxresdefault.jpg",
  aspect: "16:9"
};

const documentaryProject: Project = {
  id: "02",
  category: "SHORT DOCUMENTARY",
  platform: "YOUTUBE SHORT",
  url: "https://youtube.com/shorts/y7HCAqF4S48?si=A4JXGKy74o2xFvRD",
  thumbnail: "https://img.youtube.com/vi/y7HCAqF4S48/maxresdefault.jpg",
  aspect: "9:16"
};

const shortFormCollection: Project[] = [
  {
    id: "03",
    category: "SHORT-FORM EDIT",
    platform: "YOUTUBE SHORT",
    url: "https://youtube.com/shorts/jBfwqO4643E?si=nSoYSRb6RlWe3JJ8",
    thumbnail: "https://img.youtube.com/vi/jBfwqO4643E/maxresdefault.jpg",
    aspect: "9:16"
  },
  {
    id: "04",
    category: "CREATIVE REEL // 01",
    platform: "INSTAGRAM",
    url: "https://www.instagram.com/reel/DYe0PRvsUoU/?igsh=bnptOXJsZmt6OWR2",
    thumbnail: "/assets/work/reel_DYe0PRvsUoU.jpg",
    aspect: "9:16"
  },
  {
    id: "05",
    category: "CREATIVE REEL // 02",
    platform: "INSTAGRAM",
    url: "https://www.instagram.com/reel/DYSlHjATSxo/?igsh=dmtieTF5MXU3dXMy",
    thumbnail: "/assets/work/reel_DYSlHjATSxo.jpg",
    aspect: "9:16"
  }
];

const PortfolioCard: React.FC<{
  project: Project;
  index: string;
  isFeatured?: boolean;
  isShort?: boolean;
}> = ({ project, index, isFeatured = false, isShort = false }) => {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}px`);

    if (window.innerWidth >= 1024) {
      const w = rect.width;
      const h = rect.height;
      const rX = ((y / h) - 0.5) * -3.0; // max ±1.5 deg tilt
      const rY = ((x / w) - 0.5) * 3.0;  // max ±1.5 deg tilt
      setTilt({ rotateX: rX, rotateY: rY });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isLandscape = project.aspect === "16:9";

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full border border-[rgba(201,154,46,0.18)] rounded-[8px] bg-[#0B0A08] overflow-hidden flex flex-col justify-between p-[clamp(16px,1.5vw,24px)] hover:border-[rgba(201,154,46,0.55)] transition-all duration-300 group shadow-sm h-full ${
        isFeatured 
          ? 'aspect-video' 
          : isShort 
            ? 'aspect-[9/12]' 
            : 'aspect-[9/14] lg:aspect-auto'
      }`}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.15s ease-out, border-color 0.3s ease',
        textDecoration: 'none'
      }}
    >
      {/* Viewfinder crosshairs decoration */}
      <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-portfolio-cream/25 group-hover:border-portfolio-accent transition-colors duration-500 z-20" />
      <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-portfolio-cream/25 group-hover:border-portfolio-accent transition-colors duration-500 z-20" />
      <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-portfolio-cream/25 group-hover:border-portfolio-accent transition-colors duration-500 z-20" />
      <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-portfolio-cream/25 group-hover:border-portfolio-accent transition-colors duration-500 z-20" />

      {/* Halftone / scanline simulation overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(238,231,216,0.012)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none z-10" />

      {/* Internal Vignette shadow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)] pointer-events-none z-10" />

      {/* Subtle film grain noise */}
      <div 
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay pointer-events-none z-10 bg-repeat" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)'/%3E%3C/svg%3E")` 
        }} 
      />

      {/* Very soft cursor-reactive amber light */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-15"
        style={{
          background: 'radial-gradient(circle 140px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(201, 154, 46, 0.08), transparent 80%)'
        }}
      />

      {/* Media Content Area */}
      <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#070706] parallax-image-container">
        {isLandscape ? (
          <img 
            src={project.thumbnail} 
            alt={project.category} 
            className="w-full h-full object-cover transition-all duration-[0.8s] ease-out group-hover:scale-[1.035] brightness-[0.77] group-hover:brightness-[0.92] contrast-[1.05] saturate-[0.85] group-hover:saturate-[0.95]"
          />
        ) : (
          <div className="relative w-full h-full overflow-hidden">
            <img 
              src={project.thumbnail} 
              alt="" 
              className="absolute inset-0 w-full h-full object-cover scale-[1.12] blur-[22px] brightness-[0.35] group-hover:brightness-[0.45] transition-all duration-[0.8s] ease-out group-hover:scale-[1.16]"
            />
            <div className="absolute inset-0 flex justify-center items-center">
              <div className="relative h-[88%] aspect-[9/16] shadow-2xl transition-transform duration-[0.8s] ease-out group-hover:scale-[1.035] flex items-center justify-center overflow-hidden">
                <img 
                  src={project.thumbnail} 
                  alt={project.category} 
                  className="h-full w-auto object-contain max-w-full brightness-[0.77] group-hover:brightness-[0.92] contrast-[1.05] saturate-[0.85] group-hover:saturate-[0.95]"
                />
                <div className="absolute inset-y-0 -left-6 w-6 bg-gradient-to-r from-transparent to-[#070706]/95 pointer-events-none" />
                <div className="absolute inset-y-0 -right-6 w-6 bg-gradient-to-l from-transparent to-[#070706]/95 pointer-events-none" />
              </div>
            </div>
          </div>
        )}

        {/* Subtle directional gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/18 to-black/5 z-10 pointer-events-none" />
      </div>

      {/* Top details bar */}
      <div className="flex justify-between items-center z-20 font-mono text-[9px] text-[#B8B0A3] uppercase select-none">
        <span>ARCHIVE ENTRY // {index}</span>
        <span className="tracking-[0.2em] font-semibold text-portfolio-accent">{project.platform}</span>
      </div>

      {/* Bottom Info Overlay */}
      <div className="flex justify-between items-end w-full z-20 mt-auto">
        <div className="flex flex-col items-start transition-transform duration-300 group-hover:-translate-y-1.5">
          <h4 className="font-sans text-[20px] md:text-[25px] tracking-[0.08em] font-black text-portfolio-cream uppercase leading-[1.1]">
            {project.category}
          </h4>
          <span className="text-[8px] tracking-[0.25em] text-[#D5A62B] font-mono uppercase mt-1.5 font-bold">
            {project.aspect === "9:16" ? "9:16 VERTICAL" : "16:9 WIDESCREEN"}
          </span>
        </div>

        {/* Watch Project indicator */}
        <div className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 font-mono text-[8px] font-bold text-portfolio-accent flex items-center gap-1 select-none pr-1">
          WATCH PROJECT <span className="text-[10px]">→</span>
        </div>
      </div>
    </a>
  );
};

const SelectedWork: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useCinematicSection(sectionRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal timeline
      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#selected-work',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });

      revealTl.fromTo(
        '.reveal-card-featured',
        { clipPath: 'inset(100% 0% 0% 0%)', autoAlpha: 0, y: 30 },
        { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, y: 0, duration: 1.0, ease: 'power3.out' }
      );

      revealTl.fromTo(
        '.reveal-card-documentary',
        { clipPath: 'inset(100% 0% 0% 0%)', autoAlpha: 0, y: 30 },
        { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, y: 0, duration: 1.0, ease: 'power3.out' },
        '-=0.9'
      );

      revealTl.fromTo(
        '.reveal-collection-header',
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.7'
      );

      revealTl.fromTo(
        '.reveal-card-short',
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.08 },
        '-=0.55'
      );

      // Subtle internal image parallax
      const parallaxCards = gsap.utils.toArray('.parallax-image-container');
      parallaxCards.forEach((container: any) => {
        const img = container.querySelector('img');
        if (img) {
          gsap.fromTo(img, 
            { yPercent: -4 },
            { 
              yPercent: 4, 
              ease: 'none',
              scrollTrigger: {
                trigger: container,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="selected-work" 
      className="site-section selected-work-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10"
    >
      <div 
        className="section-shell"
        style={{
          width: 'min(92vw, 1440px)',
          marginInline: 'auto'
        }}
      >
        
        {/* Header */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="cinematic-reveal section-number mb-2 text-portfolio-accent font-mono text-[10px] tracking-[0.3em]">
            07 / SELECTED WORK
          </div>

          <h2 className="section-heading resolve-text mb-4">
            <GlitchText 
              text="SELECTED WORK" 
              className="section-heading__main liquid-target text-portfolio-cream font-sans" 
              start="top 80%" 
            />
          </h2>

          <p className="cinematic-reveal lead-copy text-left text-portfolio-textMuted max-w-xl" data-delay="0.08">
            A selection of edits across short-form, documentary, and widescreen formats.
          </p>
          <div className="section-divider cinematic-reveal bg-portfolio-cream/10 my-4" aria-hidden="true" />
        </div>

        {/* Project grid container (starts 64px to 90px after divider) */}
        <div className="mt-16 flex flex-col gap-8 md:gap-10">
          
          {/* Row 1: Featured (span 8) + Documentary (span 4) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(18px,1.5vw,28px)] items-stretch">
            {/* Featured Long-Form Widescreen (Landscape) */}
            <div className="lg:col-span-8 h-full reveal-card-featured">
              <PortfolioCard project={longFormProject} index="01" isFeatured />
            </div>
            
            {/* Documentary (Vertical Centered aspect layout) */}
            <div className="lg:col-span-4 h-full reveal-card-documentary">
              <PortfolioCard project={documentaryProject} index="02" />
            </div>
          </div>

          {/* Row 2: Short-Form Collection Header and 3 simultaneous cards */}
          <div className="mt-4 flex flex-col gap-6 w-full">
            <div className="flex flex-col items-start text-left border-l border-portfolio-accent/30 pl-4 py-1.5 reveal-collection-header">
              <span className="font-mono text-[9px] font-bold text-portfolio-accent tracking-[0.35em] uppercase">
                03 // SHORT-FORM COLLECTION
              </span>
              <h3 className="font-sans font-black text-lg text-portfolio-cream tracking-wider uppercase mt-1">
                SELECTED SHORTS
              </h3>
            </div>

            {/* Grid display: 3 columns on desktop/tablet, horizontal scroll-snap on mobile */}
            <div className="flex sm:grid sm:grid-cols-3 gap-[clamp(16px,1.5vw,28px)] overflow-x-auto sm:overflow-x-visible snap-x snap-mandatory scrollbar-none pb-4 sm:pb-0 w-full">
              {shortFormCollection.map((short, idx) => (
                <div 
                  key={short.id} 
                  className="min-w-[82vw] sm:min-w-0 snap-center h-full reveal-card-short flex flex-col"
                >
                  <PortfolioCard project={short} index={`0${idx + 3}`} isShort />
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default SelectedWork;

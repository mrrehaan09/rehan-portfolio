import React from 'react';
import { portfolioData } from '../../data/portfolio';

const FeaturedWork: React.FC = () => {
  const project = portfolioData.projects[0];

  return (
    <section
      id="featured-work"
      className="portfolio-section flex flex-col justify-center items-center min-h-screen relative overflow-hidden bg-portfolio-bg py-20"
    >
      <div className="absolute top-0 left-[10%] w-[1px] h-full bg-portfolio-accent/5 pointer-events-none" />
      <div className="absolute top-0 right-[10%] w-[1px] h-full bg-portfolio-accent/5 pointer-events-none" />

      {/* Title Header */}
      <div className="w-full max-w-6xl mb-8 md:mb-12 flex justify-between items-end z-20 feat-header">
        <div className="flex flex-col">
          <span className="text-[10px] tracking-[0.4em] text-portfolio-accent font-semibold uppercase mb-2">
            04 // FEATURED WORK
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-portfolio-cream uppercase">
            {project.title}
          </h2>
        </div>
        <div className="text-right hidden md:block font-mono">
          <span className="text-[11px] tracking-[0.3em] text-portfolio-accent uppercase block">
            {project.category.toUpperCase()} WORK
          </span>
          <span className="text-[9px] tracking-[0.2em] text-portfolio-textMuted block mt-1">
            CLIENT // {project.client.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Cinematic Media Frame (CSS view-finder placeholder) */}
      <div className="w-full max-w-5xl aspect-video rounded-lg overflow-hidden border border-portfolio-accent/15 relative z-10 feat-video-container gold-glow-subtle bg-gradient-to-br from-[#1c1511] to-[#0d0a08] flex items-center justify-center select-none">
        
        {/* VIEW-FINDER DESIGN */}
        
        {/* Subtle center grid lines */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-full h-[1px] bg-portfolio-accent/5" />
          <div className="absolute h-full w-[1px] bg-portfolio-accent/5" />
        </div>

        {/* Viewfinder corner brackets */}
        <div className="absolute inset-8 border-portfolio-accent/30 border-0 pointer-events-none">
          {/* Top Left */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-portfolio-accent/40" />
          {/* Top Right */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-portfolio-accent/40" />
          {/* Bottom Left */}
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-portfolio-accent/40" />
          {/* Bottom Right */}
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-portfolio-accent/40" />
        </div>

        {/* Central Gold Play Icon / Loader */}
        <div className="flex flex-col items-center gap-4 z-20 cursor-pointer group pointer-events-auto">
          <div className="w-16 h-16 rounded-full border border-portfolio-accent/30 flex items-center justify-center group-hover:border-portfolio-accent group-hover:scale-105 transition-all duration-500 ease-out bg-portfolio-bg/40 backdrop-blur-sm relative">
            {/* Center play triangle */}
            <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-l-[14px] border-l-portfolio-accent ml-1.5" />
            
            {/* Dashed outer spinner */}
            <div className="absolute inset-[-4px] rounded-full border border-dashed border-portfolio-accent/15 animate-[spin_20s_linear_infinite]" />
          </div>
          <span className="text-[10px] tracking-[0.4em] text-portfolio-accent font-semibold uppercase group-hover:text-portfolio-cream transition-colors duration-300">
            LOAD EDIT TIMELINE
          </span>
        </div>

        {/* Technical HUD details */}
        <div className="absolute bottom-4 left-6 flex items-center gap-3 select-none pointer-events-none font-mono">
          <span className="w-2.5 h-2.5 rounded-full bg-portfolio-accent animate-pulse" />
          <span className="text-[9px] tracking-[0.2em] text-portfolio-cream">
            FEED // ARCHIVE_ACTIVE
          </span>
        </div>

        <div className="absolute bottom-4 right-6 select-none pointer-events-none font-mono text-[9px] tracking-[0.2em] text-portfolio-textMuted">
          TC // 00:01:24:12  //  23.976 FPS
        </div>

        <div className="absolute top-4 left-6 select-none pointer-events-none font-mono text-[9px] tracking-[0.2em] text-portfolio-textMuted">
          REC // {project.role.toUpperCase()}
        </div>

        <div className="absolute top-4 right-6 select-none pointer-events-none font-mono text-[9px] tracking-[0.2em] text-portfolio-textMuted">
          3840 x 2160 // 4K RAW
        </div>
      </div>

      {/* Description below */}
      <div className="w-full max-w-5xl mt-8 flex flex-col md:flex-row gap-6 md:gap-12 justify-between items-start z-20 feat-desc-container font-mono">
        <p className="text-xs md:text-sm text-portfolio-textMuted leading-relaxed uppercase tracking-wider max-w-2xl font-light">
          {project.description}
        </p>
        <span className="text-[10px] tracking-[0.3em] font-semibold text-portfolio-accent uppercase border-b border-portfolio-accent/30 pb-0.5 pointer-events-none">
          SYSTEM COMPILER READY
        </span>
      </div>
    </section>
  );
};

export default FeaturedWork;

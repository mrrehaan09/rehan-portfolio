import React, { useState, useRef, useEffect } from 'react';
import rehanPortrait from '../../assets/images/rehan-portrait.png';
import { portfolioData } from '../../data/portfolio';

const CreativeAccessCard: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const container = containerRef.current;
    if (!card || !container || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const xc = rect.width / 2;
    const yc = rect.height / 2;

    const angleX = (yc - y) / yc * 10;
    const angleY = (x - xc) / xc * 10;

    card.style.transform = `rotateY(${angleY + (isFlipped ? 180 : 0)}deg) rotateX(${angleX}deg)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `rotateY(${isFlipped ? 180 : 0}deg) rotateX(0deg)`;
  };

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `rotateY(${isFlipped ? 180 : 0}deg) rotateX(0deg)`;
  }, [isFlipped]);

  return (
    <div
      ref={containerRef}
      className="card-container relative w-full select-none cursor-pointer flex flex-col items-center gap-4"
      style={{
        maxWidth: '540px',
        aspectRatio: '1.586',
        perspective: '1500px',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsFlipped(!isFlipped)}
      role="button"
      aria-label="Rehan's Creative Access Pass. Click to flip."
    >
      {/* 3D Flipping Body */}
      <div
        ref={cardRef}
        className="card-body relative w-full h-full rounded-2xl transition-transform duration-700 ease-out border border-[#1b1a18]/15"
        style={{
          transformStyle: 'preserve-3d',
          boxShadow: '0 15px 35px -5px rgba(27, 26, 24, 0.06), 0 0 20px rgba(184, 142, 60, 0.02)',
        }}
      >
        {/* ========================================================
            FRONT FACE (VINTAGE NEWSPAPER STYLE PASS)
            ======================================================== */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl bg-[#F2EBDC] p-6 flex flex-col justify-between overflow-hidden border border-[#1b1a18]/10"
          style={{
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Subtle print overlay / paper grain */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(26,25,23,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(26,25,23,0.012)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

          {/* Top Pass Header */}
          <div className="flex justify-between items-center z-10 border-b border-[#1b1a18]/15 pb-2.5">
            <span className="text-[9px] tracking-[0.3em] font-extrabold text-[#6A655C] font-mono">
              CREATIVE ACCESS PASS
            </span>
            <span className="text-[9px] tracking-[0.2em] font-black text-portfolio-accent font-mono">
              001
            </span>
          </div>

          {/* Middle: Portrait & Details */}
          <div className="flex gap-6 items-stretch my-auto z-10">
            {/* Grayscaled Portrait with corner brackets */}
            <div className="relative shrink-0 w-[120px] aspect-[4/5] bg-[#EAE3D2] border border-[#1b1a18]/15 rounded p-1 shadow-inner">
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-portfolio-accent" />
              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-portfolio-accent" />
              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-portfolio-accent" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-portfolio-accent" />
              
              <img
                src={rehanPortrait}
                alt="Rehan Ahmad"
                className="w-full h-full object-cover rounded-[1px] grayscale contrast-110 brightness-[0.98]"
                loading="eager"
              />
            </div>

            {/* Information Grid */}
            <div className="flex flex-col justify-between py-0.5 text-[#1b1a18]">
              <div>
                <h3 className="text-xl md:text-2xl font-black tracking-tight leading-none font-sans uppercase">
                  {portfolioData.identity.displayName} AHMAD
                </h3>
                <span className="text-[8px] tracking-[0.25em] font-bold text-portfolio-accent mt-1.5 block uppercase font-mono">
                  {portfolioData.identity.role}
                </span>
              </div>

              {/* Factual details */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-2">
                <div>
                  <span className="text-[7.5px] tracking-widest text-[#6A655C] font-mono font-bold block">
                    LOCATION
                  </span>
                  <span className="text-[10px] font-black text-[#1b1a18] uppercase">
                    DELHI, INDIA
                  </span>
                </div>
                <div>
                  <span className="text-[7.5px] tracking-widest text-[#6A655C] font-mono font-bold block">
                    EXPERIENCE
                  </span>
                  <span className="text-[10px] font-black text-[#1b1a18] uppercase">
                    01+ YEAR
                  </span>
                </div>
                <div>
                  <span className="text-[7.5px] tracking-widest text-[#6A655C] font-mono font-bold block">
                    STATUS
                  </span>
                  <span className="text-[10px] font-black text-[#1b1a18] uppercase">
                    AVAILABLE FOR FREELANCE
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Barcode and details */}
          <div className="flex items-center justify-between border-t border-[#1b1a18]/15 pt-2.5 z-10">
            <div className="flex flex-col items-start gap-0.5 text-left font-mono">
              <span className="text-[6.5px] tracking-wider text-[#6A655C] font-bold uppercase">SPECIALITY</span>
              <span className="text-[8px] font-bold text-[#1b1a18] uppercase">VISUAL STORYTELLING / CINEMATIC EDITING / COLOR GRADING</span>
            </div>

            {/* Vintage style Barcode */}
            <div className="h-5 flex items-stretch gap-[1.5px] opacity-75 shrink-0 pl-4">
              <div className="w-[2px] bg-[#1b1a18]" />
              <div className="w-[1px] bg-[#1b1a18]" />
              <div className="w-[3px] bg-[#1b1a18]" />
              <div className="w-[1px] bg-[#1b1a18]" />
              <div className="w-[2px] bg-[#1b1a18]" />
              <div className="w-[4px] bg-[#1b1a18]" />
              <div className="w-[1px] bg-[#1b1a18]" />
              <div className="w-[3px] bg-[#1b1a18]" />
              <div className="w-[1px] bg-[#1b1a18]" />
              <div className="w-[2px] bg-[#1b1a18]" />
            </div>
          </div>
        </div>

        {/* ========================================================
            BACK FACE (VINTAGE NEWSPAPER STYLE PASS)
            ======================================================== */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl bg-[#EAE3D2] p-6 flex flex-col justify-between overflow-hidden border border-[#1b1a18]/10"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          {/* Dash border interior */}
          <div className="absolute inset-3 border border-dashed border-[#1b1a18]/15 rounded-xl pointer-events-none" />

          {/* Corner brackets */}
          <div className="absolute inset-5 border-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-portfolio-accent/40" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-portfolio-accent/40" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-portfolio-accent/40" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-portfolio-accent/40" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.02]">
            <span className="text-4xl font-extrabold tracking-widest uppercase">
              STORY BEFORE EFFECTS
            </span>
          </div>

          {/* Header */}
          <div className="flex flex-col items-center text-center mt-2.5 z-10">
            <h4 className="text-lg font-black tracking-widest text-[#1b1a18] font-sans">
              REHAN AHMAD
            </h4>
            <span className="text-[8px] tracking-[0.4em] font-semibold text-[#6A655C] uppercase mt-0.5 font-mono">
              CREATIVE VIDEO EDITOR
            </span>
          </div>

          {/* Philosophy Statement */}
          <div className="flex flex-col items-center text-center my-auto z-10 max-w-sm mx-auto">
            <span className="text-base font-serif italic text-portfolio-accent mb-1.5 font-semibold">
              “STORY BEFORE EFFECTS.”
            </span>
            <div className="flex flex-col gap-0.5 text-[8.5px] tracking-wider text-[#1b1a18]/70 font-black font-mono uppercase">
              <p>EVERY CUT SHOULD HAVE A PURPOSE.</p>
              <p>EVERY TRANSITION SHOULD SUPPORT THE RHYTHM.</p>
              <p>EVERY FRAME SHOULD MOVE THE STORY FORWARD.</p>
            </div>
          </div>

          {/* Core Focus Areas */}
          <div className="border-t border-[#1b1a18]/15 pt-2.5 flex flex-col items-center z-10">
            <span className="text-[7.5px] tracking-widest text-portfolio-accent font-bold font-mono uppercase mb-0.5">
              CORE FOCUS
            </span>
            <span className="text-[8.5px] tracking-widest text-[#6A655C] font-bold text-center leading-relaxed font-sans">
              VIDEO EDITING &nbsp;•&nbsp; VISUAL STORYTELLING &nbsp;•&nbsp; MOTION GRAPHICS<br />
              CINEMATIC EDITING &nbsp;•&nbsp; COLOR GRADING &nbsp;•&nbsp; SOCIAL CONTENT
            </span>
          </div>
        </div>
      </div>

      {/* Flip Help Tip */}
      <span className="text-[7.5px] tracking-[0.3em] font-mono text-[#6A655C]/40 uppercase animate-pulse select-none">
        {isFlipped ? 'CLICK TO VIEW DETAILS' : 'CLICK TO FLIP ACCESS PASS'}
      </span>
    </div>
  );
};

export default CreativeAccessCard;

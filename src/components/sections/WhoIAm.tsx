import React from 'react';
import { portfolioData } from '../../data/portfolio';

const WhoIAm: React.FC = () => {
  return (
    <section
      id="who-i-am"
      className="portfolio-section flex flex-col justify-center items-center min-h-screen relative overflow-hidden bg-portfolio-bg py-20"
    >
      {/* Editorial layout borders */}
      <div className="absolute top-0 left-[10%] w-[1px] h-full bg-portfolio-accent/5 pointer-events-none" />
      <div className="absolute top-0 right-[10%] w-[1px] h-full bg-portfolio-accent/5 pointer-events-none" />

      {/* Background Watermark */}
      <div className="absolute left-[8%] bottom-[10%] text-9xl font-extrabold text-portfolio-accent/[0.01] pointer-events-none select-none tracking-tighter uppercase font-serif italic">
        REHAN
      </div>

      <div className="w-full max-w-6xl z-20 flex flex-col items-start gap-12">
        {/* Section counter and title */}
        <div className="who-iam-header">
          <span className="text-[10px] tracking-[0.4em] text-portfolio-accent font-semibold uppercase block mb-2">
            03 // IDENTITY PROFILE
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-portfolio-cream uppercase leading-[0.95] flex flex-col">
            <span>THE PERSON</span>
            <span className="font-serif italic font-medium mt-1 text-portfolio-accent text-3xl md:text-5xl tracking-normal lowercase">behind the edit.</span>
          </h2>
          <div className="h-[1px] w-24 bg-portfolio-accent/20 mt-6" />
        </div>

        {/* Content columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-start">
          
          {/* Left / Main Copy - 7 cols */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left who-iam-left text-portfolio-cream/90 uppercase text-sm md:text-base leading-relaxed tracking-wider font-light">
            <p className="font-semibold text-portfolio-cream">
              I’M REHAN, A CREATIVE VIDEO EDITOR BASED IN DELHI.
            </p>
            <p>
              FOR THE PAST YEAR, I’VE BEEN LEARNING HOW TO TURN RAW FOOTAGE INTO SOMETHING PEOPLE ACTUALLY WANT TO KEEP WATCHING — THROUGH PACING, VISUAL RHYTHM, SOUND, MOTION AND STORY.
            </p>
            <p>
              MY WORK RANGES FROM SHORT-FORM CONTENT AND SOCIAL EDITS TO DOCUMENTARY-DRIVEN VIDEOS, BRAND VISUALS AND MOTION GRAPHICS.
            </p>
            <p className="border-t border-portfolio-accent/15 pt-6 font-semibold text-portfolio-accent">
              I DON’T BELIEVE EVERY EDIT NEEDS MORE EFFECTS. <br />
              I BELIEVE IT NEEDS THE RIGHT DECISIONS.
            </p>
          </div>

          {/* Right / Visual Principles - 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-6 who-iam-right">
            <span className="text-[9px] tracking-[0.3em] text-portfolio-accent font-mono font-bold uppercase mb-2 block">
              [ THE CORE PRINCIPLES ]
            </span>
            
            <div className="flex flex-col gap-6 w-full">
              {[
                { num: "01", title: "RHYTHM", desc: "KNOWING WHEN TO CUT — AND WHEN NOT TO." },
                { num: "02", title: "CLARITY", desc: "MAKING EVERY FRAME EASY TO FOLLOW." },
                { num: "03", title: "EMOTION", desc: "MAKING THE VIEWER FEEL SOMETHING." },
                { num: "04", title: "PURPOSE", desc: "MAKING EVERY CREATIVE CHOICE SERVE THE STORY." }
              ].map((principle) => (
                <div key={principle.num} className="flex gap-4 items-start border-l border-portfolio-accent/10 hover:border-portfolio-accent/30 pl-4 py-1 transition-colors duration-300">
                  <span className="text-[10px] font-mono text-portfolio-accent font-bold mt-0.5">{principle.num}</span>
                  <div>
                    <span className="block text-xs font-bold tracking-[0.2em] text-portfolio-cream uppercase">{principle.title}</span>
                    <span className="block text-[10px] tracking-widest text-portfolio-textMuted uppercase font-light mt-1">{principle.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Metadata strip */}
        <div className="w-full border-t border-portfolio-accent/10 pt-8 flex flex-wrap justify-between gap-6 text-[9px] tracking-[0.3em] font-mono text-portfolio-textMuted uppercase who-iam-footer mt-6">
          <span>REGISTRY // {portfolioData.identity.fullName}</span>
          <span>LANGUAGES // {portfolioData.identity.languages.join(' / ')}</span>
          <span>{portfolioData.identity.availability}</span>
        </div>

      </div>
    </section>
  );
};

export default WhoIAm;

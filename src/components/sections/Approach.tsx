import React, { useRef, useState } from 'react';
import GlitchText from '../common/GlitchText';
import { useCinematicSection } from '../../hooks/useCinematicSection';

const Approach: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useCinematicSection(sectionRef);

  const pillars = [
    { num: '01', title: 'RHYTHM', desc: 'How the story moves.' },
    { num: '02', title: 'CLARITY', desc: 'How easily the viewer follows it.' },
    { num: '03', title: 'EMOTION', desc: 'What the viewer feels.' },
    { num: '04', title: 'PURPOSE', desc: 'Why every creative choice exists.' },
  ];

  return (
    <section ref={sectionRef} id="approach" className="site-section approach-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10 relative overflow-hidden">
      
      {/* Abstract Lens Light Atmosphere behind the content */}
      <div className="absolute right-0 top-0 w-[45%] h-full z-0 pointer-events-none opacity-40 select-none flex items-center justify-center">
        <div className="lens-glow-atmospheric absolute w-[340px] h-[340px] opacity-60" />
        <div className="lens-optical-ring absolute w-[200px] h-[200px] opacity-35" />
        <div className="lens-optical-ring absolute w-[120px] h-[120px] opacity-20" />
      </div>

      <div className="section-shell max-w-[1280px] z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start w-full">
          
          {/* Left Column: Story before effects - spans 6 cols */}
          <div className="w-full lg:col-span-6 flex flex-col items-start text-left relative z-10">
            <div className="cinematic-reveal section-number mb-2 text-portfolio-accent">03 / APPROACH</div>

            <h2 className="section-heading resolve-text mb-6">
              <GlitchText text="STORY" className="section-heading__main liquid-target text-portfolio-cream font-sans" start="top 78%" />
              <span className="section-heading__script text-portfolio-accent">before effects.</span>
            </h2>

            <div className="section-divider cinematic-reveal bg-portfolio-cream/10 my-4" aria-hidden="true" />

            <div className="approach-body flex flex-col gap-6 text-left text-portfolio-cream/85">
              <p className="cinematic-reveal text-sm font-bold text-portfolio-cream text-left leading-relaxed" data-delay="0.08">
                A strong edit isn't defined by how many effects it uses.
              </p>
              <p className="cinematic-reveal text-portfolio-textMuted font-medium text-xs leading-relaxed text-left" data-delay="0.14">
                It starts with understanding the footage: what needs energy, what needs space, where sound should lead, and when the visuals should speak for themselves.
              </p>
              
              {/* Boxed quote matching reference image layout */}
              <div className="cinematic-reveal border border-portfolio-cream/10 rounded p-5 bg-portfolio-cardBg mt-6 w-full text-center" data-delay="0.22">
                <span className="block text-[10px] tracking-[0.25em] font-extrabold text-portfolio-textMuted uppercase mb-2 font-mono">[ APPROACH PHILOSOPHY ]</span>
                <p className="text-[11px] font-bold text-portfolio-cream uppercase tracking-wider">
                  THE EFFECT SHOULD NEVER BECOME THE STORY.<br />
                  IT SHOULD HELP TELL IT.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive principles - spans 6 cols */}
          <div className="w-full lg:col-span-6 flex flex-col items-start lg:pl-8 text-left relative z-10">
            <div className="cinematic-reveal micro-label text-portfolio-textMuted uppercase tracking-widest font-mono text-[9px] font-bold mb-6">
              I BUILD EDITS AROUND FOUR THINGS:
            </div>
            
            <div className="principles-list w-full cinematic-reveal flex flex-col" data-delay="0.18">
              {pillars.map((p, i) => {
                const isHovered = hoveredIndex === i;
                const isAnyHovered = hoveredIndex !== null;

                return (
                  <div
                    key={p.title}
                    className={`py-4 border-b border-portfolio-cream/10 flex flex-col gap-1 transition-all duration-300 origin-left ${
                      isAnyHovered && !isHovered ? 'opacity-30 scale-[0.98]' : 'opacity-100'
                    }`}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div className="flex gap-4 items-center">
                      <span className="text-portfolio-accent font-mono font-bold text-xs">
                        0{p.num}
                      </span>
                      
                      {/* Interactive warp target */}
                      <h3 className="liquid-target text-xl md:text-2xl font-black text-portfolio-cream tracking-wider uppercase">
                        {p.title}
                      </h3>
                    </div>

                    {/* Description resolves smoothly */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isHovered ? 'max-h-12 opacity-100 mt-2 pl-8' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-xs text-portfolio-textMuted uppercase tracking-widest font-mono font-semibold">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Approach;

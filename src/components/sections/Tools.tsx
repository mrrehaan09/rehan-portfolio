import React, { useRef } from 'react';
import { useCinematicSection } from '../../hooks/useCinematicSection';

const toolset = [
  { num: '01', name: 'PREMIERE PRO', role: 'PRIMARY EDITING' },
  { num: '02', name: 'AFTER EFFECTS', role: 'MOTION & COMPOSITING' },
  { num: '03', name: 'CAPCUT', role: 'FAST SOCIAL WORKFLOW' },
  { num: '04', name: 'PHOTOSHOP', role: 'VISUAL ASSETS' },
];

const Tools: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useCinematicSection(sectionRef);

  return (
    <section ref={sectionRef} id="tools" className="site-section tools-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10">
      <div className="section-shell max-w-[1280px]">
        <div className="cinematic-reveal section-number mb-6 text-left text-portfolio-accent">06 / TOOLS</div>
        
        {/* Horizontal Editorial Tool Index Rail */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 w-full cinematic-reveal" data-delay="0.08">
          {toolset.map((tool) => (
            <div
              key={tool.name}
              className="flex flex-col items-start text-left border-l border-portfolio-cream/10 pl-5 py-3 hover:border-portfolio-accent transition-colors duration-300 group relative"
            >
              <div className="absolute left-0 top-0 h-0 w-[1.5px] bg-portfolio-accent group-hover:h-full transition-all duration-300 origin-top" />

              <div className="flex gap-2.5 items-center mb-3">
                <span className="text-[9px] font-mono text-portfolio-accent font-bold group-hover:-translate-y-1 transition-transform duration-300">
                  {tool.num}
                </span>
                
                <span className="text-[8px] tracking-[0.25em] font-bold text-portfolio-textMuted uppercase font-mono">
                  {tool.role}
                </span>
              </div>

              <span className="liquid-target text-xl md:text-2xl font-black tracking-[0.05em] text-portfolio-cream group-hover:text-portfolio-accent transition-colors duration-300 uppercase leading-none font-sans">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;

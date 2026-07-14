import React, { useRef } from 'react';
import GlitchText from '../common/GlitchText';
import { useCinematicSection } from '../../hooks/useCinematicSection';

const capData = [
  {
    num: '01',
    title: 'SHORT-FORM',
    items: ['REELS', 'SOCIAL MEDIA CONTENT', 'FAST-PACED EDITS', 'CAPTIONS'],
  },
  {
    num: '02',
    title: 'LONG-FORM',
    items: ['YOUTUBE VIDEOS', 'DOCUMENTARY EDITING', 'STORY-DRIVEN CONTENT'],
  },
  {
    num: '03',
    title: 'VISUAL CRAFT',
    items: ['MOTION GRAPHICS', 'COLOR GRADING', 'SOUND DESIGN'],
  },
  {
    num: '04',
    title: 'CREATIVE PROJECTS',
    items: ['BRAND VIDEOS', 'WEDDING EDITING', 'GAMING CONTENT'],
  },
];

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useCinematicSection(sectionRef);

  return (
    <section ref={sectionRef} id="capabilities" className="site-section capabilities-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10">
      <div className="section-shell max-w-[1280px]">
        
        {/* Heading */}
        <div className="capabilities-heading mb-10">
          <div className="cinematic-reveal section-number mb-2 text-portfolio-accent">04 / CAPABILITIES</div>
          <h2 className="section-heading resolve-text mb-6">
            <GlitchText
              text="EDITING ACROSS STORIES, SCREENS AND FORMATS"
              className="section-heading__main capabilities-title liquid-target text-portfolio-cream font-sans"
              start="top 80%"
            >
              EDITING ACROSS
              <br />
              STORIES, SCREENS
              <br />
              AND FORMATS.
            </GlitchText>
          </h2>
          <div className="section-divider cinematic-reveal bg-portfolio-cream/10 my-4" aria-hidden="true" />
        </div>

        {/* Paper-styled editorial directory grid */}
        <div className="capabilities-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-portfolio-cream/10 bg-portfolio-cardBg cinematic-reveal" data-delay="0.16">
          {capData.map((cat, index) => (
            <article
              key={cat.num}
              className={`capability-column p-8 border-portfolio-cream/10 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${
                index < 3 ? 'lg:border-r border-b lg:border-b-0' : 'border-b lg:border-b-0'
              }`}
              style={{ minHeight: '320px' }}
            >
              {/* Subtle hover soft light reflection */}
              <div className="absolute inset-0 bg-radial-gradient from-portfolio-cream/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: 'radial-gradient(circle at center, rgba(184, 142, 60, 0.015) 0%, transparent 70%)' }} />

              {/* Small horizontal scan line accent on hover */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-portfolio-accent/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />

              <div>
                {/* Large Subtle Number */}
                <span className="block text-4xl font-extrabold text-portfolio-cream/5 group-hover:text-portfolio-accent/20 transition-colors duration-300 font-mono mb-4">
                  {cat.num}
                </span>

                {/* Heading with slight shift on hover */}
                <h3 className="liquid-target text-lg font-black text-portfolio-cream uppercase tracking-wider mb-6 group-hover:translate-x-1 transition-transform duration-300">
                  {cat.title}
                </h3>
              </div>

              {/* Items List */}
              <ul className="flex flex-col gap-2.5 z-10 text-left">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="text-xs tracking-widest text-portfolio-textMuted font-bold uppercase hover:text-portfolio-cream transition-colors duration-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import React, { useRef } from 'react';
import GlitchText from '../common/GlitchText';
import CreativeAccessCard from '../common/CreativeAccessCard';
import { useCinematicSection } from '../../hooks/useCinematicSection';

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  useCinematicSection(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="site-section about-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10">
      <div className="section-shell max-w-[1280px]">
        
        {/* Editorial newspaper layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start w-full">
          
          {/* Left Column: Article copy & Pull Quote - spans 7 cols */}
          <div className="w-full lg:col-span-7 flex flex-col items-start text-left">
            <div className="cinematic-reveal section-number mb-2 text-portfolio-accent">02 / THE PERSON</div>

            <h2 className="section-heading resolve-text mb-6">
              <GlitchText text="THE PERSON" className="section-heading__main liquid-target text-portfolio-cream font-sans" start="top 80%" />
              <span className="section-heading__script text-portfolio-accent">behind the edit.</span>
            </h2>

            <div className="section-divider cinematic-reveal bg-portfolio-cream/10 my-4" aria-hidden="true" />

            {/* Newspaper article layout split in columns on larger desktop */}
            <div className="about-body flex flex-col md:grid md:grid-cols-2 gap-6 text-left text-portfolio-cream/85 text-[13px] leading-relaxed">
              <div className="flex flex-col gap-4">
                <p className="cinematic-reveal font-bold text-portfolio-cream text-sm tracking-wide" data-delay="0.08">
                  I’m Rehan, a video editor based in Delhi, India.
                </p>
                <p className="cinematic-reveal text-portfolio-textMuted font-medium" data-delay="0.14">
                  For the past year, I’ve been focused on turning raw footage into clear, engaging stories — learning how pacing, sound, motion and emotion can completely change the way a video feels.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="cinematic-reveal text-portfolio-textMuted font-medium" data-delay="0.2">
                  My work includes short-form content, YouTube videos, documentary-driven edits, brand visuals and motion graphics.
                </p>
                <p className="cinematic-reveal text-portfolio-textMuted font-medium" data-delay="0.26">
                  I care less about adding effects for the sake of it, and more about making every creative decision support the story.
                </p>
              </div>
            </div>

            {/* Pull Quote */}
            <blockquote className="cinematic-reveal w-full border-t-2 border-b-2 border-portfolio-cream/10 py-5 mt-8 text-left text-portfolio-cream" data-delay="0.32">
              <p className="font-serif italic text-base md:text-lg leading-relaxed text-portfolio-cream font-bold">
                “GOOD EDITING ISN'T ABOUT SHOWING EVERY TECHNIQUE. IT'S ABOUT KNOWING WHICH ONE THE STORY NEEDS.”
              </p>
              <cite className="block text-[9px] font-mono font-black text-portfolio-accent uppercase mt-2 select-none tracking-widest text-right">
                — R.A.
              </cite>
            </blockquote>
          </div>

          {/* Right Column: Creative pass - spans 5 cols */}
          <div className="w-full lg:col-span-5 flex justify-center items-center lg:pt-14 cinematic-reveal" data-delay="0.2">
            <div className="w-full py-4 lg:py-0 flex justify-center">
              <CreativeAccessCard />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

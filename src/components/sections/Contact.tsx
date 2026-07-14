import React, { useRef } from 'react';
import { portfolioData } from '../../data/portfolio';
import GlitchText from '../common/GlitchText';
import { useCinematicSection } from '../../hooks/useCinematicSection';

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useCinematicSection(sectionRef);

  const { contact } = portfolioData;
  const cleanPhone = contact.phone.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}`;

  return (
    <section ref={sectionRef} id="contact" className="site-section contact-section py-20 bg-portfolio-bg border-b border-portfolio-cream/10">
      <div className="section-shell contact-shell flex flex-col items-center text-center max-w-[1280px]">
        <div className="cinematic-reveal section-number mb-6 text-portfolio-accent">08 / CONTACT</div>

        {/* Big news statement */}
        <h2 className="contact-heading resolve-text flex flex-col gap-2 items-center mb-6 text-portfolio-cream font-sans">
          <span>HAVE FOOTAGE.</span>
          <span>HAVE AN IDEA.</span>
          <span>HAVE A STORY.</span>
        </h2>

        {/* Editorial script text */}
        <div className="contact-turn cinematic-reveal mb-8" data-delay="0.12">
          <GlitchText
            text="Let's turn it into something worth watching"
            className="contact-turn__text liquid-target text-portfolio-accent"
            start="top 78%"
          >
            Let's turn it into
            <br />
            something worth watching.
          </GlitchText>
        </div>

        <p className="cinematic-reveal contact-subcopy text-portfolio-textMuted font-bold uppercase tracking-[0.25em] text-xs mb-10 font-mono" data-delay="0.2">
          AVAILABLE FOR FREELANCE VIDEO EDITING PROJECTS.
        </p>

        {/* Primary Call to Action Button */}
        <div className="cinematic-reveal mb-12" data-delay="0.28">
          <a
            ref={ctaRef}
            className="project-cta inline-flex items-center justify-center min-h-[3.5rem] px-8 bg-portfolio-cream hover:bg-portfolio-accent text-portfolio-bg hover:text-portfolio-bg font-extrabold tracking-[0.2em] text-xs rounded transition-all duration-300 shadow-md cursor-pointer"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            START A PROJECT
          </a>
        </div>

        {/* Secondary Contact Channels matching approved links */}
        <div className="contact-methods cinematic-reveal flex flex-wrap justify-center gap-6 md:gap-10 mb-10" data-delay="0.36">
          <a
            href={`mailto:${contact.email}`}
            className="text-xs tracking-[0.2em] font-bold text-portfolio-textMuted hover:text-portfolio-cream transition-colors duration-300 relative group font-mono"
          >
            EMAIL
            <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-portfolio-accent group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] font-bold text-portfolio-textMuted hover:text-portfolio-cream transition-colors duration-300 relative group font-mono"
          >
            WHATSAPP
            <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-portfolio-accent group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] font-bold text-portfolio-textMuted hover:text-portfolio-cream transition-colors duration-300 relative group font-mono"
          >
            INSTAGRAM
            <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-portfolio-accent group-hover:w-full transition-all duration-300" />
          </a>
          <a
            href={contact.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] font-bold text-portfolio-textMuted hover:text-portfolio-cream transition-colors duration-300 relative group font-mono"
          >
            YOUTUBE
            <span className="absolute bottom-[-4px] left-0 w-0 h-[1px] bg-portfolio-accent group-hover:w-full transition-all duration-300" />
          </a>
        </div>

        {/* Disabled Resume Link */}
        <div className="cinematic-reveal mb-14 text-portfolio-textMuted/50 text-[9px] font-mono font-bold tracking-[0.25em]" data-delay="0.4">
          CV / RESUME — COMING SOON
        </div>

        {/* Closing Newspaper Quote Banner */}
        <div className="w-full border-t border-portfolio-cream/10 pt-8 cinematic-reveal flex flex-col items-center gap-2" data-delay="0.44">
          <p className="font-serif italic text-base text-portfolio-cream font-bold">
            “I DON'T JUST EDIT VIDEOS. I SHAPE HOW THEY ARE FELT.”
          </p>
          <span className="text-[10px] font-mono font-black text-portfolio-accent uppercase tracking-widest block">
            — REHAN AHMAD
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;

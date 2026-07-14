import React, { useState, useCallback } from 'react';

const Header: React.FC = () => {
  const [glitchId, setGlitchId] = useState<string | null>(null);

  const handleScrollTo = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerGlitch = useCallback((id: string) => {
    setGlitchId(id);
    setTimeout(() => setGlitchId(null), 120);
  }, []);

  const navItems = [
    { label: 'HOME', target: 'home' },
    { label: 'WORK', target: 'selected-work' },
    { label: 'ABOUT', target: 'about' },
    { label: 'SERVICES', target: 'capabilities' },
    { label: 'CONTACT', target: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[100] px-6 py-4 md:px-12 border-b border-[#F2EEE5]/10 bg-[#050504]/90 backdrop-blur-md flex flex-col md:flex-row justify-between items-center gap-4 pointer-events-auto">
      
      {/* Brand Left */}
      <div
        className="flex flex-col items-center md:items-start cursor-pointer group"
        onMouseEnter={() => triggerGlitch('brand')}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span
          className={`glitch-text font-black tracking-widest text-base md:text-lg text-[#F2EEE5] leading-none ${glitchId === 'brand' ? 'glitch-active' : ''}`}
          data-text="REHAN AHMAD"
          style={{ fontFamily: '"Barlow Condensed", sans-serif' }}
        >
          REHAN AHMAD
        </span>
        <span className="text-[7.5px] tracking-[0.35em] font-extrabold text-[#B8B0A3]/60 mt-1 leading-none font-mono uppercase group-hover:text-portfolio-accent transition-colors duration-300">
          CREATIVE VIDEO EDITOR
        </span>
      </div>

      {/* Nav Center */}
      <nav className="flex items-center gap-5 md:gap-7 font-mono">
        {navItems.map((item) => (
          <button
            key={item.target}
            onClick={() => handleScrollTo(item.target)}
            onMouseEnter={() => triggerGlitch(item.target)}
            className="text-[9.5px] md:text-[10.5px] tracking-[0.25em] font-black text-[#918B80] hover:text-[#F2EEE5] transition-colors duration-300 relative group py-1"
          >
            <span
              className={`glitch-text ${glitchId === item.target ? 'glitch-active' : ''}`}
              data-text={item.label}
            >
              {item.label}
            </span>
            <span className="absolute bottom-[-1.5px] left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-[#D5A62B] group-hover:w-8 transition-all duration-300" />
          </button>
        ))}
      </nav>

      {/* Status & CTA Right */}
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex flex-col items-end text-right font-mono text-[8px] text-[#918B80] tracking-wider leading-normal">
          <div className="font-bold text-[#EDE5D7]/90">DELHI, INDIA</div>
          <div className="flex items-center gap-1.5 mt-0.5 font-bold">
            AVAILABLE FOR FREELANCE 
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981] inline-block" />
          </div>
        </div>

        <button
          onClick={() => handleScrollTo('contact')}
          className="px-5 py-2.5 bg-[#D5A62B] hover:bg-[#C38E18] text-[#050505] font-mono text-[9px] font-bold tracking-[0.2em] rounded transition-all duration-300 cursor-pointer shadow-[0_4px_12px_rgba(213,166,43,0.15)] flex items-center gap-1.5 group"
        >
          LET'S WORK TOGETHER <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </button>
      </div>

    </header>
  );
};

export default Header;

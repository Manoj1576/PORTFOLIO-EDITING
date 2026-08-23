import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

export default function Hero({ data }) {
  const { profile, socials } = data;
  const [heroRef, isLoaded] = useScrollReveal({ threshold: 0.1, rootMargin: '0px 0px 0px 0px' });

  const scrollToWork = (e) => {
    e.preventDefault();
    const elem = document.querySelector('#work');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const elem = document.querySelector('#contact');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[90vh] md:min-h-[94vh] max-h-[1020px] flex items-center justify-center pt-24 pb-8 px-6 md:px-12 lg:px-16 overflow-hidden bg-[#07080B]"
    >
      {/* 1. Subtle Atmospheric Lighting Layers */}
      {/* Dark Red Glow Behind Subject */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[480px] h-[480px] bg-[#FF2028]/12 rounded-full blur-[150px] pointer-events-none" />
      {/* Soft Blue/Teal Ambient Rim Fill */}
      <div className="absolute top-1/3 right-1/4 w-[380px] h-[380px] bg-[#0066FF]/6 rounded-full blur-[140px] pointer-events-none" />
      {/* Subtle Ambient Left Vignette */}
      <div className="absolute top-1/3 left-10 w-[380px] h-[380px] bg-[#FF2028]/5 rounded-full blur-[160px] pointer-events-none" />

      {/* 2. Main Hero Composition Container (3 Balanced Columns across max-w-7xl) */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center relative z-20">
        
        {/* ========================================================
            LEFT COLUMN (40%): Personal Identity, Description & CTAs
           ======================================================== */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-5 order-2 lg:order-1">
          <div className="space-y-2">
            {/* Small Monospace Label */}
            <div className="flex items-center space-x-2">
              <span className={`w-2 h-2 rounded-full bg-[#FF2028] shadow-[0_0_10px_rgba(255,32,40,0.9)] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} />
              <MaskedInline isRevealed={isLoaded} delay={60}>
                <span className="font-mono text-xs sm:text-sm text-[#FF2028] uppercase tracking-[0.25em] font-semibold">
                  PORTFOLIO
                </span>
              </MaskedInline>
            </div>

            {/* Noticeably Larger Name Heading */}
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[5.2rem] text-[#F5F5F5] tracking-wider leading-[0.95]">
              <MaskedLine isRevealed={isLoaded} delay={120}>
                MANOJ D
              </MaskedLine>
            </h1>

            {/* Prominent Supporting Title */}
            <div className="font-mono text-xs sm:text-sm md:text-base text-zinc-300 tracking-[0.2em] uppercase font-medium pt-1">
              <MaskedInline isRevealed={isLoaded} delay={180}>
                <span>VIDEO EDITOR</span>
                <span className="text-[#FF2028] mx-2.5 font-bold">•</span>
                <span>PHOTOGRAPHER</span>
              </MaskedInline>
            </div>
          </div>

          {/* Natural & Personal Description Paragraph */}
          <div className="max-w-md">
            <MaskedLine isRevealed={isLoaded} delay={240} className="font-sans text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              Turning raw footage, light, and moments into cinematic visual stories with rhythmic editing, visual storytelling, and creative photography.
            </MaskedLine>
          </div>

          {/* Primary & Secondary CTAs */}
          <div
            style={{
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: '300ms',
            }}
            className={`pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            <a
              href="#work"
              onClick={scrollToWork}
              className="inline-flex items-center space-x-2.5 px-7 py-3 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white font-display text-lg tracking-wider uppercase transition-all duration-300 shadow-glow-red hover:-translate-y-0.5 cursor-pointer"
            >
              <span>VIEW WORK</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center space-x-2 px-5 py-3 rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 hover:border-white/20 font-mono text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer"
            >
              <span>LET'S COLLABORATE</span>
            </a>
          </div>

          {/* Social Links Strip */}
          <div
            style={{
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: '360ms',
            }}
            className={`pt-1 flex items-center space-x-4 font-mono text-xs text-zinc-400 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <a href={socials.youtube.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF2028] transition-colors cursor-pointer">
              YouTube
            </a>
            <span className="text-zinc-600">/</span>
            <a href={socials.instagramFan.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF2028] transition-colors cursor-pointer">
              @M_FRAME_X
            </a>
            <span className="text-zinc-600">/</span>
            <a href={socials.instagramCinema.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF2028] transition-colors cursor-pointer">
              @CINEMAS_VAULT
            </a>
          </div>
        </div>

        {/* ========================================================
            CENTER COLUMN (26%): Strong CAPTURE. / CREATE. Statement
           ======================================================== */}
        <div className="lg:col-span-3 flex flex-col justify-center select-none pointer-events-none order-1 lg:order-2">
          <div className="space-y-0 text-left lg:text-left">
            <div className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.8rem] xl:text-[5.8rem] leading-[0.88] tracking-wider text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
              <MaskedLine isRevealed={isLoaded} delay={80}>
                CAPTURE.
              </MaskedLine>
            </div>
            <div className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[4.8rem] xl:text-[5.8rem] leading-[0.88] tracking-wider text-[#FF2028] drop-shadow-[0_0_30px_rgba(255,32,40,0.5)]">
              <MaskedLine isRevealed={isLoaded} delay={180}>
                CREATE.
              </MaskedLine>
            </div>
          </div>
        </div>

        {/* ========================================================
            RIGHT COLUMN (34%): Professionally Masked Cutout Portrait
           ======================================================== */}
        <div className="lg:col-span-4 flex items-center justify-center lg:justify-end relative order-3">
          
          {/* Subtle Ambient Rim Light Halo Around Subject */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#FF2028]/10 to-transparent rounded-full blur-[45px] pointer-events-none" />

          {/* Floating Cutout Subject Container */}
          <div
            style={{
              transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: '200ms',
            }}
            className={`relative w-[240px] sm:w-[280px] md:w-[310px] lg:w-[340px] xl:w-[370px] aspect-[1/1.45] flex items-end justify-center ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Subject Image with Natural Edge Cutout & Slow Floating Motion */}
            <div className="relative w-full h-full animate-editorial-float flex items-end justify-center">
              <img
                src={profile.heroImage}
                alt="Manoj D Video Editor & Photographer"
                className="w-full h-full object-contain object-bottom filter contrast-[1.04] brightness-[1.02] drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)]"
                loading="eager"
              />

              {/* Bottom Soft Alpha Vignette for Seamless Canvas Blending */}
              <div className="absolute bottom-0 left-0 w-full h-14 bg-gradient-to-t from-[#07080B] to-transparent pointer-events-none" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

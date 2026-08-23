import React from 'react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

export default function AboutMe({ data }) {
  const { profile, about } = data;
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 px-6 md:px-10 relative overflow-hidden bg-[#07080B]"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-10 w-[450px] h-[450px] bg-[#FF2028]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header with Masked Line Reveal */}
        <div className="border-b border-white/[0.06] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 select-none">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-[#F5F5F5]">
            <MaskedLine isRevealed={isRevealed} delay={0}>
              ABOUT ME
            </MaskedLine>
          </h2>

          <div className="font-mono text-xs text-zinc-500 uppercase tracking-[0.25em]">
            <MaskedInline isRevealed={isRevealed} delay={100}>
              <span>BEHIND THE EDIT • 4+ YEARS</span>
            </MaskedInline>
          </div>
        </div>

        {/* Asymmetrical Layout: Manoj Portrait + Bio Copy + Stat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Manoj Portrait Photo */}
          <div className="lg:col-span-5 flex justify-start">
            <div
              style={{
                transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`relative w-[250px] sm:w-[300px] md:w-[340px] aspect-[3/4] rounded-2xl overflow-hidden editorial-surface shadow-[0_25px_60px_rgba(0,0,0,0.95)] flex flex-col justify-end group ${
                isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Manoj Portrait Asset */}
              <img
                src={profile.aboutImage}
                alt="Manoj D Creative Editor & Photographer"
                className="w-full h-full object-cover object-top filter contrast-[1.04] brightness-[1.02] transition-transform duration-500 group-hover:scale-105"
              />

              {/* Bottom Vignette */}
              <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#07080B] via-[#07080B]/60 to-transparent pointer-events-none z-10" />

              {/* Metadata Pill */}
              <div className="absolute bottom-3 left-3 z-20 bg-[#07080B]/85 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10 shadow-md">
                <span className="font-mono text-[8px] text-zinc-300 tracking-widest uppercase">
                  MANOJ D • BEHIND THE EDIT
                </span>
              </div>
            </div>
          </div>

          {/* Concise Bio & Stat */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 font-sans text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              <MaskedLine isRevealed={isRevealed} delay={140}>
                <p className="text-zinc-200">
                  I’m a creative editor and photographer with 4+ years of hands-on experience turning ideas, moments, and raw visuals into engaging content.
                </p>
              </MaskedLine>
              <MaskedLine isRevealed={isRevealed} delay={200}>
                <p className="text-zinc-400">
                  My work focuses on video editing, photo editing, visual design, Lightroom-based color work, photography, and creative content.
                </p>
              </MaskedLine>
              <MaskedLine isRevealed={isRevealed} delay={260}>
                <p className="text-zinc-400">
                  I enjoy experimenting with different visual styles and finding simple ways to make an idea stand out.
                </p>
              </MaskedLine>
            </div>

            {/* Experience Stat Card */}
            <div
              style={{
                transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDelay: '320ms',
              }}
              className={`pt-2 flex items-center space-x-6 border-t border-white/[0.06] editorial-surface p-5 rounded-2xl ${
                isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div>
                <span className="font-display text-4xl sm:text-5xl text-[#FF2028] font-bold block leading-none drop-shadow-[0_0_15px_rgba(255,32,40,0.5)]">
                  {about.experienceStat}
                </span>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div>
                <span className="font-display text-xl sm:text-2xl text-white tracking-wider block">
                  {about.experienceLabel}
                </span>
                <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                  {about.experienceSubtitle}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

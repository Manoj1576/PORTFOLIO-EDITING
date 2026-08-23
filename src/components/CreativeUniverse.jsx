import React from 'react';
import { Youtube, Instagram, ArrowRight } from 'lucide-react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

export default function CreativeUniverse({ data }) {
  const { socials } = data;
  const youtube = socials.youtube;
  const fanPage = socials.instagramFan;
  const cinemaPage = socials.instagramCinema;
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="social"
      ref={sectionRef}
      className="py-16 md:py-24 px-6 md:px-10 relative bg-[#07080B] overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-[#FF2028]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header with Masked Line Reveal */}
        <div className="border-b border-white/[0.06] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 select-none">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-[#F5F5F5]">
            <MaskedLine isRevealed={isRevealed} delay={0}>
              CREATIVE SOCIAL HUBS
            </MaskedLine>
          </h2>

          <div className="font-mono text-xs text-zinc-500 uppercase tracking-[0.25em]">
            <MaskedInline isRevealed={isRevealed} delay={100}>
              <span>3 ACTIVE CREATIVE CHANNELS</span>
            </MaskedInline>
          </div>
        </div>

        {/* 3 Compact Platform Surfaces */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* 1. YOUTUBE */}
          <div
            style={{
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isRevealed ? '120ms' : '0ms',
            }}
            className={`group relative rounded-2xl p-6 sm:p-7 editorial-surface hover:border-red-500/50 hover:-translate-y-1 flex flex-col justify-between space-y-6 shadow-xl overflow-hidden min-h-[250px] transition-all duration-300 ${
              isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center border bg-red-500/10 border-red-500/30 text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)] group-hover:scale-110 transition-transform p-2.5">
                  <Youtube className="w-6 h-6" />
                </div>

                <span className="font-mono text-[8px] uppercase font-bold tracking-widest text-zinc-400 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md">
                  {youtube.type}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider group-hover:text-red-500 transition-colors">
                  {youtube.handle}
                </h3>
                <p className="font-sans text-xs text-zinc-400 font-light mt-1 leading-relaxed line-clamp-2">
                  {youtube.description}
                </p>
              </div>
            </div>

            <a
              href={youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-red-600 text-white border border-white/10 hover:border-red-600 font-mono text-[10px] tracking-widest uppercase transition-all duration-200 cursor-pointer"
            >
              <span>WATCH ON YOUTUBE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 2. INSTAGRAM — FAN PAGE */}
          <div
            style={{
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isRevealed ? '180ms' : '0ms',
            }}
            className={`group relative rounded-2xl p-6 sm:p-7 editorial-surface hover:border-pink-500/50 hover:-translate-y-1 flex flex-col justify-between space-y-6 shadow-xl overflow-hidden min-h-[250px] transition-all duration-300 ${
              isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center border bg-pink-500/10 border-pink-500/30 text-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.2)] group-hover:scale-110 transition-transform p-2.5">
                  <Instagram className="w-6 h-6" />
                </div>

                <span className="font-mono text-[8px] uppercase font-bold tracking-widest text-zinc-400 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md">
                  {fanPage.type}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider group-hover:text-pink-500 transition-colors">
                  {fanPage.handle}
                </h3>
                <p className="font-sans text-xs text-zinc-400 font-light mt-1 leading-relaxed line-clamp-2">
                  {fanPage.description}
                </p>
              </div>
            </div>

            <a
              href={fanPage.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-pink-600 text-white border border-white/10 hover:border-pink-600 font-mono text-[10px] tracking-widest uppercase transition-all duration-200 cursor-pointer"
            >
              <span>VIEW INSTAGRAM</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 3. INSTAGRAM — CINEMA VAULT */}
          <div
            style={{
              transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isRevealed ? '240ms' : '0ms',
            }}
            className={`group relative rounded-2xl p-6 sm:p-7 editorial-surface hover:border-cyan-500/50 hover:-translate-y-1 flex flex-col justify-between space-y-6 shadow-xl overflow-hidden min-h-[250px] transition-all duration-300 ${
              isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center border bg-blue-500/10 border-blue-500/30 text-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.2)] group-hover:scale-110 transition-transform p-2.5">
                  <Instagram className="w-6 h-6" />
                </div>

                <span className="font-mono text-[8px] uppercase font-bold tracking-widest text-zinc-400 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-md">
                  {cinemaPage.type}
                </span>
              </div>

              <div>
                <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider group-hover:text-blue-500 transition-colors">
                  {cinemaPage.handle}
                </h3>
                <p className="font-sans text-xs text-zinc-400 font-light mt-1 leading-relaxed line-clamp-2">
                  {cinemaPage.description}
                </p>
              </div>
            </div>

            <a
              href={cinemaPage.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex items-center justify-between w-full py-3 px-4 rounded-xl bg-white/[0.04] hover:bg-blue-600 text-white border border-white/10 hover:border-blue-600 font-mono text-[10px] tracking-widest uppercase transition-all duration-200 cursor-pointer"
            >
              <span>VIEW CINEMA VAULT</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

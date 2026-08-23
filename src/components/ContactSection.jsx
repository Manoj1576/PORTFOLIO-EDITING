import React from 'react';
import { Instagram, Youtube, ArrowRight, MessageCircle } from 'lucide-react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

export default function ContactSection({ data }) {
  const { collaborationDisciplines, socials, contact } = data;
  const [collabRef, isCollabRevealed] = useScrollReveal({ threshold: 0.15 });
  const [contactRef, isContactRevealed] = useScrollReveal({ threshold: 0.15 });

  const openWhatsApp = () => {
    window.open(socials.whatsapp.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-6 md:px-10 relative bg-[#07080B] overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-[#FF2028]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* COLLABORATION DISCIPLINES (Compact Pills) */}
        <div
          ref={collabRef}
          className="space-y-8 pb-12 border-b border-white/[0.06]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="font-mono text-xs text-[#FF2028] tracking-[0.25em] uppercase font-semibold block">
                <MaskedInline isRevealed={isCollabRevealed} delay={0}>
                  <span>AVAILABLE FOR</span>
                </MaskedInline>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white tracking-wider mt-0.5">
                <MaskedLine isRevealed={isCollabRevealed} delay={80}>
                  <span>COLLABORATION <span className="text-[#FF2028]">DISCIPLINES</span></span>
                </MaskedLine>
              </h2>
            </div>
            
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center space-x-1.5 font-display text-lg text-[#FF2028] hover:text-white transition-colors cursor-pointer"
            >
              <span>DIRECT INQUIRY</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Compact Discipline Tags */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {collaborationDisciplines.map((item, index) => {
              const delay = 120 + index * 40;

              return (
                <span
                  key={item}
                  style={{
                    transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s ease',
                    transitionDelay: isCollabRevealed ? `${delay}ms` : '0ms',
                  }}
                  className={`font-mono text-xs text-zinc-300 editorial-surface hover:border-[#FF2028]/60 hover:text-white px-4 py-2.5 rounded-xl uppercase tracking-wider shadow-md cursor-default ${
                    isCollabRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  {item}
                </span>
              );
            })}
          </div>
        </div>

        {/* LET'S CONNECT & CONTACT ME */}
        <div
          ref={contactRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          {/* Left Column: Direct Channels Directory */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1">
              <div className="font-mono text-xs text-[#FF2028] uppercase tracking-[0.25em] font-semibold block">
                <MaskedInline isRevealed={isContactRevealed} delay={0}>
                  <span>LET'S CONNECT</span>
                </MaskedInline>
              </div>
              <h3 className="font-display text-4xl sm:text-5xl text-white tracking-wider">
                <MaskedLine isRevealed={isContactRevealed} delay={80}>
                  CONTACT ME
                </MaskedLine>
              </h3>
            </div>

            <div className="space-y-3 pt-1">
              
              {/* WhatsApp Direct */}
              <a
                href={socials.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s ease',
                  transitionDelay: isContactRevealed ? '120ms' : '0ms',
                }}
                className={`group flex items-center justify-between p-5 rounded-2xl bg-gradient-to-r from-[#0c1813] to-[#07100c] border border-emerald-500/30 hover:border-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.12)] cursor-pointer ${
                  isContactRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center p-2.5 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest block font-bold">
                      WHATSAPP DIRECT
                    </span>
                    <span className="font-display text-2xl sm:text-3xl text-white group-hover:text-emerald-400 transition-colors">
                      {socials.whatsapp.display}
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-white font-mono text-[11px] tracking-wider uppercase font-bold group-hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all">
                  <span>{contact.cta}</span>
                </div>
              </a>

              {/* YouTube */}
              <a
                href={socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s ease',
                  transitionDelay: isContactRevealed ? '180ms' : '0ms',
                }}
                className={`group flex items-center justify-between p-4 rounded-xl editorial-surface hover:border-red-500/40 cursor-pointer ${
                  isContactRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider block">
                      YouTube
                    </span>
                    <span className="font-sans text-xs font-semibold text-white group-hover:text-red-500 transition-colors">
                      {socials.youtube.handle}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>

              {/* Instagram Fan Page */}
              <a
                href={socials.instagramFan.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s ease',
                  transitionDelay: isContactRevealed ? '240ms' : '0ms',
                }}
                className={`group flex items-center justify-between p-4 rounded-xl editorial-surface hover:border-pink-500/40 cursor-pointer ${
                  isContactRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-500/30 text-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider block">
                      Instagram (Fan Page)
                    </span>
                    <span className="font-sans text-xs font-semibold text-white group-hover:text-pink-500 transition-colors">
                      {socials.instagramFan.handle}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>

              {/* Instagram Cinema Page */}
              <a
                href={socials.instagramCinema.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.35s ease',
                  transitionDelay: isContactRevealed ? '300ms' : '0ms',
                }}
                className={`group flex items-center justify-between p-4 rounded-xl editorial-surface hover:border-blue-500/40 cursor-pointer ${
                  isContactRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider block">
                      Instagram (Cinema Page)
                    </span>
                    <span className="font-sans text-xs font-semibold text-white group-hover:text-blue-500 transition-colors">
                      {socials.instagramCinema.handle}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </a>

            </div>
          </div>

          {/* Right Column: Statement Card & Direct WhatsApp Button */}
          <div
            style={{
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s ease',
              transitionDelay: isContactRevealed ? '160ms' : '0ms',
            }}
            className={`lg:col-span-6 relative flex flex-col justify-between p-7 sm:p-10 rounded-3xl editorial-surface shadow-xl overflow-hidden min-h-[340px] ${
              isContactRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {/* Top Heading */}
            <div className="space-y-1">
              <div className="font-mono text-xs text-[#FF2028] tracking-[0.25em] uppercase font-semibold block">
                <MaskedInline isRevealed={isContactRevealed} delay={180}>
                  <span>CREATIVE COLLABORATION</span>
                </MaskedInline>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl text-white tracking-wider">
                <MaskedLine isRevealed={isContactRevealed} delay={240}>
                  {contact.thankYouHeading}
                </MaskedLine>
              </h3>
              <span className="font-display text-3xl sm:text-4xl md:text-5xl text-[#FF2028] font-bold tracking-wider block drop-shadow-glow-red">
                <MaskedLine isRevealed={isContactRevealed} delay={300}>
                  {contact.thankYouYear}
                </MaskedLine>
              </span>
            </div>

            {/* Middle Statement & Action */}
            <div className="pt-6 space-y-5 max-w-md">
              <div className="font-display text-xl sm:text-2xl text-zinc-200 tracking-wider leading-snug">
                <MaskedLine isRevealed={isContactRevealed} delay={360}>
                  {contact.calloutText}
                </MaskedLine>
              </div>

              <button
                onClick={openWhatsApp}
                style={{
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s ease',
                  transitionDelay: '420ms',
                }}
                className={`inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white font-display text-lg tracking-wider uppercase shadow-glow-red hover:scale-105 cursor-pointer ${
                  isContactRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                }`}
              >
                <span>{contact.cta}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

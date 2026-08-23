import React from 'react';
import { Film, Sliders, Camera, PlayCircle, Sparkles } from 'lucide-react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

const disciplines = [
  {
    id: "01",
    title: "VIDEO EDITING",
    description: "Short-form edits, reels, cinematic edits and YouTube content.",
    icon: Film,
    accent: "#FF2028",
  },
  {
    id: "02",
    title: "PHOTOGRAPHY",
    description: "Portraits, nature, events and creative photography.",
    icon: Camera,
    accent: "#0066FF",
  },
  {
    id: "03",
    title: "PHOTO EDITING",
    description: "Color correction, enhancement, retouching and Lightroom tone grading.",
    icon: Sliders,
    accent: "#06B6D4",
  },
  {
    id: "04",
    title: "CONTENT CREATION",
    description: "YouTube Shorts, Instagram Reels and high-engagement social content.",
    icon: PlayCircle,
    accent: "#FF3B43",
  },
  {
    id: "05",
    title: "VISUAL STORYTELLING",
    description: "Turning raw footage, photographs and concepts into cohesive narratives.",
    icon: Sparkles,
    accent: "#9333EA",
  },
];

export default function WhatICreate() {
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-16 md:py-24 px-6 md:px-10 relative bg-[#07080B]"
    >
      {/* Background Subtle Lighting */}
      <div className="absolute top-1/2 right-10 w-[450px] h-[450px] bg-[#FF2028]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header with Masked Line Reveal */}
        <div className="border-b border-white/[0.06] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 select-none">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-[#F5F5F5]">
            <MaskedLine isRevealed={isRevealed} delay={0}>
              <span>WHAT I <span className="text-[#FF2028]">CREATE</span></span>
            </MaskedLine>
          </h2>

          <div className="font-mono text-xs text-zinc-500 uppercase tracking-[0.25em]">
            <MaskedInline isRevealed={isRevealed} delay={100}>
              <span>5 CORE DISCIPLINES</span>
            </MaskedInline>
          </div>
        </div>

        {/* Compact Disciplines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {disciplines.map((item, index) => {
            const Icon = item.icon;
            const isLarge = index === 0;
            const delay = 140 + index * 60;

            return (
              <div
                key={item.id}
                style={{
                  transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                  transitionDelay: `${delay}ms`,
                }}
                className={`${
                  isLarge ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                } ${
                  isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                } group relative rounded-2xl p-6 sm:p-7 editorial-surface hover:border-[#FF2028]/50 transition-all duration-300 flex flex-col justify-between min-h-[220px] shadow-xl overflow-hidden cursor-default`}
              >
                {/* Top: Index & Icon */}
                <div className="flex items-start justify-between relative z-10">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-zinc-800 group-hover:text-white transition-colors duration-300">
                    {item.id}
                  </span>

                  <div className="w-11 h-11 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#FF2028] group-hover:scale-110 transition-transform shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Bottom: Title & Description */}
                <div className="relative z-10 pt-4 space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider group-hover:text-[#FF2028] transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed max-w-lg">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Accent Indicator */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-300 ease-out"
                  style={{ backgroundColor: item.accent }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

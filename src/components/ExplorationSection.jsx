import React from 'react';
import { Sun, Box, Cpu, Sparkles } from 'lucide-react';

export default function ExplorationSection({ data }) {
  const { lightingExploration, visual3dExploration, davinciLearning } = data;

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* 1. LIGHTING EXPLORATION */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 border-b border-white/10 gap-2">
            <div>
              <span className="font-mono text-xs text-brand-red tracking-[0.25em] uppercase font-semibold block">
                {lightingExploration.subheading}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wider text-white mt-1">
                {lightingExploration.heading} <span className="text-brand-red">EXPLORATION</span>
              </h2>
            </div>
            <div className="flex items-center space-x-2 text-zinc-500 font-mono text-xs">
              <Sun className="w-3.5 h-3.5 text-brand-red" />
              <span>LEARNING & EXPERIMENTATION</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lightingExploration.items.map((item) => (
              <div
                key={item.level}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#070a14] hover:border-brand-red/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-transparent to-transparent" />
                  
                  {/* Level Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                    <span className="font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded bg-black/80 backdrop-blur-md text-brand-red border border-white/10">
                      {item.level}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                      {item.badge}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2 bg-[#070a14]">
                  <h3 className="font-display text-2xl text-white tracking-wider group-hover:text-brand-red transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. 3D / VISUAL EXPLORATION */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-4 border-b border-white/10 gap-2">
            <div>
              <span className="font-mono text-xs text-brand-blue tracking-[0.25em] uppercase font-semibold block">
                {visual3dExploration.subheading}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wider text-white mt-1">
                {visual3dExploration.heading}
              </h2>
            </div>
            <div className="flex items-center space-x-2 text-zinc-500 font-mono text-xs">
              <Box className="w-3.5 h-3.5 text-brand-blue" />
              <span>CREATIVE EXPERIMENTATION</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visual3dExploration.items.map((item) => (
              <div
                key={item.level}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#070a14] hover:border-brand-blue/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-transparent to-transparent" />
                  
                  {/* Level Badge */}
                  <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
                    <span className="font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded bg-black/80 backdrop-blur-md text-brand-blue border border-white/10">
                      {item.level}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                      {item.badge}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2 bg-[#070a14]">
                  <h3 className="font-display text-2xl text-white tracking-wider group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. DAVINCI RESOLVE (CURRENTLY LEARNING) */}
        {davinciLearning && (
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0c1020]/90 border border-amber-500/30 shadow-[0_0_30px_rgba(245,158,11,0.15)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center space-x-2.5">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40">
                  {davinciLearning.title}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {davinciLearning.badge}
                </span>
              </div>

              <h3 className="font-display text-3xl text-white tracking-wider">
                {davinciLearning.tool}
              </h3>

              <p className="font-sans text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                {davinciLearning.description}
              </p>
            </div>

            {/* Workflow tags */}
            <div className="flex flex-wrap gap-2">
              {davinciLearning.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-amber-300 bg-amber-500/10 border border-amber-500/25 px-3 py-1.5 rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

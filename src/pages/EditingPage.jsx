import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Film, X, Youtube, Instagram, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { VideoSlot, ScreenMockupPlaceholder } from '../components/MediaPlaceholders';
import FilmGrain from '../components/FilmGrain';

export default function EditingPage() {
  const { editingProjects, socials } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['ALL', 'REELS', 'SHORTS', 'CINEMATIC', 'YOUTUBE'];

  const filteredProjects = editingProjects.filter((item) => {
    if (activeCategory === 'ALL') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 relative selection:bg-[#FF2028] selection:text-white pt-20 pb-20 px-6 md:px-10 overflow-x-hidden">
      <FilmGrain enabled={true} opacity={0.025} />

      <div className="max-w-6xl mx-auto space-y-14 relative z-20">
        
        {/* Top Back Navigation Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
          <Link
            to="/"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/[0.04] hover:bg-[#FF2028] text-white border border-white/10 hover:border-[#FF2028] transition-all duration-200 font-mono text-xs tracking-wider uppercase group shadow-md cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>BACK TO PORTFOLIO</span>
          </Link>

          <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
            VIDEO EDITING SHOWCASE
          </span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-2 gap-4 select-none">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#FF2028] tracking-[0.25em] uppercase font-semibold block">
              RAW FOOTAGE → FINAL CUT
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white">
              VIDEO <span className="text-[#FF2028]">EDITING</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-zinc-300 font-light leading-relaxed max-w-lg">
              Curated showcases engineered for velocity pacing, visual retention, and rhythmic sound design.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-xs tracking-wider uppercase transition-all duration-200 py-1.5 px-4 rounded-full border cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#FF2028] text-white border-[#FF2028] shadow-glow-red font-bold'
                    : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Screen Mockup */}
        <div className="pt-2">
          <ScreenMockupPlaceholder
            title="FEATURED EDITING SHOWCASE"
            subtitle="RAW FOOTAGE → CINEMATIC TIMELINE"
            onClick={() => setActiveVideo({ title: 'Featured Studio Reel', slotNumber: '01' })}
          />
        </div>

        {/* Video Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 pt-2">
          {filteredProjects.map((project) => (
            <div key={project.id}>
              <VideoSlot
                slotNumber={project.slotNumber}
                title={project.title}
                category={project.category}
                description={project.description}
                onClick={() => setActiveVideo(project)}
              />
            </div>
          ))}
        </div>

        {/* OFFICIAL SOCIAL CHANNELS */}
        <div className="pt-12 border-t border-white/[0.06] space-y-8">
          <div>
            <span className="font-mono text-xs text-[#FF2028] tracking-[0.25em] uppercase font-semibold block">
              OFFICIAL CHANNELS
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wider text-white mt-1">
              SOCIAL VIDEO <span className="text-[#FF2028]">SHOWCASE</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. YOUTUBE CHANNEL */}
            <div className="group relative rounded-2xl p-7 editorial-surface hover:border-red-500/50 flex flex-col justify-between space-y-6 shadow-xl overflow-hidden min-h-[250px] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 flex items-center justify-center p-2.5 shadow-[0_0_20px_rgba(239,68,68,0.2)] group-hover:scale-110 transition-transform">
                    <Youtube className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-zinc-400 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-md">
                    YOUTUBE
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider group-hover:text-red-500 transition-colors">
                    {socials.youtube.handle}
                  </h3>
                  <p className="font-sans text-xs text-zinc-400 font-light mt-1 leading-relaxed">
                    {socials.youtube.description}
                  </p>
                </div>
              </div>

              <a
                href={socials.youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full py-3 px-5 rounded-xl bg-white/[0.04] hover:bg-red-600 text-white border border-white/10 hover:border-red-600 font-mono text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer"
              >
                <span>WATCH ON YOUTUBE</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* 2. INSTAGRAM CINEMAS VAULT */}
            <div className="group relative rounded-2xl p-7 editorial-surface hover:border-blue-500/50 flex flex-col justify-between space-y-6 shadow-xl overflow-hidden min-h-[250px] transition-all duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-500 flex items-center justify-center p-2.5 shadow-[0_0_20px_rgba(59,130,246,0.2)] group-hover:scale-110 transition-transform">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-zinc-400 bg-white/[0.04] border border-white/10 px-3 py-1 rounded-md">
                    INSTAGRAM
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider group-hover:text-blue-500 transition-colors">
                    {socials.instagramCinema.handle}
                  </h3>
                  <p className="font-sans text-xs text-zinc-400 font-light mt-1 leading-relaxed">
                    {socials.instagramCinema.description}
                  </p>
                </div>
              </div>

              <a
                href={socials.instagramCinema.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between w-full py-3 px-5 rounded-xl bg-white/[0.04] hover:bg-blue-600 text-white border border-white/10 hover:border-blue-600 font-mono text-xs tracking-widest uppercase transition-all duration-200 cursor-pointer"
              >
                <span>VIEW CINEMA VAULT</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-[#07080B]/98 backdrop-blur-2xl flex items-center justify-center p-6 animate-fadeIn">
          <div className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/20 shadow-2xl flex flex-col justify-between">
            
            {/* Modal Controls */}
            <div className="p-3.5 z-20 flex items-center justify-between bg-black/80 border-b border-white/10">
              <div className="flex items-center space-x-2 font-mono text-xs text-white">
                <span className="w-2 h-2 rounded-full bg-[#FF2028] animate-pulse" />
                <span>{activeVideo.title}</span>
              </div>

              <button
                onClick={() => setActiveVideo(null)}
                className="p-2 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white transition-colors shadow-glow-red cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Slot Area */}
            <div className="flex-1 flex items-center justify-center p-6 text-center bg-[#07080B]">
              <div className="space-y-2 max-w-md">
                <Film className="w-10 h-10 text-[#FF2028] mx-auto" />
                <h4 className="font-display text-2xl text-white">MY EDIT HERE</h4>
                <p className="font-sans text-xs text-zinc-400 leading-relaxed">
                  Place your MP4 video files in <code className="text-[#FF2028]">public/videos/editing/</code> to connect your video showcase.
                </p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

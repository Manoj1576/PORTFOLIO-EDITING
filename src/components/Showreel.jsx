import React, { useState } from 'react';
import { Play, Maximize2, Volume2, VolumeX, X } from 'lucide-react';

export default function Showreel({ data }) {
  const { showreel } = data;
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <section id="work" className="py-16 md:py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-8 pb-4 border-b border-white/10">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white">
                SELECTED <span className="text-brand-red">SHOWREEL</span>
              </h2>
            </div>
            <p className="font-mono text-xs text-zinc-400 tracking-[0.25em] uppercase">
              {showreel.subtitle}
            </p>
          </div>

          <div className="mt-4 sm:mt-0 flex items-center space-x-4">
            <span className="font-mono text-xs text-zinc-500 tracking-wider">
              {showreel.resolution}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
            <span className="font-mono text-xs text-zinc-400 tracking-wider">
              {showreel.duration}
            </span>
          </div>
        </div>

        {/* Cinematic Editing Suite / Studio Desk Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#070a14] shadow-[0_20px_60px_rgba(0,0,0,0.8)] group">
          
          {/* Subtle Ambient Backlight Glow Behind Monitors */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-brand-red/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-brand-red/20 transition-all duration-700" />
          
          {/* Thumbnail / Studio Desk Image */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
            <img
              src={showreel.thumbnail}
              alt="Manoj D Editing Suite Showreel"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
            />

            {/* Dark Vignette & Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#03050a] via-[#03050a]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#03050a]/60 via-transparent to-[#03050a]/60" />

            {/* Center Play Button Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <button
                onClick={() => setIsPlaying(true)}
                data-cursor="PLAY"
                className="group/btn flex items-center space-x-4 bg-[#03050a]/80 hover:bg-brand-red text-white px-7 py-3.5 rounded-full border border-white/20 hover:border-brand-red transition-all duration-300 shadow-[0_0_30px_rgba(229,9,20,0.4)] hover:shadow-glow-red backdrop-blur-md transform hover:scale-105 active:scale-95"
              >
                <div className="w-10 h-10 rounded-full bg-brand-red group-hover/btn:bg-white text-white group-hover/btn:text-brand-red flex items-center justify-center transition-colors">
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                </div>
                <span className="font-display tracking-widest text-xl uppercase">
                  {showreel.cta}
                </span>
              </button>
            </div>

            {/* Bottom Meta Overlay */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-center justify-between pointer-events-none text-xs text-zinc-300 font-mono">
              <div className="flex items-center space-x-3 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10">
                <span className="text-brand-red font-bold">ROLE:</span>
                <span>{showreel.role}</span>
              </div>
              <div className="mt-2 sm:mt-0 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 text-zinc-400">
                <span>PRESS TO WATCH 4K SHOWREEL</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Fullscreen Video Modal */}
      {isPlaying && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <div className="relative w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
            
            {/* Top Modal Controls */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
              <div className="bg-black/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-white flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />
                <span>MANOJ D • SELECTED SHOWREEL</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2.5 rounded-full bg-black/70 hover:bg-white/20 text-white transition-colors border border-white/10"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setIsPlaying(false)}
                  className="p-2.5 rounded-full bg-brand-red hover:bg-brand-red-bright text-white transition-colors shadow-glow-red"
                  title="Close Showreel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* HTML5 Video Element */}
            <video
              src={showreel.videoUrl}
              autoPlay
              controls
              muted={isMuted}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}

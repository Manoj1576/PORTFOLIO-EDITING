import React, { useState } from 'react';
import { Play, X, Volume2, VolumeX, Film } from 'lucide-react';

export default function VideoEditingSection({ data }) {
  const { videoEditing } = data;
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activeVideo, setActiveVideo] = useState(null);
  const [isMuted, setIsMuted] = useState(false);

  const categories = ['ALL', 'REELS', 'SHORTS', 'MOVIE EDITS', 'CINEMATIC', 'SOCIAL'];

  const filteredVideos = videoEditing.filter((v) => {
    if (activeCategory === 'ALL') return true;
    return v.category === activeCategory;
  });

  return (
    <section id="video" className="py-16 md:py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-white/10 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red tracking-[0.25em] uppercase font-semibold block">
              CINEMATIC & SHORT-FORM PACING
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white mt-1">
              VIDEO <span className="text-brand-red">EDITING</span>
            </h2>
          </div>

          {/* Categories Filter Tabs */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-cursor={cat}
                className={`font-mono text-xs tracking-wider uppercase transition-all duration-200 py-1 px-3 rounded-full border ${
                  activeCategory === cat
                    ? 'bg-brand-red text-white border-brand-red shadow-glow-red font-bold'
                    : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              onClick={() => setActiveVideo(video)}
              data-cursor="PLAY"
              className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-500 shadow-xl flex flex-col justify-between"
            >
              {/* Media Thumbnail */}
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a14] via-black/30 to-transparent" />

                {/* Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                  <span className="font-mono text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-black/75 backdrop-blur-md text-brand-red border border-white/10">
                    {video.category}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 bg-black/75 backdrop-blur-md px-2 py-1 rounded border border-white/10">
                    {video.duration}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-brand-red/90 text-white flex items-center justify-center shadow-glow-red transform group-hover:scale-115 transition-transform duration-300">
                    <Play className="w-5 h-5 fill-current translate-x-0.5" />
                  </div>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-5 space-y-2 bg-[#070a14]">
                <h3 className="font-display text-xl sm:text-2xl text-white tracking-wider group-hover:text-brand-red transition-colors">
                  {video.title}
                </h3>
                <p className="font-sans text-xs text-zinc-400 font-light leading-relaxed">
                  {video.description}
                </p>
                <div className="pt-2 flex items-center justify-between text-xs font-mono text-zinc-500 border-t border-white/5">
                  <span>WATCH VIDEO</span>
                  <span className="text-brand-red group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Lightbox Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <div className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
            
            {/* Modal Controls */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
              <div className="bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-white flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                <span>{activeVideo.title}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-full bg-black/70 hover:bg-white/20 text-white transition-colors border border-white/10"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="p-2 rounded-full bg-brand-red hover:bg-brand-red-bright text-white transition-colors shadow-glow-red"
                  title="Close Video"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* HTML5 Video */}
            {activeVideo.videoUrl ? (
              <video
                src={activeVideo.videoUrl}
                autoPlay
                controls
                muted={isMuted}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#070a14] p-8 text-center">
                <p className="font-mono text-sm text-zinc-400">Video placeholder ready for real asset.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

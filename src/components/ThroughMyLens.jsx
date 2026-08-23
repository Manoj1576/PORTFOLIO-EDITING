import React, { useState } from 'react';
import { Camera, X, Maximize2, MapPin, Sliders } from 'lucide-react';

export default function ThroughMyLens({ data }) {
  const { photography } = data;
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [activePhoto, setActivePhoto] = useState(null);

  const categories = ['ALL', 'PORTRAIT', 'NATURE', 'EVENT', 'STREET', 'CREATIVE'];

  const filteredPhotos = photography.filter((p) => {
    if (activeCategory === 'ALL') return true;
    return p.category === activeCategory;
  });

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-white/10 gap-4">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white">
              THROUGH MY <span className="text-brand-red">LENS</span>
            </h2>
            <p className="font-mono text-xs text-zinc-400 tracking-[0.25em] uppercase mt-1">
              PHOTOGRAPHY EXHIBITION & VISUAL MOMENTS
            </p>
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

        {/* 5-Column Curated Exhibition Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              data-cursor="OPEN"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-500 aspect-square shadow-lg"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                <div className="flex justify-end">
                  <div className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-0.5">
                  <span className="font-mono text-[9px] text-brand-red font-bold uppercase tracking-wider block">
                    {photo.category}
                  </span>
                  <span className="font-display text-sm text-white tracking-wide block leading-tight">
                    {photo.title}
                  </span>
                  <span className="font-mono text-[9px] text-zinc-400 block">
                    {photo.camera}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Photo Lightbox Modal */}
      {activePhoto && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#070a14] border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Top Close Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#03050a]/80">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded bg-brand-red/20 text-brand-red border border-brand-red/40 font-bold">
                  {activePhoto.category}
                </span>
                <h3 className="font-display text-xl text-white tracking-wider">
                  {activePhoto.title}
                </h3>
              </div>

              <button
                onClick={() => setActivePhoto(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-brand-red text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo View */}
            <div className="relative aspect-[16/10] bg-black flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Bottom EXIF Strip */}
            <div className="px-6 py-4 bg-[#03050a] border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <span className="text-zinc-500 block text-[10px]">CAMERA BODY</span>
                <span className="text-white font-medium">{activePhoto.camera}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">LENS OPTIC</span>
                <span className="text-white font-medium">{activePhoto.lens}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">EXPOSURE</span>
                <span className="text-brand-red font-medium">{activePhoto.settings}</span>
              </div>
              <div>
                <span className="text-zinc-500 block text-[10px]">LOCATION</span>
                <span className="text-zinc-300 font-medium">{activePhoto.location}</span>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';

export default function PhotographySection({ data }) {
  const { photography } = data;
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const categories = ['ALL', 'PORTRAIT', 'NATURE', 'EVENT', 'STREET', 'CREATIVE'];

  const filteredPhotos = photography.filter((p) => {
    if (activeCategory === 'ALL') return true;
    return p.category === activeCategory;
  });

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setIsZoomed(false);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setIsZoomed(false);
  };

  const prevPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredPhotos.length - 1));
    setIsZoomed(false);
  }, [lightboxIndex, filteredPhotos.length]);

  const nextPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev < filteredPhotos.length - 1 ? prev + 1 : 0));
    setIsZoomed(false);
  }, [lightboxIndex, filteredPhotos.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, prevPhoto, nextPhoto]);

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="photography" className="py-16 md:py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-white/10 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red tracking-[0.25em] uppercase font-semibold block">
              MOMENTS • LIGHT • COMPOSITION
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white mt-1">
              PHOTOGRAPHY <span className="text-brand-red">EXHIBITION</span>
            </h2>
          </div>

          {/* Categories Filter Tabs */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                data-cursor={cat}
                className={`font-mono text-xs tracking-wider uppercase transition-all duration-200 py-1.5 px-3.5 rounded-full border ${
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

        {/* 20-Item Editorial Photography Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              data-cursor="OPEN"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-500 aspect-square shadow-lg"
            >
              <img
                src={photo.image}
                alt={photo.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5">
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
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {currentPhoto && (
        <div className="fixed inset-0 z-50 bg-black/98 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 animate-fadeIn">
          
          {/* Top Controls Bar */}
          <div className="flex items-center justify-between z-20">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase px-3 py-1 rounded-full bg-brand-red/20 text-brand-red border border-brand-red/40 font-bold">
                {currentPhoto.category}
              </span>
              <h3 className="font-display text-lg sm:text-2xl text-white tracking-wider">
                {currentPhoto.title}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10"
                title={isZoomed ? "Zoom Out" : "Zoom In"}
              >
                {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button
                onClick={closeLightbox}
                className="p-2.5 rounded-full bg-brand-red hover:bg-brand-red-bright text-white transition-colors shadow-glow-red"
                title="Close Exhibition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Photo Center View */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4">
            
            {/* Left Navigation Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              data-cursor="PREV"
              className="absolute left-2 sm:left-6 z-30 p-3 sm:p-4 rounded-full bg-black/70 hover:bg-brand-red text-white transition-all duration-200 border border-white/10 backdrop-blur-md"
              title="Previous Photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Photo */}
            <div className="relative max-w-5xl max-h-[75vh] flex items-center justify-center select-none">
              <img
                src={currentPhoto.image}
                alt={currentPhoto.title}
                className={`max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl transition-transform duration-300 ${
                  isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              />
            </div>

            {/* Right Navigation Arrow */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              data-cursor="NEXT"
              className="absolute right-2 sm:right-6 z-30 p-3 sm:p-4 rounded-full bg-black/70 hover:bg-brand-red text-white transition-all duration-200 border border-white/10 backdrop-blur-md"
              title="Next Photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption & Index Indicator */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-2 border-t border-white/10 text-xs font-mono text-zinc-400 gap-2">
            <span className="text-zinc-300 font-light">{currentPhoto.caption}</span>
            <div className="flex items-center space-x-3">
              <span>{lightboxIndex + 1} / {filteredPhotos.length}</span>
              <span className="text-brand-red font-bold">MANOJ D PHOTOGRAPHY</span>
            </div>
          </div>

        </div>
      )}
    </section>
  );
}

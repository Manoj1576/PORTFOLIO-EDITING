import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { PhotoSlot } from '../components/MediaPlaceholders';
import FilmGrain from '../components/FilmGrain';

export default function PhotographyPage() {
  const { photographySlots } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['ALL', 'PORTRAIT', 'NATURE', 'EVENT', 'STREET', 'CREATIVE'];

  const filteredSlots = photographySlots.filter((item) => {
    if (activeCategory === 'ALL') return true;
    return item.category === activeCategory;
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
    setLightboxIndex((prev) => (prev > 0 ? prev - 1 : filteredSlots.length - 1));
    setIsZoomed(false);
  }, [lightboxIndex, filteredSlots.length]);

  const nextPhoto = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev < filteredSlots.length - 1 ? prev + 1 : 0));
    setIsZoomed(false);
  }, [lightboxIndex, filteredSlots.length]);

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

  const currentSlot = lightboxIndex !== null ? filteredSlots[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 relative selection:bg-[#FF2028] selection:text-white pt-20 pb-20 px-6 md:px-10 overflow-x-hidden">
      <FilmGrain enabled={true} opacity={0.025} />

      <div className="max-w-6xl mx-auto space-y-12 relative z-20">
        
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
            10 CURATED EXHIBITION SLOTS
          </span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-2 gap-4 select-none">
          <div className="space-y-1.5">
            <span className="font-mono text-xs text-[#FF2028] tracking-[0.25em] uppercase font-semibold block">
              MOMENTS I CHOOSE TO FRAME
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white">
              PHOTOGRAPHY <span className="text-[#FF2028]">GALLERY</span>
            </h1>
            <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light max-w-lg">
              Curated visual exhibition across portrait, nature, event, street & creative composition. Place your photo files in <code className="text-[#FF2028]">public/images/photography/</code>.
            </p>
          </div>

          {/* Categories Filter Tabs */}
          <div className="flex items-center flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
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

        {/* 10 Compact Photography Slots Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {filteredSlots.map((slot, index) => (
            <div key={slot.id}>
              <PhotoSlot
                slotNumber={slot.slotNumber}
                category={slot.category}
                title={slot.title}
                caption={slot.caption}
                onClick={() => openLightbox(index)}
              />
            </div>
          ))}
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {currentSlot && (
        <div className="fixed inset-0 z-50 bg-[#07080B]/98 backdrop-blur-2xl flex flex-col justify-between p-6 animate-fadeIn">
          
          {/* Top Controls Bar */}
          <div className="flex items-center justify-between z-20">
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase px-3 py-1 rounded-full bg-[#FF2028]/20 text-[#FF2028] border border-[#FF2028]/40 font-bold">
                {currentSlot.category}
              </span>
              <h3 className="font-display text-2xl text-white tracking-wider">
                {currentSlot.title}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors border border-white/10 cursor-pointer"
                title={isZoomed ? "Zoom Out" : "Zoom In"}
              >
                {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                onClick={closeLightbox}
                className="p-2.5 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white transition-colors shadow-glow-red cursor-pointer"
                title="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center View */}
          <div className="relative flex-1 flex items-center justify-center overflow-hidden my-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute left-4 z-30 p-3 rounded-full bg-black/80 hover:bg-[#FF2028] text-white transition-all duration-200 border border-white/10 backdrop-blur-md cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative max-w-2xl w-full aspect-[4/3] rounded-2xl border border-white/10 editorial-surface p-8 flex flex-col justify-between select-none shadow-2xl">
              <div className="flex justify-between font-mono text-xs text-zinc-500 uppercase">
                <span>MANOJ D • PHOTOGRAPHY</span>
                <span>{currentSlot.category}</span>
              </div>

              <div className="text-center space-y-2">
                <h4 className="font-display text-3xl text-white tracking-wider">
                  PHOTO SLOT {currentSlot.slotNumber}
                </h4>
                <p className="font-mono text-xs text-zinc-400">{currentSlot.caption}</p>
                <span className="font-mono text-[9px] text-zinc-600 block">
                  Target File: {currentSlot.image}
                </span>
              </div>

              <div className="flex justify-between font-mono text-xs text-zinc-600">
                <span>INDEX {lightboxIndex + 1} / {filteredSlots.length}</span>
                <span>EXHIBIT</span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-4 z-30 p-3 rounded-full bg-black/80 hover:bg-[#FF2028] text-white transition-all duration-200 border border-white/10 backdrop-blur-md cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Info Strip */}
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-2 border-t border-white/10 text-xs font-mono text-zinc-400 gap-2">
            <span>{currentSlot.caption}</span>
            <div className="flex items-center space-x-3">
              <span>{lightboxIndex + 1} / {filteredSlots.length}</span>
              <span className="text-[#FF2028] font-bold">MANOJ D PHOTOGRAPHY</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

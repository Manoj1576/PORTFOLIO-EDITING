import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  Film,
  Camera,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Youtube,
  Instagram,
  Sliders,
  Maximize2,
  ArrowLeftRight,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

/**
 * Interactive Before / After Draggable Image Comparison Slider
 * Perfectly aligns Before and After images with zero distortion, clipping, or aspect-ratio distortion.
 */
function ImageComparisonSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "BEFORE / RAW",
  afterLabel = "AFTER / EDITED",
  fitMode = "cover", // "cover" | "contain"
  className = "",
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };
    const handleGlobalMouseUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleGlobalMouseMove);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, handleMove]);

  const objectFitClass = fitMode === "contain" ? "object-contain" : "object-cover";

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onTouchMove={handleTouchMove}
      className={`relative select-none overflow-hidden cursor-ew-resize rounded-2xl bg-[#08090C] border border-white/10 shadow-2xl group/slider ${className}`}
    >
      {/* Base Layer: BEFORE / RAW Image */}
      <img
        src={beforeSrc}
        alt="Before RAW"
        className={`w-full h-full ${objectFitClass} object-center pointer-events-none`}
        draggable={false}
      />

      {/* Top Clipped Layer: AFTER / EDITED Image */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)` }}
      >
        <img
          src={afterSrc}
          alt="After Edited"
          className={`w-full h-full ${objectFitClass} object-center pointer-events-none`}
          draggable={false}
        />
      </div>

      {/* Draggable Divider Line (Spans entire height) */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-[#FF2028] shadow-[0_0_15px_rgba(255,32,40,0.95)] pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#FF2028] border-2 border-white shadow-[0_0_20px_rgba(255,32,40,0.8)] flex items-center justify-center text-white">
          <ArrowLeftRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      </div>

      {/* Floating Badges */}
      <div className="absolute bottom-3 left-3 z-10 font-mono text-[9px] sm:text-xs px-2.5 py-1 rounded-md bg-black/85 text-zinc-300 border border-white/15 backdrop-blur-md pointer-events-none">
        {beforeLabel}
      </div>
      <div className="absolute bottom-3 right-3 z-10 font-mono text-[9px] sm:text-xs px-2.5 py-1 rounded-md bg-black/85 text-[#FF2028] border border-white/15 backdrop-blur-md font-bold pointer-events-none">
        {afterLabel}
      </div>
    </div>
  );
}

export default function ViewWorkSection() {
  const { selectedWorkHeader, photographyWork, photoEditingWork, socials } = portfolioData;

  // Modal States
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isEditingModalOpen, setIsEditingModalOpen] = useState(false);

  // Active index for photography lightbox
  const [photoIndex, setPhotoIndex] = useState(0);

  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.1 });

  // Lock body scroll when any modal is open
  useEffect(() => {
    if (isVideoModalOpen || isPhotoModalOpen || isEditingModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVideoModalOpen, isPhotoModalOpen, isEditingModalOpen]);

  // Global Keyboard Navigation for Modals
  const prevPhoto = useCallback(() => {
    setPhotoIndex((prev) => (prev > 0 ? prev - 1 : photographyWork.photos.length - 1));
  }, [photographyWork.photos.length]);

  const nextPhoto = useCallback(() => {
    setPhotoIndex((prev) => (prev < photographyWork.photos.length - 1 ? prev + 1 : 0));
  }, [photographyWork.photos.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVideoModalOpen(false);
        setIsPhotoModalOpen(false);
        setIsEditingModalOpen(false);
      }
      if (isPhotoModalOpen) {
        if (e.key === 'ArrowLeft') prevPhoto();
        if (e.key === 'ArrowRight') nextPhoto();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPhotoModalOpen, prevPhoto, nextPhoto]);

  const currentPhoto = photographyWork.photos[photoIndex] || photographyWork.photos[0];

  return (
    <section id="work" ref={sectionRef} className="py-12 md:py-16 px-6 md:px-10 relative bg-[#07080B] overflow-hidden">
      
      {/* Subtle Atmospheric Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#FF2028]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[400px] h-[400px] bg-[#0066FF]/4 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-8 md:space-y-10 relative z-20">
        
        {/* ========================================================
            SECTION HEADER (COMPACT)
           ======================================================== */}
        <div className="border-b border-white/[0.06] pb-4 space-y-1.5 select-none">
          <span className="font-mono text-xs text-[#FF2028] uppercase tracking-[0.25em] font-semibold block">
            <MaskedInline isRevealed={isRevealed} delay={0}>
              <span>{selectedWorkHeader.smallLabel}</span>
            </MaskedInline>
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wider text-[#F5F5F5]">
            <MaskedLine isRevealed={isRevealed} delay={50}>
              {selectedWorkHeader.mainHeading}
            </MaskedLine>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light max-w-2xl">
            <MaskedInline isRevealed={isRevealed} delay={100}>
              <span>{selectedWorkHeader.description}</span>
            </MaskedInline>
          </p>
        </div>

        {/* ========================================================
            TOP ROW: PHOTOGRAPHY (LEFT) | PHOTO EDITING (RIGHT)
           ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
          
          {/* 1. TOP LEFT: PHOTOGRAPHY SHOWCASE */}
          <div
            style={{
              transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isRevealed ? '100ms' : '0ms',
            }}
            className={`flex flex-col justify-between p-5 sm:p-6 rounded-2xl editorial-surface shadow-xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 relative overflow-hidden group ${
              isRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.98]'
            }`}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5 relative z-10">
              <div className="flex items-center space-x-2 font-mono text-[11px] text-cyan-400 uppercase tracking-[0.2em] font-semibold">
                <Camera className="w-3.5 h-3.5" />
                <span>PHOTOGRAPHY</span>
              </div>
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                10 CURATED FRAMES
              </span>
            </div>

            {/* Center Image Preview Frame */}
            <div
              onClick={() => {
                setPhotoIndex(0);
                setIsPhotoModalOpen(true);
              }}
              className="my-3.5 relative h-48 sm:h-52 rounded-xl overflow-hidden bg-black/60 border border-white/10 group-hover:border-cyan-500/30 transition-all cursor-pointer"
            >
              <img
                src={photographyWork.featured.src}
                alt={photographyWork.featured.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />
              
              <div className="absolute top-2 left-2 font-mono text-[8px] px-2 py-0.5 rounded bg-black/80 text-cyan-400 border border-white/10 backdrop-blur-md font-bold">
                FEATURED
              </div>

              <div className="absolute bottom-2 left-2 right-2 space-y-0.5 text-left">
                <h4 className="font-display text-base text-white truncate group-hover:text-cyan-300 transition-colors">
                  {photographyWork.featured.title}
                </h4>
                <p className="font-mono text-[9px] text-zinc-400 truncate">
                  {photographyWork.featured.caption}
                </p>
              </div>
            </div>

            {/* Bottom Trigger Button */}
            <div className="pt-0.5 relative z-10">
              <button
                onClick={() => {
                  setPhotoIndex(0);
                  setIsPhotoModalOpen(true);
                }}
                className="w-full inline-flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-white/[0.04] hover:bg-cyan-500/20 text-zinc-300 hover:text-white border border-white/10 hover:border-cyan-500/40 font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer"
              >
                <span>VIEW MORE (10 PHOTOS)</span>
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
              </button>
            </div>
          </div>

          {/* 2. TOP RIGHT: PHOTO EDITING (DRAGGABLE BEFORE/AFTER SLIDER) */}
          <div
            style={{
              transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isRevealed ? '160ms' : '0ms',
            }}
            className={`flex flex-col justify-between p-5 sm:p-6 rounded-2xl editorial-surface shadow-xl border border-white/10 hover:border-[#FF2028]/40 transition-all duration-300 relative overflow-hidden group ${
              isRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.98]'
            }`}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/5 pb-2.5 relative z-10">
              <div className="flex items-center space-x-2 font-mono text-[11px] text-[#FF2028] uppercase tracking-[0.2em] font-semibold">
                <Sliders className="w-3.5 h-3.5" />
                <span>PHOTO EDITING</span>
              </div>
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                DRAG TO COMPARE
              </span>
            </div>

            {/* Center Draggable Slider Frame (Compact) */}
            <div className="my-3.5 relative h-48 sm:h-52 flex items-center justify-center">
              <ImageComparisonSlider
                beforeSrc={photoEditingWork.featured.beforeImage}
                afterSrc={photoEditingWork.featured.afterImage}
                beforeLabel="BEFORE"
                afterLabel="EDITED"
                fitMode="cover"
                className="w-full h-full"
              />
            </div>

            {/* Bottom Trigger Button */}
            <div className="pt-0.5 relative z-10">
              <button
                onClick={() => setIsEditingModalOpen(true)}
                className="w-full inline-flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-white/[0.04] hover:bg-[#FF2028]/20 text-zinc-300 hover:text-white border border-white/10 hover:border-[#FF2028]/40 font-mono text-xs uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#FF2028]" />
                <span>VIEW FULLSCREEN</span>
              </button>
            </div>
          </div>

        </div>

        {/* ========================================================
            BOTTOM ROW: VIDEO EDITING (COMPACT FULL-WIDTH BANNER)
           ======================================================== */}
        <div
          style={{
            transition: 'opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            transitionDelay: isRevealed ? '220ms' : '0ms',
          }}
          className={`relative p-5 sm:p-7 rounded-2xl editorial-surface shadow-xl border border-white/10 hover:border-[#FF2028]/50 transition-all duration-300 overflow-hidden ${
            isRevealed ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-[0.98]'
          }`}
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-80 h-full bg-[#FF2028]/6 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
            
            {/* Left Content */}
            <div className="space-y-1.5 max-w-xl">
              <div className="flex items-center space-x-2.5 font-mono text-[11px] text-[#FF2028] uppercase tracking-[0.2em] font-semibold">
                <Film className="w-3.5 h-3.5" />
                <span>VIDEO EDITING</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">● 4K 24FPS DCI</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-white tracking-wider">
                CHECK EDITING VIDEO
              </h3>

              <p className="font-sans text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                Watch my video editing work, cinematic cuts, velocity edits, and visual storytelling.
              </p>
            </div>

            {/* Right Action Button */}
            <div className="flex-shrink-0">
              <button
                onClick={() => setIsVideoModalOpen(true)}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white font-display text-base tracking-wider uppercase shadow-glow-red transition-all duration-200 cursor-pointer hover:scale-105"
              >
                <span>CHECK EDITING VIDEO</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* ========================================================
          MODAL: 01. VIDEO EDITING (INSTAGRAM & YOUTUBE)
         ======================================================== */}
      {isVideoModalOpen && (
        <div
          onClick={() => setIsVideoModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-fadeIn select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-3xl editorial-surface border border-white/15 p-6 sm:p-8 space-y-6 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-xl bg-[#FF2028] text-white shadow-glow-red">
                  <Film className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-2xl text-white tracking-wider">
                    VIDEO EDITING
                  </h3>
                  <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">
                    OFFICIAL SOCIAL CHANNELS
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-[#FF2028] text-white transition-colors cursor-pointer"
                title="Close (ESC)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Clickable Social Channels */}
            <div className="space-y-5">
              
              {/* INSTAGRAM SECTION */}
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] text-[#FF2028] uppercase tracking-[0.2em] font-bold block">
                  INSTAGRAM
                </span>

                {/* 1. @M_FRAME_X */}
                <a
                  href={socials.instagramFan.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] hover:bg-[#FF2028]/10 border border-white/10 hover:border-[#FF2028]/60 transition-all duration-300 cursor-pointer shadow-lg"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#FD1D1D] to-[#833AB4] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <span className="font-display text-lg sm:text-xl text-white group-hover:text-[#FF2028] transition-colors tracking-wide">
                      @M_FRAME_X
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 font-mono text-xs font-bold text-zinc-400 group-hover:text-[#FF2028] group-hover:translate-x-1 transition-all">
                    <span>OPEN</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>

                {/* 2. @CINEMAS_VAULT */}
                <a
                  href={socials.instagramCinema.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] hover:bg-[#FF2028]/10 border border-white/10 hover:border-[#FF2028]/60 transition-all duration-300 cursor-pointer shadow-lg"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <span className="font-display text-lg sm:text-xl text-white group-hover:text-[#FF2028] transition-colors tracking-wide">
                      @CINEMAS_VAULT
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 font-mono text-xs font-bold text-zinc-400 group-hover:text-[#FF2028] group-hover:translate-x-1 transition-all">
                    <span>OPEN</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>

              {/* YOUTUBE SECTION */}
              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <span className="font-mono text-[11px] text-red-500 uppercase tracking-[0.2em] font-bold block">
                  YOUTUBE
                </span>

                {/* 3. APPU1576 */}
                <a
                  href={socials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-white/[0.03] hover:bg-red-600/10 border border-white/10 hover:border-red-500/60 transition-all duration-300 cursor-pointer shadow-lg"
                >
                  <div className="flex items-center space-x-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FF0000] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Youtube className="w-5 h-5" />
                    </div>
                    <span className="font-display text-lg sm:text-xl text-white group-hover:text-red-500 transition-colors tracking-wide">
                      APPU1576
                    </span>
                  </div>
                  <div className="flex items-center space-x-1.5 font-mono text-xs font-bold text-zinc-400 group-hover:text-red-500 group-hover:translate-x-1 transition-all">
                    <span>WATCH</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>

            </div>

            {/* Modal Bottom Note */}
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500 border-t border-white/10 pt-3">
              <span>MANOJ D • VIDEO EDITS</span>
              <span className="text-[#FF2028]">CLICK TO VISIT CHANNELS</span>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================
          FULLSCREEN MODAL: 02. PHOTOGRAPHY GALLERY (10 REAL PHOTOS)
         ======================================================== */}
      {isPhotoModalOpen && (
        <div
          onClick={() => setIsPhotoModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#07080B]/98 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 animate-fadeIn select-none"
        >
          {/* Top Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-white/10 pb-3 z-20"
          >
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase px-3 py-1 rounded-full bg-[#FF2028]/20 text-[#FF2028] border border-[#FF2028]/40 font-bold">
                {currentPhoto.category}
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-white tracking-wider truncate max-w-xs sm:max-w-md">
                {currentPhoto.title}
              </h3>
            </div>

            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs text-zinc-400 hidden sm:inline-block">
                PHOTO {photoIndex + 1} OF {photographyWork.photos.length}
              </span>
              <button
                onClick={() => setIsPhotoModalOpen(false)}
                className="p-2.5 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white transition-colors shadow-glow-red cursor-pointer"
                title="Close (ESC)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Main Stage (Dynamic Fit, Contain, Zero Crop) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 flex items-center justify-center overflow-hidden my-3"
          >
            {/* Left Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              className="absolute left-2 sm:left-6 z-30 p-3.5 rounded-full bg-black/80 hover:bg-[#FF2028] text-white transition-all duration-200 border border-white/10 backdrop-blur-md cursor-pointer shadow-2xl"
              title="Previous (ArrowLeft)"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Photo Container */}
            <div className="relative max-h-[72vh] max-w-[88vw] flex flex-col items-center justify-center">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="max-h-[68vh] max-w-full object-contain rounded-2xl border border-white/10 shadow-2xl"
              />
              <div className="mt-2 text-center">
                <p className="font-mono text-xs text-zinc-300">{currentPhoto.caption}</p>
              </div>
            </div>

            {/* Right Nav Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              className="absolute right-2 sm:right-6 z-30 p-3.5 rounded-full bg-black/80 hover:bg-[#FF2028] text-white transition-all duration-200 border border-white/10 backdrop-blur-md cursor-pointer shadow-2xl"
              title="Next (ArrowRight)"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Bottom Thumbnails Strip (All 10 Real Photos) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="space-y-2 border-t border-white/10 pt-3"
          >
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-400">
              <span>ALL 10 PHOTOGRAPHS</span>
              <span className="text-[#FF2028]">INDEX {photoIndex + 1} / {photographyWork.photos.length} • USE ARROW KEYS</span>
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-thin">
              {photographyWork.photos.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setPhotoIndex(idx)}
                  className={`flex-shrink-0 px-3 py-1.5 rounded-lg border font-mono text-[9px] uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center space-x-1.5 ${
                    idx === photoIndex
                      ? 'bg-[#FF2028] text-white border-[#FF2028] shadow-glow-red font-bold'
                      : 'bg-white/[0.03] text-zinc-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span>{String(idx + 1).padStart(2, '0')}.</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================
          IMMERSIVE FULLSCREEN LIGHTBOX: 03. PHOTO EDITING VIEWER
          (Occupies 90-95% viewport width & 80-88% height with natural aspect ratio)
         ======================================================== */}
      {isEditingModalOpen && (
        <div
          onClick={() => setIsEditingModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#07080B]/98 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-6 md:p-7 animate-fadeIn select-none overflow-hidden"
        >
          {/* Top Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-white/10 pb-3 z-20"
          >
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs uppercase px-3 py-1 rounded-full bg-[#FF2028]/20 text-[#FF2028] border border-[#FF2028]/40 font-bold">
                PHOTO EDITING
              </span>
              <h3 className="font-display text-lg sm:text-2xl text-white tracking-wider truncate max-w-xs sm:max-w-md">
                {photoEditingWork.featured.title}
              </h3>
            </div>

            <div className="flex items-center space-x-4">
              <span className="font-mono text-xs text-zinc-400 hidden sm:inline-block">
                DRAG DIVIDER TO COMPARE
              </span>
              <button
                onClick={() => setIsEditingModalOpen(false)}
                className="p-2.5 rounded-full bg-[#FF2028] hover:bg-[#FF3B43] text-white transition-colors shadow-glow-red cursor-pointer"
                title="Close (ESC)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Main Stage (Immersive 94vw x 84vh Container) */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex-1 w-full flex items-center justify-center overflow-hidden my-2 sm:my-3"
          >
            <div className="w-[94vw] h-[80vh] sm:h-[83vh] md:h-[85vh] flex items-center justify-center">
              <ImageComparisonSlider
                beforeSrc={photoEditingWork.featured.beforeImage}
                afterSrc={photoEditingWork.featured.afterImage}
                beforeLabel="BEFORE / RAW"
                afterLabel="AFTER / EDITED"
                fitMode="contain"
                className="w-full h-full border border-white/15"
              />
            </div>
          </div>

          {/* Bottom Details Strip */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[10px] text-zinc-400"
          >
            <span>{photoEditingWork.featured.caption}</span>
            <span className="text-[#FF2028]">LIGHTROOM COLOR SCIENCE • ORIGINAL ASPECT RATIO PRESERVED</span>
          </div>

        </div>
      )}

    </section>
  );
}

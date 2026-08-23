import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, SlidersHorizontal, ArrowLeftRight } from 'lucide-react';

export default function BeforeAfterSlider({ data }) {
  const lightroomData = data.lightroomEdits || {
    heading: "LIGHTROOM",
    subheading: "COLOR • TONE • MOOD",
    demos: data.beforeAfterDemos || []
  };

  const demos = lightroomData.demos || [];
  const [selectedDemoIndex, setSelectedDemoIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const activeDemo = demos[selectedDemoIndex] || demos[0];

  const handleMove = useCallback(
    (clientX) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    },
    []
  );

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-white/10 gap-4">
          <div>
            <span className="font-mono text-xs text-brand-red tracking-[0.25em] uppercase font-semibold block">
              {lightroomData.subheading}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white mt-1">
              PHOTO EDITING • <span className="text-brand-red">{lightroomData.heading}</span>
            </h2>
          </div>

          {/* Demo Presets Switcher */}
          {demos.length > 1 && (
            <div className="flex items-center space-x-2">
              {demos.map((d, i) => (
                <button
                  key={d.id}
                  onClick={() => {
                    setSelectedDemoIndex(i);
                    setSliderPosition(50);
                  }}
                  className={`font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-lg border transition-all ${
                    selectedDemoIndex === i
                      ? 'bg-brand-red text-white border-brand-red shadow-glow-red font-bold'
                      : 'bg-white/[0.04] text-zinc-400 border-white/10 hover:text-white'
                  }`}
                >
                  PRESET {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Interactive Comparison Slider */}
        {activeDemo && (
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#070a14] shadow-2xl">
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              data-cursor="DRAG"
              className="relative w-full aspect-[16/9] md:aspect-[21/9] select-none cursor-ew-resize overflow-hidden"
            >
              {/* AFTER Image (Mastered Color Grade) */}
              <img
                src={activeDemo.afterImage}
                alt="After Lightroom Grade"
                className="absolute inset-0 w-full h-full object-cover saturate-125 contrast-110"
                draggable="false"
              />

              {/* BEFORE Image (Clipped Left Layer - Flat RAW Profile) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeDemo.beforeImage}
                  alt="Before Flat Raw"
                  className="absolute inset-0 w-full h-full object-cover saturate-40 contrast-75 brightness-90 filter grayscale-[40%]"
                  style={{
                    width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%',
                    maxWidth: 'none',
                  }}
                  draggable="false"
                />
              </div>

              {/* Draggable Divider Line */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] z-20 pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center Handle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-brand-red border-2 border-white shadow-glow-red flex items-center justify-center text-white">
                  <ArrowLeftRight className="w-4 h-4" />
                </div>
              </div>

              {/* Top Pills */}
              <div className="absolute top-6 left-6 z-10 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 font-mono text-xs text-zinc-300 font-bold flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-zinc-500" />
                <span>{activeDemo.beforeLabel || 'BEFORE'}</span>
              </div>

              <div className="absolute top-6 right-6 z-10 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10 font-mono text-xs text-brand-red font-bold flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                <span>{activeDemo.afterLabel || 'AFTER'}</span>
              </div>

              {/* Bottom Info Strip */}
              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center justify-between pointer-events-none">
                <div className="bg-black/85 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 max-w-lg">
                  <span className="font-display text-lg text-white tracking-wider block">
                    {activeDemo.title}
                  </span>
                  <p className="font-sans text-xs text-zinc-400 line-clamp-1 font-light">
                    {activeDemo.description}
                  </p>
                </div>

                <div className="hidden sm:flex items-center space-x-2 bg-black/85 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 font-mono text-[10px] text-zinc-400">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-brand-red" />
                  <span>DRAG HANDLE TO COMPARE</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

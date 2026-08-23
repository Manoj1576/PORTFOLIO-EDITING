import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { BeforeAfterSlot } from '../components/MediaPlaceholders';
import FilmGrain from '../components/FilmGrain';

export default function PhotoEditingPage() {
  const { photoEditingSlots } = portfolioData;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
            4 COMPARISON SLOTS
          </span>
        </div>

        {/* Page Header */}
        <div className="space-y-1.5 pb-2 select-none">
          <span className="font-mono text-xs text-[#FF2028] tracking-[0.25em] uppercase font-semibold block">
            RAW → FINAL
          </span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white">
            PHOTO <span className="text-[#FF2028]">STUDIO</span>
          </h1>
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
            Interactive Lightroom before & after comparisons. Place your raw/edited file pairs in <code className="text-[#FF2028]">public/images/photo-editing/raw_01.jpg</code> and <code className="text-[#FF2028]">edited_01.jpg</code>.
          </p>
        </div>

        {/* 4 Compact Before/After Comparison Slots Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {photoEditingSlots.map((slot) => (
            <div key={slot.id}>
              <BeforeAfterSlot
                slotNumber={slot.slotNumber}
                title={slot.title}
                rawLabel={slot.rawLabel}
                finalLabel={slot.editedLabel}
                description={slot.description}
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

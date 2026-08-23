import React, { useState } from 'react';
import { Camera, Image as ImageIcon, Maximize2 } from 'lucide-react';

/**
 * Universal Media Slot / Placeholder
 * Displays real media if available, or an elegant dark editorial glass placeholder.
 */
export function MediaSlot({
  src,
  alt = 'Media Slot',
  label = 'YOUR MEDIA',
  sublabel = 'MEDIA SLOT',
  icon: Icon = ImageIcon,
  aspect = 'aspect-[4/3]',
  className = '',
  children,
}) {
  const [hasError, setHasError] = useState(!src);

  return (
    <div
      className={`relative w-full ${aspect} rounded-[28px] overflow-hidden editorial-surface shadow-2xl flex flex-col justify-between p-7 select-none ${className}`}
    >
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setHasError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        />
      ) : (
        <>
          {/* Top Label */}
          <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-3 z-10">
            <span>{sublabel}</span>
            <span className="text-[#FF2028] font-bold">● READY</span>
          </div>

          {/* Center Minimal Icon & Label */}
          <div className="relative flex-1 flex flex-col items-center justify-center space-y-3 z-10 my-auto">
            <div className="w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 text-zinc-400 flex items-center justify-center shadow-lg">
              <Icon className="w-6 h-6 text-[#FF2028]" />
            </div>
            <span className="font-display text-xl tracking-wider text-zinc-200 uppercase">
              {label}
            </span>
          </div>

          {/* Bottom Info Bar */}
          <div className="flex items-center justify-between pt-3 border-t border-white/5 font-mono text-[9px] text-zinc-600 z-10">
            <span>MANOJ D</span>
            <span>PORTFOLIO</span>
          </div>
        </>
      )}

      {children}
    </div>
  );
}

export const MediaPlaceholder = MediaSlot;

/**
 * Reusable Photo Slot Placeholder (PhotoSlot)
 */
export function PhotoSlot({
  slotNumber = '01',
  category = 'PORTRAIT',
  title = 'Photo Slot',
  caption = 'Moments through my lens',
  onClick,
  className = '',
}) {
  return (
    <div
      onClick={onClick}
      className={`group relative rounded-[28px] overflow-hidden editorial-surface editorial-surface-interactive aspect-square shadow-2xl flex flex-col justify-between p-6 cursor-pointer select-none ${className}`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-zinc-500 border-b border-white/5 pb-2.5 z-10">
        <span>SLOT {slotNumber}</span>
        <span className="text-[#FF2028] font-bold">{category}</span>
      </div>

      {/* Center Target & Frame Marks */}
      <div className="relative flex-1 flex flex-col items-center justify-center space-y-2 z-10 my-auto">
        <div className="w-13 h-13 rounded-2xl bg-white/[0.03] border border-white/10 text-zinc-400 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
          <Camera className="w-6 h-6 text-[#FF2028]" />
        </div>
        <span className="font-display text-base tracking-wider text-zinc-300 uppercase group-hover:text-white transition-colors">
          YOUR PHOTO
        </span>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between pt-2.5 border-t border-white/5 font-mono text-[9px] text-zinc-600 z-10">
        <span className="truncate max-w-[120px]">{caption}</span>
        <Maximize2 className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#FF2028] transition-colors" />
      </div>
    </div>
  );
}

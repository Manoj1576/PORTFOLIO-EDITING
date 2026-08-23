import React from 'react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

// Premium, Lightweight 3D Mirrorless Camera + Lens Product Composition (3/4 Perspective)
function CinematicMirrorlessCamera3D() {
  return (
    <div className="relative w-full max-w-[310px] sm:max-w-[340px] aspect-[4/3] mx-auto flex items-center justify-center select-none group">
      
      {/* Cinematic Atmospheric Rim Glows (Red Accent & Blue Fill) */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#FF2028]/20 via-transparent to-[#0066FF]/15 rounded-full blur-[45px] pointer-events-none" />

      {/* Floating 3D Camera Body Rig (Angled 3/4 Perspective) */}
      <div className="relative w-full h-full animate-editorial-float flex items-center justify-center">
        
        {/* SVG Vector 3D Camera Product Render with Realistic Depth & Shading */}
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full filter drop-shadow-[0_25px_40px_rgba(0,0,0,0.95)]"
          fill="none"
        >
          {/* Defs for Cinematic Gradients and Glass Coatings */}
          <defs>
            {/* Camera Body Matte Magnesium Gradient */}
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#252733" />
              <stop offset="40%" stopColor="#14151C" />
              <stop offset="100%" stopColor="#0A0B0E" />
            </linearGradient>

            {/* Top Viewfinder Prism Gradient */}
            <linearGradient id="prismGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#323545" />
              <stop offset="60%" stopColor="#181922" />
              <stop offset="100%" stopColor="#0B0C10" />
            </linearGradient>

            {/* Lens Outer Barrel Metallic Gradient */}
            <linearGradient id="lensBarrel" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2F3140" />
              <stop offset="25%" stopColor="#1A1B24" />
              <stop offset="70%" stopColor="#0D0E13" />
              <stop offset="100%" stopColor="#20222D" />
            </linearGradient>

            {/* Multi-Coated Optical Glass Gradient */}
            <radialGradient id="glassReflection" cx="40%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#122538" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#0A101D" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#05060A" />
              <stop offset="100%" stopColor="#020305" />
            </radialGradient>

            {/* Red Accent Ring / Cine Line */}
            <linearGradient id="redAccentRing" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4B53" />
              <stop offset="60%" stopColor="#FF2028" />
              <stop offset="100%" stopColor="#990007" />
            </linearGradient>

            {/* Metallic Grip Highlights */}
            <linearGradient id="metalHighlight" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#55586D" />
              <stop offset="100%" stopColor="#1E202A" />
            </linearGradient>
          </defs>

          {/* 1. Camera Main Body (Matte Black Magnesium Alloy, 3/4 perspective) */}
          <path
            d="M 60 110 
               L 155 105 
               L 175 75 
               L 235 75 
               L 255 105 
               L 355 110 
               C 365 110, 372 118, 372 128 
               L 372 235 
               C 372 245, 365 252, 355 252 
               L 60 252 
               C 50 252, 42 245, 42 235 
               L 42 128 
               C 42 118, 50 110, 60 110 Z"
            fill="url(#bodyGrad)"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1.5"
          />

          {/* 2. Textured Right Handgrip Area */}
          <path
            d="M 42 135 
               C 42 135, 75 140, 75 180 
               C 75 220, 42 245, 42 245 Z"
            fill="#12131A"
            stroke="rgba(255, 255, 255, 0.06)"
          />
          {/* Grip Stipple Pattern Lines */}
          <line x1="52" y1="150" x2="68" y2="155" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <line x1="50" y1="165" x2="72" y2="170" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <line x1="48" y1="180" x2="72" y2="185" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <line x1="48" y1="195" x2="68" y2="200" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

          {/* 3. Top Mode Dials & Hot Shoe Mount */}
          {/* Left Mode Dial */}
          <rect x="75" y="94" width="38" height="12" rx="2" fill="url(#metalHighlight)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="84" y1="94" x2="84" y2="106" stroke="#07080B" strokeWidth="1.5" />
          <line x1="94" y1="94" x2="94" y2="106" stroke="#07080B" strokeWidth="1.5" />
          <line x1="104" y1="94" x2="104" y2="106" stroke="#07080B" strokeWidth="1.5" />

          {/* Shutter Button with Metallic Rim */}
          <ellipse cx="62" cy="104" rx="10" ry="4" fill="url(#metalHighlight)" stroke="rgba(255,255,255,0.3)" />
          <circle cx="62" cy="103" r="3" fill="#FF2028" />

          {/* Right Exposure Comp Dial */}
          <rect x="315" y="96" width="34" height="10" rx="2" fill="url(#metalHighlight)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1="324" y1="96" x2="324" y2="106" stroke="#07080B" strokeWidth="1.5" />
          <line x1="334" y1="96" x2="334" y2="106" stroke="#07080B" strokeWidth="1.5" />

          {/* EVF Viewfinder / Pentaprism Housing */}
          <path
            d="M 175 75 L 235 75 L 248 105 L 162 105 Z"
            fill="url(#prismGrad)"
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1"
          />
          {/* Hot Shoe Top Plate */}
          <rect x="190" y="69" width="30" height="6" rx="1" fill="#3D4052" stroke="rgba(255,255,255,0.25)" strokeWidth="0.8" />

          {/* Red Recording Tally / Accent Dot */}
          <circle cx="150" cy="125" r="3.5" fill="#FF2028" className="animate-pulse" />
          <circle cx="150" cy="125" r="7" stroke="#FF2028" strokeWidth="0.8" opacity="0.4" />

          {/* 4. Large Attached Cinema / Prime Lens (Extended in 3/4 Projection) */}
          {/* Lens Base Mount Flange */}
          <ellipse cx="230" cy="178" rx="88" ry="72" fill="#0A0B10" stroke="rgba(255,255,255,0.18)" strokeWidth="2" />
          
          {/* Red Cine Line / Luxury Ring */}
          <ellipse cx="230" cy="178" rx="82" ry="67" fill="none" stroke="url(#redAccentRing)" strokeWidth="2.5" />

          {/* Outer Lens Barrel with Knurled Focus Grips */}
          <ellipse cx="230" cy="178" rx="77" ry="63" fill="url(#lensBarrel)" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
          <ellipse cx="230" cy="178" rx="72" ry="58" fill="#07080C" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* Focus Ring Grooves */}
          <ellipse cx="230" cy="178" rx="66" ry="53" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Front Element Bezel */}
          <ellipse cx="230" cy="178" rx="60" ry="48" fill="#0E1017" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />

          {/* 5. Deep Optical Glass Multi-Coated Element */}
          <ellipse cx="230" cy="178" rx="54" ry="43" fill="url(#glassReflection)" />

          {/* Inner Aperture Iris */}
          <ellipse cx="230" cy="178" rx="26" ry="21" fill="#030407" stroke="rgba(255,32,40,0.5)" strokeWidth="1" />
          <circle cx="230" cy="178" r="7" fill="#000000" />

          {/* Multi-Coating Glare Reflections (Teal / Red / Violet Flairs) */}
          <path
            d="M 195 152 Q 225 142 258 156 Q 235 162 195 152 Z"
            fill="rgba(0, 229, 255, 0.25)"
            filter="blur(1px)"
          />
          <path
            d="M 205 198 Q 235 210 260 196 Q 235 190 205 198 Z"
            fill="rgba(255, 32, 40, 0.3)"
            filter="blur(1px)"
          />
          <ellipse cx="215" cy="162" rx="14" ry="7" fill="rgba(255, 255, 255, 0.2)" transform="rotate(-25 215 162)" filter="blur(1px)" />

          {/* 6. Professional Lens Markings */}
          <text
            x="200"
            y="214"
            fill="#80869B"
            fontFamily="monospace"
            fontSize="6.5"
            letterSpacing="1.5"
            fontWeight="600"
          >
            F/1.2 • 50MM PRO
          </text>
        </svg>

        {/* Ambient Under-Camera Shadow */}
        <div className="absolute -bottom-2 w-3/4 h-5 bg-black/80 rounded-full blur-[12px] pointer-events-none" />

      </div>

    </div>
  );
}

export default function CreativeJourney({ data }) {
  const { journey } = data;
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="py-16 md:py-24 px-6 md:px-10 relative bg-[#07080B] overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-10 w-[450px] h-[450px] bg-[#FF2028]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header with Masked Line Reveal */}
        <div className="border-b border-white/[0.06] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 select-none">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-[#F5F5F5]">
              <MaskedLine isRevealed={isRevealed} delay={0}>
                {journey.title}
              </MaskedLine>
            </h2>
            <p className="font-mono text-xs text-[#FF2028] uppercase tracking-[0.2em] font-semibold mt-1">
              <MaskedInline isRevealed={isRevealed} delay={80}>
                <span>{journey.subtitle}</span>
              </MaskedInline>
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="font-display text-3xl sm:text-4xl text-[#FF2028] font-bold block leading-none drop-shadow-[0_0_15px_rgba(255,32,40,0.5)]">
              <MaskedLine isRevealed={isRevealed} delay={100}>
                {journey.experience}
              </MaskedLine>
            </span>
            <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mt-0.5">
              <MaskedInline isRevealed={isRevealed} delay={160}>
                <span>{journey.experienceSubtitle}</span>
              </MaskedInline>
            </div>
          </div>
        </div>

        {/* 2-Column Creative Journey: 3D Mirrorless Camera Render + Compact Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column (30–35%): Realistic 3D Mirrorless Camera Visual Anchor */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center space-y-3">
            <CinematicMirrorlessCamera3D />
            <div className="text-center">
              <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest block">
                MIRRORLESS OPTICS & TIMELINE PACING
              </span>
              <span className="font-display text-base text-zinc-300 tracking-wider">
                4+ YEARS SHAPING VISUAL STORIES
              </span>
            </div>
          </div>

          {/* Right Column: Compact Vertical Timeline */}
          <div className="lg:col-span-8 relative pl-6 sm:pl-8 space-y-5 before:absolute before:left-[9px] sm:before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#FF2028] before:via-[#FF2028]/40 before:to-white/10">
            {journey.timeline.map((item, index) => {
              const delay = 120 + index * 60;

              return (
                <div
                  key={item.year}
                  style={{
                    transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                    transitionDelay: isRevealed ? `${delay}ms` : '0ms',
                  }}
                  className={`relative group flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 ${
                    isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                >
                  {/* Glowing Timeline Node */}
                  <div className="absolute -left-[24px] sm:-left-[28px] top-1 sm:top-1/2 sm:-translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#07080B] border-2 border-[#FF2028] shadow-[0_0_12px_rgba(255,32,40,0.9)] group-hover:scale-125 group-hover:bg-[#FF2028] transition-all duration-200" />

                  {/* Year Badge */}
                  <div className="min-w-[65px]">
                    <span className="font-display text-3xl text-[#FF2028] tracking-wider font-bold">
                      {item.year}
                    </span>
                  </div>

                  {/* Timeline Content Surface */}
                  <div className="flex-1 editorial-surface p-4 rounded-xl hover:border-[#FF2028]/40 transition-colors">
                    <p className="font-sans text-xs sm:text-sm text-zinc-200 font-medium tracking-wide">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

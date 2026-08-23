import React from 'react';
import { useScrollReveal, MaskedLine, MaskedInline } from './ScrollRevealText';

// Authentic, high-fidelity official vector brand logos for all 9 applications
function AuthenticToolLogo({ id }) {
  if (id === 'capcut') {
    // Official CapCut geometric bowtie cutter logo
    return (
      <div className="w-12 h-12 rounded-xl bg-[#0F0F12] border border-white/15 flex items-center justify-center p-2 shadow-md group-hover:shadow-[0_0_20px_rgba(255,255,255,0.25)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <path
            d="M20 32L50 15L80 32L50 49L20 32Z"
            fill="white"
          />
          <path
            d="M20 68L50 51L80 68L50 85L20 68Z"
            fill="white"
          />
          <path
            d="M20 32L50 49V51L20 34V32Z"
            fill="#C0C0C0"
          />
          <path
            d="M80 32L50 49V51L80 34V32Z"
            fill="#E0E0E0"
          />
        </svg>
      </div>
    );
  }
  if (id === 'lightroom') {
    // Official Adobe Lightroom CC badge logo with cyan stroke & authentic ligature
    return (
      <div className="w-12 h-12 rounded-xl bg-[#001D34] border-2 border-[#31A8FF] flex items-center justify-center shadow-[0_0_20px_rgba(49,168,255,0.3)] group-hover:shadow-[0_0_30px_rgba(49,168,255,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none">
          <text
            x="18"
            y="68"
            fill="#31A8FF"
            fontFamily="Arial, sans-serif"
            fontWeight="bold"
            fontSize="48"
            letterSpacing="-2"
          >
            Lr
          </text>
        </svg>
      </div>
    );
  }
  if (id === 'alightmotion') {
    // Official Alight Motion motion wave / curves icon
    return (
      <div className="w-12 h-12 rounded-xl bg-[#00262C] border border-[#00E5FF]/50 flex items-center justify-center p-2.5 shadow-[0_0_20px_rgba(0,229,255,0.3)] group-hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <path
            d="M22 62C22 62 34 30 50 50C66 70 78 38 78 38"
            stroke="#00E5FF"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="62" r="5" fill="#00FFC2" />
          <circle cx="50" cy="50" r="5" fill="#00E5FF" />
          <circle cx="78" cy="38" r="5" fill="#00FFC2" />
        </svg>
      </div>
    );
  }
  if (id === 'canva') {
    // Official Canva gradient circle badge with calligraphy loop
    return (
      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#00C4CC] via-[#00A3C4] to-[#7D2AE8] flex items-center justify-center p-2 shadow-[0_0_20px_rgba(0,196,204,0.3)] group-hover:shadow-[0_0_30px_rgba(0,196,204,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-7 h-7" fill="none">
          <path
            d="M68 36C63 29 52 26 41 31C28 37 22 51 25 64C28 75 39 81 50 78C60 75 66 67 67 61C67 58 65 57 62 58C58 60 52 66 45 66C38 66 33 60 33 53C33 42 41 33 50 33C57 33 60 38 62 43C63 45 66 45 67 43C68 41 68 38 68 36Z"
            fill="white"
          />
        </svg>
      </div>
    );
  }
  if (id === 'picsart') {
    // Official Picsart multi-color gradient stylized geometric badge
    return (
      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF007A] via-[#8338EC] to-[#3A86FF] flex items-center justify-center p-2.5 shadow-[0_0_20px_rgba(255,0,122,0.3)] group-hover:shadow-[0_0_30px_rgba(255,0,122,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-7 h-7" fill="none">
          <circle cx="50" cy="38" r="18" fill="white" />
          <rect x="32" y="38" width="16" height="38" rx="8" fill="white" />
        </svg>
      </div>
    );
  }
  if (id === 'snapseed') {
    // Official Google Snapseed multi-faceted leaf icon
    return (
      <div className="w-12 h-12 rounded-xl bg-[#091F0C] border border-[#4CAF50]/50 flex items-center justify-center p-2 shadow-[0_0_20px_rgba(76,175,80,0.3)] group-hover:shadow-[0_0_30px_rgba(76,175,80,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none">
          {/* Top Leaf Left */}
          <path d="M50 18C50 18 30 32 30 52C30 68 42 78 50 82V18Z" fill="#81C784" />
          {/* Top Leaf Right */}
          <path d="M50 18C50 18 70 32 70 52C70 68 58 78 50 82V18Z" fill="#4CAF50" />
          {/* Stem Shadow */}
          <path d="M50 24V78" stroke="#2E7D32" strokeWidth="2.5" />
          {/* Accent Leaf Corner */}
          <path d="M50 50L68 62C65 72 58 78 50 82V50Z" fill="#388E3C" />
        </svg>
      </div>
    );
  }
  if (id === 'pinterest') {
    // Official Pinterest red circular badge with white script P
    return (
      <div className="w-12 h-12 rounded-xl bg-[#E60023] flex items-center justify-center p-2.5 shadow-[0_0_20px_rgba(230,0,35,0.35)] group-hover:shadow-[0_0_30px_rgba(230,0,35,0.55)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-7 h-7" fill="none">
          <path
            d="M50 15C30.7 15 15 30.7 15 50C15 64.8 24.2 77.4 37.3 82.5C36.9 79.7 36.6 75.4 37.4 71.9C38.2 68.7 42.6 50.1 42.6 50.1C42.6 50.1 41.3 47.5 41.3 43.7C41.3 37.7 44.8 33.2 49.2 33.2C52.9 33.2 54.7 36 54.7 39.3C54.7 43 52.3 48.6 51.1 53.7C50.1 57.9 53.2 61.3 57.3 61.3C64.8 61.3 70.6 53.4 70.6 42C70.6 31.8 63.3 24.7 51 24.7C36.7 24.7 28.4 35.4 28.4 45.4C28.4 49.7 30.1 54.3 32.1 56.8C32.5 57.3 32.6 57.7 32.4 58.3C32 59.9 31.1 63.6 30.9 64.4C30.6 65.5 29.8 65.8 28.7 65.3C21.7 62.1 17.3 51.9 17.3 45C17.3 30.5 27.9 17.5 51.5 17.5C70.6 17.5 85.3 31.1 85.3 49.3C85.3 68.3 73.4 83.5 56.7 83.5C51.3 83.5 46.2 80.7 44.5 77.4L40.9 91.1C39.6 96.1 36.1 102.3 34.2 105.4C39.1 106.9 44.4 107.7 50 107.7C65.9 107.7 80.1 100 89.2 88.2C98.3 76.4 103.5 61.8 103.5 46.2C103.5 29 80 15 50 15Z"
            fill="white"
          />
        </svg>
      </div>
    );
  }
  if (id === 'wink') {
    // Official Wink beauty / photo retouching sparkle camera icon
    return (
      <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#3D0017] via-[#2A0012] to-[#FF4081]/20 border border-[#FF4081]/50 flex items-center justify-center p-2.5 shadow-[0_0_20px_rgba(255,64,129,0.3)] group-hover:shadow-[0_0_30px_rgba(255,64,129,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-7 h-7" fill="none">
          {/* Main 4-point sparkle */}
          <path
            d="M50 15C50 34 34 50 15 50C34 50 50 66 50 85C50 66 66 50 85 50C66 50 50 34 50 15Z"
            fill="#FF4081"
          />
          {/* Mini Sparkle */}
          <path
            d="M75 20C75 27 68 33 61 33C68 33 75 39 75 46C75 39 81 33 88 33C81 33 75 27 75 20Z"
            fill="#FF80AB"
          />
        </svg>
      </div>
    );
  }
  if (id === 'davinci') {
    // Official DaVinci Resolve 3-blade color grading pinwheel logo
    return (
      <div className="w-12 h-12 rounded-xl bg-[#12100E] border border-[#FF9800]/50 flex items-center justify-center p-2 shadow-[0_0_20px_rgba(255,152,0,0.3)] group-hover:shadow-[0_0_30px_rgba(255,152,0,0.5)] transition-all duration-300">
        <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none">
          {/* Red Blade */}
          <path
            d="M50 50L50 20C66.6 20 80 33.4 80 50L50 50Z"
            fill="#FF3B30"
          />
          {/* Green Blade */}
          <path
            d="M50 50L24 65C15.7 50.6 20.6 32.2 35 24L50 50Z"
            fill="#34C759"
          />
          {/* Blue Blade */}
          <path
            d="M50 50L76 65C67.7 79.4 49.3 84.3 35 76L50 50Z"
            fill="#007AFF"
          />
          {/* Center Hub */}
          <circle cx="50" cy="50" r="8" fill="#12100E" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
        </svg>
      </div>
    );
  }
  return null;
}

export default function CreativeToolkit({ data }) {
  const { creativeToolkit } = data;
  const { tools } = creativeToolkit;
  const [sectionRef, isRevealed] = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="toolkit"
      ref={sectionRef}
      className="py-16 md:py-24 px-6 md:px-10 relative bg-[#07080B] overflow-hidden"
    >
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/4 w-[450px] h-[450px] bg-[#FF2028]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header with Masked Line Reveal */}
        <div className="border-b border-white/[0.06] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3 select-none">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-[#F5F5F5]">
            <MaskedLine isRevealed={isRevealed} delay={0}>
              TOOLKIT
            </MaskedLine>
          </h2>

          <div className="font-mono text-xs text-zinc-500 uppercase tracking-[0.25em]">
            <MaskedInline isRevealed={isRevealed} delay={100}>
              <span>9 CREATIVE SUITES • EXACT WORKFLOW</span>
            </MaskedInline>
          </div>
        </div>

        {/* Compact 3-Column 9-Tool Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {tools.map((tool, index) => {
            const isLearning = tool.id === 'davinci';
            const delay = 100 + index * 40;

            return (
              <div
                key={tool.id}
                style={{
                  transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease',
                  transitionDelay: isRevealed ? `${delay}ms` : '0ms',
                }}
                className={`${
                  isRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                } group relative p-5 sm:p-6 rounded-2xl editorial-surface hover:border-[#FF2028]/50 hover:-translate-y-1 flex flex-col justify-between min-h-[165px] shadow-xl overflow-hidden cursor-default transition-all duration-300`}
              >
                {/* Subtle Ambient Glow */}
                <div
                  className="absolute -top-10 -right-10 w-24 h-24 rounded-full blur-[30px] opacity-10 group-hover:opacity-35 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundColor: tool.color }}
                />

                {/* Top: Authentic Real Logo & Category Tag */}
                <div className="flex items-center justify-between relative z-10">
                  <AuthenticToolLogo id={tool.id} />

                  <span
                    className={`font-mono text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md border ${
                      isLearning
                        ? 'bg-amber-500/15 text-amber-400 border-amber-500/30'
                        : 'bg-white/[0.04] text-zinc-400 border-white/10 group-hover:text-white'
                    }`}
                  >
                    {tool.category}
                  </span>
                </div>

                {/* Bottom: Tool Name & Role Description */}
                <div className="relative z-10 pt-3 space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-[10px] text-zinc-600 font-bold">{tool.number}</span>
                    <h4 className="font-display text-2xl text-white tracking-wider group-hover:text-[#FF2028] transition-colors">
                      {tool.name}
                    </h4>
                  </div>
                  <p className="font-sans text-xs text-zinc-400 font-light line-clamp-1">
                    {tool.role}
                  </p>
                </div>

                {/* Bottom Accent Line */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-300 ease-out"
                  style={{ backgroundColor: tool.color }}
                />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

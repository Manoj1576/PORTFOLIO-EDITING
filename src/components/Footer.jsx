import React from 'react';

export default function Footer({ data }) {
  const { footer, socials } = data;

  return (
    <footer className="py-16 px-6 md:px-12 border-t border-white/[0.06] bg-[#07080B] relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Identity */}
        <div className="space-y-1">
          <div className="flex items-center justify-center md:justify-start space-x-2.5">
            <span className="w-2 h-2 rounded-full bg-[#FF2028] shadow-[0_0_10px_rgba(255,32,40,0.8)] animate-pulse" />
            <span className="font-display tracking-wider text-xl text-white">
              {footer.name}
            </span>
          </div>
          <p className="font-mono text-[10px] text-zinc-500 tracking-[0.22em] uppercase">
            {footer.title} • {footer.tagline}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-7 font-mono text-xs text-zinc-400">
          <a
            href={socials.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF2028] transition-colors cursor-pointer"
          >
            YouTube
          </a>
          <a
            href={socials.instagramFan.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF2028] transition-colors cursor-pointer"
          >
            Instagram (@M_FRAMEX_)
          </a>
          <a
            href={socials.instagramCinema.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FF2028] transition-colors cursor-pointer"
          >
            Instagram (@CINEMAS_VAULT)
          </a>
        </div>

        {/* Copyright */}
        <div>
          <span className="font-mono text-xs text-zinc-500 tracking-wider">
            {footer.copyright}
          </span>
        </div>

      </div>
    </footer>
  );
}

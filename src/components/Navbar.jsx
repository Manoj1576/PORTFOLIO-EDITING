import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ activeSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: isHomePage ? '#work' : '/#work', sectionId: 'work' },
    { name: 'ABOUT', href: isHomePage ? '#about' : '/#about', sectionId: 'about' },
    { name: 'SERVICES', href: isHomePage ? '#services' : '/#services', sectionId: 'services' },
    { name: 'CONTACT', href: isHomePage ? '#contact' : '/#contact', sectionId: 'contact' },
  ];

  const handleNavClick = (e, href) => {
    if (isHomePage && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#07080B]/92 backdrop-blur-xl border-b border-white/[0.06] py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between">
        
        {/* Top-Left: Minimal Brand */}
        <Link to="/" className="group flex items-center space-x-3 cursor-pointer">
          <div className="w-2 h-2 rounded-full bg-[#FF2028] shadow-[0_0_10px_rgba(255,32,40,0.8)] animate-pulse" />
          <div className="flex flex-col">
            <span className="font-display text-2xl text-[#F5F5F5] tracking-wider group-hover:text-[#FF2028] transition-colors">
              MANOJ D
            </span>
            <span className="font-mono text-[8px] text-zinc-500 tracking-[0.25em] uppercase -mt-1 hidden sm:block">
              VIDEO EDITOR • PHOTOGRAPHER
            </span>
          </div>
        </Link>

        {/* Top-Right: Minimal Navigation (WORK, ABOUT, SERVICES, CONTACT) */}
        <nav className="hidden md:flex items-center space-x-9">
          {navLinks.map((link) => {
            const isActive = isHomePage && activeSection === link.sectionId;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`font-mono text-xs uppercase tracking-[0.22em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'text-[#FF2028] font-bold drop-shadow-[0_0_10px_rgba(255,32,40,0.6)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-white/[0.04] border border-white/10 text-white hover:text-[#FF2028] transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#07080B]/98 backdrop-blur-2xl border-b border-white/10 px-6 py-6 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-3 font-mono text-xs">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-zinc-300 hover:text-[#FF2028] py-2 border-b border-white/5 uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import WhatICreate from './components/WhatICreate';
import ViewWorkSection from './components/ViewWorkSection';
import CreativeUniverse from './components/CreativeUniverse';
import CreativeToolkit from './components/CreativeToolkit';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FilmGrain from './components/FilmGrain';

function MainPortfolio({ data }) {
  const [activeSection, setActiveSection] = useState('hero');

  // Lightweight scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'work', 'social', 'toolkit', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sec of sections) {
        const elem = document.getElementById(sec);
        if (elem) {
          const top = elem.offsetTop;
          const height = elem.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 relative selection:bg-[#FF2028] selection:text-white transition-colors duration-300 overflow-x-hidden">
      
      {/* Fixed Compact Navbar */}
      <Navbar activeSection={activeSection} />

      {/* 01 — HERO */}
      <Hero data={data} />

      {/* 02 — ABOUT ME */}
      <AboutMe data={data} />

      {/* 03 — WHAT I CREATE */}
      <WhatICreate />

      {/* 04 — SELECTED WORK (Three Crafts. One Vision. — Video Editing, Photography, Photo Editing) */}
      <ViewWorkSection />

      {/* 05 — CREATIVE SOCIAL HUBS */}
      <CreativeUniverse data={data} />

      {/* 06 — TOOLKIT */}
      <CreativeToolkit data={data} />

      {/* 07 — COLLABORATION DISCIPLINES & CONTACT ME */}
      <ContactSection data={data} />

      {/* FOOTER */}
      <Footer data={data} />
    </div>
  );
}

export default function App() {
  const [data] = useState(portfolioData);

  return (
    <Router>
      {/* Subtle Film Grain */}
      <FilmGrain enabled={true} opacity={0.02} />

      {/* Unified Routes System */}
      <Routes>
        <Route path="/" element={<MainPortfolio data={data} />} />
      </Routes>
    </Router>
  );
}

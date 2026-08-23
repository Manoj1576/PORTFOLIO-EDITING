import React, { useState } from 'react';
import { X, Check, RotateCcw, Sliders, Sparkles, Eye, ShieldCheck, Palette } from 'lucide-react';

export default function CustomizeDrawer({
  isOpen,
  onClose,
  config,
  setConfig,
  onReset,
}) {
  const [activeTab, setActiveTab] = useState('THEME'); // 'THEME' | 'CONTENT' | 'EFFECTS' | 'SECTIONS'

  if (!isOpen) return null;

  const colorPalettes = {
    primary: [
      { name: 'Crimson Red', hex: '#e50914' },
      { name: 'Electric Purple', hex: '#9333ea' },
      { name: 'Neon Blue', hex: '#0066ff' },
      { name: 'Cyan Spark', hex: '#06b6d4' },
      { name: 'Sunset Amber', hex: '#f59e0b' },
    ],
    accent: [
      { name: 'Ruby', hex: '#ff2a3b' },
      { name: 'Cyan', hex: '#00d2ff' },
      { name: 'Magenta', hex: '#d946ef' },
      { name: 'Emerald', hex: '#10b981' },
      { name: 'Gold', hex: '#fbbf24' },
    ],
    backgrounds: [
      { name: 'Deep Navy (Default)', hex: '#03050a' },
      { name: 'Pure Black', hex: '#000000' },
      { name: 'Midnight Dark', hex: '#070a14' },
      { name: 'Charcoal Film', hex: '#0b0e17' },
    ],
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 left-0 max-w-full flex pl-0 pr-10 md:pr-0">
        <div className="w-screen max-w-md bg-[#070a14] border-r border-white/10 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 bg-[#03050a]/90 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-lg bg-brand-red/20 text-brand-red border border-brand-red/30">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl text-white tracking-wider">
                  CUSTOMIZE PORTFOLIO
                </h3>
                <p className="font-mono text-[10px] text-zinc-400 tracking-widest uppercase">
                  LIVE STUDIO CONTROLS
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-brand-red text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex border-b border-white/10 bg-black/40 px-6 py-2 gap-2 overflow-x-auto">
            {['THEME', 'EFFECTS', 'PROFILE', 'SECTIONS'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`font-mono text-xs py-1.5 px-3 rounded-lg uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? 'bg-brand-red text-white font-bold shadow-glow-red'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* 1. THEME TAB */}
            {activeTab === 'THEME' && (
              <div className="space-y-6 animate-fadeIn">
                {/* Primary Accent Color */}
                <div className="space-y-2.5">
                  <label className="block font-mono text-xs text-zinc-400 uppercase tracking-widest">
                    PRIMARY BRAND COLOR
                  </label>
                  <div className="flex items-center space-x-3">
                    {colorPalettes.primary.map((c) => (
                      <button
                        key={c.hex}
                        onClick={() => setConfig({ ...config, primaryColor: c.hex })}
                        className={`w-9 h-9 rounded-full transition-transform flex items-center justify-center ${
                          config.primaryColor === c.hex
                            ? 'scale-125 ring-2 ring-white shadow-glow-red'
                            : 'hover:scale-110 opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        {config.primaryColor === c.hex && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Accent Color */}
                <div className="space-y-2.5">
                  <label className="block font-mono text-xs text-zinc-400 uppercase tracking-widest">
                    ACCENT GLOW COLOR
                  </label>
                  <div className="flex items-center space-x-3">
                    {colorPalettes.accent.map((c) => (
                      <button
                        key={c.hex}
                        onClick={() => setConfig({ ...config, accentColor: c.hex })}
                        className={`w-9 h-9 rounded-full transition-transform flex items-center justify-center ${
                          config.accentColor === c.hex
                            ? 'scale-125 ring-2 ring-white'
                            : 'hover:scale-110 opacity-70 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      >
                        {config.accentColor === c.hex && (
                          <Check className="w-4 h-4 text-white" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Background Tone */}
                <div className="space-y-2.5">
                  <label className="block font-mono text-xs text-zinc-400 uppercase tracking-widest">
                    BACKGROUND ATMOSPHERE
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {colorPalettes.backgrounds.map((bg) => (
                      <button
                        key={bg.hex}
                        onClick={() => setConfig({ ...config, bgColor: bg.hex })}
                        className={`p-3 rounded-xl border font-mono text-xs text-left transition-all ${
                          config.bgColor === bg.hex
                            ? 'border-brand-red bg-brand-red/10 text-white font-bold'
                            : 'border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20'
                        }`}
                      >
                        <div
                          className="w-4 h-4 rounded-full border border-white/20 mb-1.5"
                          style={{ backgroundColor: bg.hex }}
                        />
                        <span>{bg.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. EFFECTS TAB */}
            {activeTab === 'EFFECTS' && (
              <div className="space-y-4 animate-fadeIn">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-sans text-sm text-white font-medium block">
                      Film Grain Effect
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      Analog cinema texture overlay
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.grainEnabled}
                    onChange={(e) => setConfig({ ...config, grainEnabled: e.target.checked })}
                    className="w-5 h-5 accent-brand-red rounded"
                  />
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-sans text-sm text-white font-medium block">
                      Embers & Particles
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      Ambient floating cinematic embers
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.particlesEnabled}
                    onChange={(e) => setConfig({ ...config, particlesEnabled: e.target.checked })}
                    className="w-5 h-5 accent-brand-red rounded"
                  />
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-sans text-sm text-white font-medium block">
                      Custom Cinematic Cursor
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      Contextual magnetic precision cursor
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.cursorEnabled}
                    onChange={(e) => setConfig({ ...config, cursorEnabled: e.target.checked })}
                    className="w-5 h-5 accent-brand-red rounded"
                  />
                </div>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-sans text-sm text-white font-medium block">
                      Smooth Motion Scrolling
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      Silky anchor navigation easing
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={config.smoothScroll}
                    onChange={(e) => setConfig({ ...config, smoothScroll: e.target.checked })}
                    className="w-5 h-5 accent-brand-red rounded"
                  />
                </div>
              </div>
            )}

            {/* 3. PROFILE CONTENT TAB */}
            {activeTab === 'PROFILE' && (
              <div className="space-y-4 animate-fadeIn">
                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1">
                    DISPLAY NAME
                  </label>
                  <input
                    type="text"
                    value={config.name}
                    onChange={(e) => setConfig({ ...config, name: e.target.value })}
                    className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-red"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1">
                    PRIMARY TAGLINE
                  </label>
                  <input
                    type="text"
                    value={config.tagline}
                    onChange={(e) => setConfig({ ...config, tagline: e.target.value })}
                    className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-red"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1">
                    SUBTITLE
                  </label>
                  <input
                    type="text"
                    value={config.subtitle}
                    onChange={(e) => setConfig({ ...config, subtitle: e.target.value })}
                    className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-red"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1">
                    CONTACT EMAIL
                  </label>
                  <input
                    type="email"
                    value={config.email}
                    onChange={(e) => setConfig({ ...config, email: e.target.value })}
                    className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-brand-red"
                  />
                </div>
              </div>
            )}

            {/* 4. SECTIONS TOGGLE TAB */}
            {activeTab === 'SECTIONS' && (
              <div className="space-y-3 animate-fadeIn">
                <p className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-2">
                  ENABLE / DISABLE SECTIONS
                </p>
                {Object.keys(config.sections).map((secKey) => (
                  <div
                    key={secKey}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between"
                  >
                    <span className="font-mono text-xs text-white uppercase tracking-wider">
                      {secKey}
                    </span>
                    <input
                      type="checkbox"
                      checked={config.sections[secKey]}
                      onChange={(e) =>
                        setConfig({
                          ...config,
                          sections: {
                            ...config.sections,
                            [secKey]: e.target.checked,
                          },
                        })
                      }
                      className="w-4 h-4 accent-brand-red rounded"
                    />
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Footer Controls */}
          <div className="p-6 border-t border-white/10 bg-[#03050a] flex items-center space-x-3">
            <button
              onClick={onReset}
              className="flex-1 py-3 rounded-xl border border-white/10 hover:border-brand-red text-zinc-400 hover:text-white font-mono text-xs tracking-widest uppercase transition-colors flex items-center justify-center space-x-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RESET DEFAULTS</span>
            </button>

            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs tracking-widest uppercase transition-all shadow-glow-red font-bold"
            >
              APPLY & CLOSE
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

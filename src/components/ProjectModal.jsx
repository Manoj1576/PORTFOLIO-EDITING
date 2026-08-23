import React, { useState } from 'react';
import { X, Play, ExternalLink, Sliders, CheckCircle2, ArrowRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [activeStage, setActiveStage] = useState('FINAL'); // 'RAW' | 'EDIT' | 'FINAL'
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  if (!project) return null;

  const isVideo = project.category === 'VIDEO' || !!project.videoUrl;
  const stages = isVideo
    ? [
        { key: 'RAW', label: 'RAW FOOTAGE' },
        { key: 'EDIT', label: 'EDIT & PACING' },
        { key: 'FINAL', label: 'FINAL GRADE' },
      ]
    : [
        { key: 'RAW', label: 'ORIGINAL SHOT' },
        { key: 'EDIT', label: 'RETOUCH & MASK' },
        { key: 'FINAL', label: 'FINAL MASTER' },
      ];

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto animate-fadeIn">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-[#070a14] border border-white/20 rounded-2xl overflow-hidden shadow-2xl my-auto">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#03050a]/80">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded bg-brand-red/20 text-brand-red border border-brand-red/40 font-bold">
              {project.category}
            </span>
            <h3 className="font-display text-xl sm:text-2xl text-white tracking-wider">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            data-cursor="CLOSE"
            className="p-2 rounded-full bg-white/10 hover:bg-brand-red text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Media Stage Viewer */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Stage Selector Pills (RAW -> EDIT -> FINAL) */}
            <div className="flex items-center space-x-2 bg-black/60 p-1 rounded-xl border border-white/10">
              {stages.map((stg) => (
                <button
                  key={stg.key}
                  onClick={() => {
                    setActiveStage(stg.key);
                    setIsPlayingVideo(false);
                  }}
                  className={`flex-1 py-1.5 px-2 rounded-lg font-mono text-[11px] tracking-wider transition-all duration-200 uppercase font-semibold ${
                    activeStage === stg.key
                      ? 'bg-brand-red text-white shadow-glow-red'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {stg.label}
                </button>
              ))}
            </div>

            {/* Stage Media Display */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-black group">
              {isPlayingVideo && project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  autoPlay
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-all duration-500 ${
                      activeStage === 'RAW'
                        ? 'saturate-50 contrast-75 brightness-90'
                        : activeStage === 'EDIT'
                        ? 'contrast-110 saturate-90'
                        : 'saturate-110 contrast-105'
                    }`}
                  />

                  {/* Overlay badge showing current stage */}
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md px-3 py-1 rounded-md border border-white/10 font-mono text-[10px] text-brand-red font-bold">
                    STAGE: {activeStage}
                  </div>

                  {/* Play Video Button if Video project */}
                  {project.videoUrl && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                      <button
                        onClick={() => setIsPlayingVideo(true)}
                        className="flex items-center space-x-3 bg-brand-red hover:bg-brand-red-bright text-white px-5 py-2.5 rounded-full font-display text-lg tracking-wider shadow-glow-red transform hover:scale-105 transition-all"
                      >
                        <Play className="w-5 h-5 fill-current" />
                        <span>WATCH VIDEO →</span>
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Stage Description Helper */}
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 px-1">
              <span>{activeStage === 'RAW' ? 'Original unedited flat profile' : activeStage === 'EDIT' ? 'Structure, masking & composition' : 'Mastered color grading & film grain'}</span>
              <span className="text-brand-red font-bold">MANOJ D ARCHIVE</span>
            </div>
          </div>

          {/* Right Column: Project Details & Breakdown */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Meta Grid */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono">
                <div>
                  <span className="text-zinc-500 block text-[10px]">MY ROLE</span>
                  <span className="text-white font-medium">{project.role}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px]">TOOLS USED</span>
                  <span className="text-brand-red font-medium">{project.tools.join(' • ')}</span>
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-1.5">
                <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                  <span>OVERVIEW</span>
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* The Approach */}
              <div className="space-y-1.5">
                <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                  <span>THE APPROACH</span>
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {project.approach}
                </p>
              </div>

              {/* Final Result */}
              <div className="space-y-1.5">
                <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-semibold flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>FINAL RESULT</span>
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  {project.finalResult}
                </p>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              {project.videoUrl ? (
                <button
                  onClick={() => setIsPlayingVideo(true)}
                  className="flex items-center space-x-2 font-display text-lg tracking-wider text-brand-red hover:text-white transition-colors"
                >
                  <span>WATCH FULL VIDEO</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <span className="font-mono text-xs text-zinc-500">DIGITAL MASTER ASSET</span>
              )}

              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg border border-white/20 text-xs font-mono text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

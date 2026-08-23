import React, { useState } from 'react';
import { X, Send, CheckCircle2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ContactModal({ isOpen, onClose, defaultEmail }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Video Editing',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#e50914', '#0066ff', '#ffffff'],
    });

    setTimeout(() => {
      // Optional auto close after 3s
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#070a14] border border-white/20 rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-brand-red text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-display text-3xl text-white tracking-wider">
              MESSAGE SENT!
            </h3>
            <p className="text-sm text-zinc-300 font-light max-w-xs mx-auto">
              Thank you for reaching out. Manoj will review your project details and respond promptly.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-xl bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs tracking-widest uppercase transition-all shadow-glow-red"
            >
              DONE
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <span className="font-mono text-xs text-brand-red tracking-[0.25em] uppercase font-bold">
                LET'S COLLABORATE
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-white tracking-wider mt-1">
                START A PROJECT
              </h3>
              <p className="text-xs text-zinc-400 font-light mt-1">
                Tell me about your video, photography or visual design vision.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Miller"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-red transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                  PROJECT TYPE
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-red transition-colors"
                >
                  <option value="Video Editing">Video Editing (Reels, YouTube, Long-form)</option>
                  <option value="Color Grading & Lightroom">Color Grading & Lightroom</option>
                  <option value="Poster & Visual Design">Poster & Visual Design</option>
                  <option value="Photography">Photography (Portrait, Events, Nature)</option>
                  <option value="Content Creation Strategy">Content Creation & Social Media</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[10px] text-zinc-400 uppercase tracking-widest mb-1.5">
                  PROJECT DETAILS / VISION
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Briefly describe your project, timeline, and goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#0c1020] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-brand-red transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-brand-red hover:bg-brand-red-bright text-white font-display text-xl tracking-wider uppercase transition-all shadow-glow-red flex items-center justify-center space-x-2"
              >
                <span>SEND INQUIRY</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

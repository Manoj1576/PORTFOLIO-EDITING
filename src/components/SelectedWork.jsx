import React, { useState } from 'react';
import { ArrowRight, Play, Eye } from 'lucide-react';
import ProjectModal from './ProjectModal';

export default function SelectedWork({ data }) {
  const projects = data.selectedWork || data.projects || [];
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = ['ALL', 'VIDEO', 'POSTER', 'PHOTO', 'LIGHTROOM', 'SOCIAL'];

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'ALL') return true;
    return p.tags?.includes(activeFilter) || p.category === activeFilter;
  });

  return (
    <section id="work" className="py-16 md:py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header with Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-white/10 gap-4">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wider text-white">
              SELECTED <span className="text-brand-red">WORK</span>
            </h2>
            <p className="font-mono text-xs text-zinc-400 tracking-[0.25em] uppercase mt-1">
              CURATED EDITORIAL & VISUAL REPERTOIRE
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center flex-wrap gap-2 sm:gap-4">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                data-cursor={tab}
                className={`font-mono text-xs tracking-widest uppercase transition-all duration-200 py-1 px-2.5 rounded relative ${
                  activeFilter === tab
                    ? 'text-white font-bold'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab}
                {activeFilter === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-red shadow-glow-red rounded-full" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Collage Grid */}
        {activeFilter === 'ALL' && projects.length >= 11 ? (
          /* Exact Reference Collage Layout */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3 sm:gap-4 auto-rows-[135px] sm:auto-rows-[150px]">
            
            {/* 1. Warrior */}
            <div
              onClick={() => setSelectedProject(projects[0])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[0].image}
                alt={projects[0].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[0].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[0].title}</span>
              </div>
            </div>

            {/* 2. Inferno Fire */}
            <div
              onClick={() => setSelectedProject(projects[1])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[1].image}
                alt={projects[1].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[1].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[1].title}</span>
              </div>
            </div>

            {/* 3. LIVE TO RIDE (Tall Card spanning 2 rows in column 3) */}
            <div
              onClick={() => setSelectedProject(projects[2])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-brand-red/40 bg-[#070a14] cursor-pointer md:row-span-2 col-span-2 sm:col-span-1 md:col-span-1 hover:border-brand-red transition-all duration-500 shadow-glow-red/30"
            >
              <img
                src={projects[2].image}
                alt={projects[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-between p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] bg-brand-red text-white px-2 py-0.5 rounded font-bold uppercase">
                    FEATURED
                  </span>
                  <div className="w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white">
                    <Play className="w-3 h-3 fill-current" />
                  </div>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-brand-red font-bold block">{projects[2].category}</span>
                  <span className="font-display text-base text-white tracking-wider leading-tight block">{projects[2].title}</span>
                </div>
              </div>
            </div>

            {/* 4. Warm Portrait */}
            <div
              onClick={() => setSelectedProject(projects[3])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[3].image}
                alt={projects[3].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[3].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[3].title}</span>
              </div>
            </div>

            {/* 5. Blue Glow VFX */}
            <div
              onClick={() => setSelectedProject(projects[4])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[4].image}
                alt={projects[4].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[4].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[4].title}</span>
              </div>
            </div>

            {/* 6. Dark Car */}
            <div
              onClick={() => setSelectedProject(projects[5])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[5].image}
                alt={projects[5].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[5].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[5].title}</span>
              </div>
            </div>

            {/* 7. VIEW MORE WORK (Tall Card on far right spanning 2 rows) */}
            <div
              onClick={() => setActiveFilter('VIDEO')}
              data-cursor="EXPLORE"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#0c1020] cursor-pointer md:row-span-2 col-span-2 sm:col-span-1 md:col-span-1 hover:border-white/30 transition-all duration-300 flex flex-col items-center justify-center p-4 text-center space-y-3"
            >
              <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-brand-red group-hover:border-brand-red group-hover:scale-110 transition-all">
                <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div>
                <span className="font-display text-lg sm:text-xl text-white tracking-wider block">
                  VIEW MORE WORK
                </span>
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mt-1 block">
                  11+ ARCHIVED
                </span>
              </div>
            </div>

            {/* Row 2 items: */}
            {/* 8. Cyberpunk */}
            <div
              onClick={() => setSelectedProject(projects[6])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[6].image}
                alt={projects[6].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[6].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[6].title}</span>
              </div>
            </div>

            {/* 9. Joker */}
            <div
              onClick={() => setSelectedProject(projects[7])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[7].image}
                alt={projects[7].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[7].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[7].title}</span>
              </div>
            </div>

            {/* (Column 3 is occupied by Live To Ride) */}

            {/* 10. Nordic Peaks */}
            <div
              onClick={() => setSelectedProject(projects[8])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[8].image}
                alt={projects[8].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[8].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[8].title}</span>
              </div>
            </div>

            {/* 11. Female Portrait */}
            <div
              onClick={() => setSelectedProject(projects[9])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[9].image}
                alt={projects[9].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[9].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[9].title}</span>
              </div>
            </div>

            {/* 12. Male Portrait */}
            <div
              onClick={() => setSelectedProject(projects[10])}
              data-cursor="VIEW"
              className="group relative rounded-xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-300 shadow-md"
            >
              <img
                src={projects[10].image}
                alt={projects[10].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
                <span className="font-mono text-[9px] text-brand-red font-bold uppercase">{projects[10].category}</span>
                <span className="font-display text-xs text-white tracking-wider line-clamp-1">{projects[10].title}</span>
              </div>
            </div>

          </div>
        ) : (
          /* Filtered View Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                data-cursor="VIEW"
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#070a14] cursor-pointer hover:border-brand-red/60 transition-all duration-500 shadow-xl"
              >
                <div className="aspect-video w-full overflow-hidden relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                </div>
                <div className="p-4 space-y-2 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-brand-red uppercase font-bold tracking-wider">
                      {proj.category}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500">
                      {proj.role}
                    </span>
                  </div>
                  <h3 className="font-display text-xl text-white tracking-wider group-hover:text-brand-red transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 font-light">
                    {proj.overview}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Project Detail Fullscreen Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}

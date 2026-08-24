import React, { useState } from 'react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { Terminal, Layers, ArrowRight, ExternalLink, X, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filterCategories = ['All', 'BI', 'Automation', 'Finance', 'WebDev', 'Systems'];

  const filteredProjects = filter === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // CASE STUDIES & PORTFOLIO
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              SELECTED PROJECTS
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="mt-4 md:mt-0 flex flex-wrap gap-2 font-mono text-xs">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded transition-all cursor-pointer font-semibold ${
                  filter === cat
                    ? 'bg-blue-600 text-white shadow'
                    : 'bg-[#121214] text-zinc-400 hover:text-white border border-[#27272a]'
                }`}
              >
                {cat === 'BI' ? 'Business Intelligence' : cat === 'WebDev' ? 'Web Applications' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#121214] rounded-lg border border-[#27272a] overflow-hidden hover:border-blue-500/50 transition-all duration-200 tech-border flex flex-col justify-between group"
            >
              {/* Card Header Banner */}
              <div className="bg-[#0c0c0e] px-6 py-4 border-b border-[#27272a] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  <span className="font-mono text-xs text-zinc-300 font-bold uppercase">{project.categoryLabel}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded bg-blue-950/60 border border-blue-800 text-blue-300 font-mono text-[10px] font-semibold">
                  {project.highlightMetric}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6 space-y-5 flex-1">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {project.summary}
                </p>

                {/* Structured Problem -> Solution Summary */}
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="p-3 rounded bg-[#09090b] border border-red-900/30 text-zinc-300 space-y-1">
                    <span className="text-red-400 font-bold text-[10px] uppercase block flex items-center space-x-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                      <span>PROBLEM:</span>
                    </span>
                    <p className="text-[11px] text-zinc-300 leading-snug">{project.problem}</p>
                  </div>

                  <div className="p-3 rounded bg-[#09090b] border border-emerald-900/30 text-zinc-300 space-y-1">
                    <span className="text-emerald-400 font-bold text-[10px] uppercase block flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>SOLUTION:</span>
                    </span>
                    <p className="text-[11px] text-zinc-300 leading-snug">{project.solution}</p>
                  </div>
                </div>

                {/* Technology Badges */}
                <div className="pt-2">
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-2">Technology Stack:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technology.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#09090b] border border-[#27272a] text-[11px] font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="bg-[#0c0c0e] px-6 py-3.5 border-t border-[#27272a] flex items-center justify-between">
                <div className="font-mono text-xs text-emerald-400 font-semibold flex items-center space-x-1.5">
                  <span>Result:</span>
                  <span className="text-zinc-200">{project.result}</span>
                </div>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="px-3 py-1.5 rounded bg-blue-600/20 hover:bg-blue-600 border border-blue-500/40 text-blue-300 hover:text-white font-mono text-xs font-semibold uppercase transition-all flex items-center space-x-1 cursor-pointer"
                >
                  <span>Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Detailed Modal Breakdown */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[#121214] border border-blue-500/40 rounded-lg max-w-2xl w-full p-6 space-y-6 shadow-2xl relative tech-border font-sans">
              
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded bg-[#09090b] border border-[#27272a] text-zinc-400 hover:text-white hover:border-zinc-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-xs font-mono text-blue-400">
                  <Terminal className="w-4 h-4" />
                  <span>CASE STUDY // {selectedProject.categoryLabel}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="space-y-4 text-sm text-zinc-300">
                <div className="p-4 rounded bg-[#09090b] border border-[#27272a] space-y-1">
                  <span className="text-xs font-mono text-zinc-400 font-bold uppercase block">Project Overview</span>
                  <p>{selectedProject.summary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded bg-[#09090b] border border-red-900/30 space-y-1">
                    <span className="text-xs font-mono text-red-400 font-bold uppercase block">Business Problem</span>
                    <p className="text-xs text-zinc-300">{selectedProject.problem}</p>
                  </div>

                  <div className="p-4 rounded bg-[#09090b] border border-emerald-900/30 space-y-1">
                    <span className="text-xs font-mono text-emerald-400 font-bold uppercase block">Technical Solution</span>
                    <p className="text-xs text-zinc-300">{selectedProject.solution}</p>
                  </div>
                </div>

                <div className="p-4 rounded bg-blue-950/30 border border-blue-800/40 font-mono text-xs space-y-2">
                  <div className="flex justify-between items-center text-blue-300 font-bold">
                    <span>KEY MEASURABLE OUTCOME:</span>
                    <span className="text-emerald-400">{selectedProject.highlightMetric}</span>
                  </div>
                  <p className="text-zinc-300">{selectedProject.result}</p>
                </div>

                <div>
                  <span className="text-xs font-mono text-zinc-400 font-bold uppercase block mb-2">Technologies Used</span>
                  <div className="flex flex-wrap gap-2 font-mono text-xs">
                    {selectedProject.technology.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-[#09090b] border border-[#27272a] text-zinc-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#27272a] flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Close Case Study
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

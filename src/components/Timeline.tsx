import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GraduationCap, Award, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Timeline: React.FC = () => {
  return (
    <section className="py-20 bg-[#0c0c0e] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // ACADEMIC & PROFESSIONAL BACKGROUND
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              EDUCATION & DEVELOPMENT
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Strong mathematical foundation reinforced by continuous technological specialization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Education Highlight */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Degree Card */}
            <div className="bg-[#121214] rounded-lg border border-blue-500/40 p-6 tech-border space-y-4 shadow-xl">
              <div className="flex items-center space-x-3 pb-3 border-b border-[#27272a]">
                <div className="p-3 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-blue-400 font-bold uppercase block">
                    ACADEMIC DEGREE
                  </span>
                  <h3 className="text-lg font-extrabold text-white">
                    {PORTFOLIO_DATA.education.degree}
                  </h3>
                  <span className="text-xs font-mono font-bold text-blue-300">
                    {PORTFOLIO_DATA.education.major}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded bg-[#09090b] border border-[#27272a] space-y-2 text-xs font-sans text-zinc-300 leading-relaxed">
                <span className="text-blue-400 font-mono font-bold block flex items-center space-x-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>MATHEMATICAL FOUNDATION:</span>
                </span>
                <p>{PORTFOLIO_DATA.education.highlight}</p>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>Quantitative Modeling</span>
                <span className="text-emerald-400 font-semibold">Analytical Rigor</span>
              </div>
            </div>

            {/* Professional Development Badges */}
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 space-y-4">
              <div className="flex items-center space-x-2 pb-2 border-b border-[#27272a]">
                <Award className="w-5 h-5 text-amber-400" />
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                  PROFESSIONAL DEVELOPMENT SPECIALIZATIONS
                </h4>
              </div>

              <div className="space-y-2 font-mono text-xs">
                {PORTFOLIO_DATA.education.development.map((item, idx) => (
                  <div key={idx} className="p-2.5 rounded bg-[#09090b] border border-[#27272a] text-zinc-300 flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Professional Profile Timeline */}
          <div className="lg:col-span-7">
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 space-y-6">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  <h3 className="text-base font-bold text-white uppercase font-mono tracking-wider">
                    PROFESSIONAL PROFILE TIMELINE
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-zinc-500">CAREER SPECTRUM</span>
              </div>

              <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#27272a]">
                {PORTFOLIO_DATA.timeline.map((item, idx) => (
                  <div key={idx} className="relative pl-8 space-y-2">
                    <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-blue-600 border-2 border-[#121214]"></div>
                    
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-blue-400 font-bold uppercase">{item.period}</span>
                      <span className="px-2 py-0.5 rounded bg-[#09090b] border border-[#27272a] text-[10px] text-zinc-400">
                        {item.category}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white">
                      {item.role}
                    </h4>

                    <p className="text-xs text-zinc-300 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

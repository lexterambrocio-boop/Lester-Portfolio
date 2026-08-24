import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Compass, Search, PenTool, Code, Sparkles, ArrowRight } from 'lucide-react';

export const Process: React.FC = () => {
  const stepIcons = [
    <Compass className="w-5 h-5 text-blue-400" />,
    <Search className="w-5 h-5 text-indigo-400" />,
    <PenTool className="w-5 h-5 text-purple-400" />,
    <Code className="w-5 h-5 text-emerald-400" />,
    <Sparkles className="w-5 h-5 text-amber-400" />
  ];

  return (
    <section id="process" className="py-20 bg-[#0c0c0e] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // METHODOLOGY & WORKFLOW
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              HOW I WORK
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            A structured 5-step engineering approach ensuring every solution is business-aligned and built to last.
          </p>
        </div>

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {PORTFOLIO_DATA.workProcess.map((proc, idx) => (
            <div
              key={proc.step}
              className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-blue-500/50 transition-all duration-200 tech-border flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-extrabold text-blue-500 group-hover:text-blue-400 transition-colors">
                    {proc.step}
                  </span>
                  <div className="p-2 rounded bg-[#09090b] border border-[#27272a]">
                    {stepIcons[idx]}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-2 font-mono">
                  {proc.title}
                </h3>

                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  {proc.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#27272a] font-mono text-[10px] text-zinc-500 flex items-center justify-between">
                <span>Phase {proc.step}</span>
                {idx < 4 && <ArrowRight className="w-3.5 h-3.5 text-zinc-600 hidden lg:block" />}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

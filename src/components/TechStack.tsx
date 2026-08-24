import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Layers, Terminal, CheckCircle2 } from 'lucide-react';

export const TechStack: React.FC = () => {
  return (
    <section className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // ARCHITECTURE & TOOLS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              TECHNOLOGY STACK
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Complete ecosystem of analytics software, web languages, automation APIs, and productivity tools.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.techStack.map((cat, idx) => (
            <div
              key={idx}
              className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-blue-500/50 transition-all duration-200 tech-border flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-2.5 mb-2 pb-3 border-b border-[#27272a]">
                  <Terminal className="w-4 h-4 text-blue-400 shrink-0" />
                  <h3 className="text-base font-bold text-white uppercase tracking-wider font-mono">
                    {cat.title}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 font-sans mb-4">
                  {cat.description}
                </p>

                <div className="space-y-2">
                  {cat.items.map((item, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded bg-[#09090b] border border-[#27272a] flex items-center justify-between text-xs font-mono"
                    >
                      <span className="text-zinc-200 font-semibold">{item.name}</span>
                      <span className="px-2 py-0.5 rounded bg-blue-950/60 border border-blue-800/60 text-[10px] text-blue-300 font-bold">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-[#27272a]/80 text-[10px] font-mono text-zinc-500 flex justify-between">
                <span>Domain Category: {idx + 1}</span>
                <span className="text-emerald-400">Verified Proficiency</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

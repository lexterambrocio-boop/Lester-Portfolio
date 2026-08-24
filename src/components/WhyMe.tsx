import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Cpu, TrendingUp, Zap, CheckCircle2, Layers, RefreshCw } from 'lucide-react';

export const WhyMe: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-5 h-5 text-blue-400" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-cyan-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-400" />;
      case 'RefreshCw': return <RefreshCw className="w-5 h-5 text-pink-400" />;
      default: return <Cpu className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // VALUE PROPOSITION
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              WHY WORK WITH ME
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Delivering practical, high-value systems that reduce operational friction and accelerate decision-making.
          </p>
        </div>

        {/* 6 Value Prop Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.whyWorkWithMe.map((val, idx) => (
            <div
              key={idx}
              className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-blue-500/50 transition-all duration-200 tech-border flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded bg-[#09090b] border border-[#27272a] group-hover:border-blue-500/40">
                    {getIcon(val.icon)}
                  </div>
                  <h3 className="text-base font-bold text-white tracking-wider font-mono">
                    {val.title}
                  </h3>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {val.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#27272a]/80 text-[10px] font-mono text-zinc-500 flex justify-between">
                <span>Value Pillar 0{idx + 1}</span>
                <span className="text-blue-400 font-semibold">Business Aligned</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

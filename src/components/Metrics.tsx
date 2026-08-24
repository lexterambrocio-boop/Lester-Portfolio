import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { BarChart2, Layers, Zap, LayoutDashboard } from 'lucide-react';

export const Metrics: React.FC = () => {
  const metricIcons = [
    <BarChart2 className="w-6 h-6 text-blue-400" />,
    <Layers className="w-6 h-6 text-emerald-400" />,
    <Zap className="w-6 h-6 text-amber-400" />,
    <LayoutDashboard className="w-6 h-6 text-indigo-400" />
  ];

  return (
    <section className="py-16 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_DATA.metrics.map((m, idx) => (
            <div
              key={idx}
              className="bg-[#121214] rounded-lg border border-[#27272a] p-6 tech-border hover:border-blue-500/50 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-extrabold text-blue-400 tracking-wider">
                  {m.label}
                </span>
                <div className="p-2 rounded bg-[#09090b] border border-[#27272a]">
                  {metricIcons[idx]}
                </div>
              </div>

              <div className="space-y-1">
                <span className="font-mono text-3xl font-black text-white tracking-tight">
                  {m.value}
                </span>
                <span className="text-xs font-sans text-zinc-400 block">
                  {m.desc}
                </span>
              </div>

              <div className="mt-4 pt-3 border-t border-[#27272a] font-mono text-[10px] text-zinc-500 flex justify-between">
                <span>SYSTEM_TAG:</span>
                <span className="text-emerald-400 font-bold">{m.code}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Terminal, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#060608] border-t border-[#27272a] font-mono text-xs text-zinc-400">
      
      {/* Ticker Banner */}
      <div className="border-b border-[#27272a]/60 py-3 bg-[#09090b] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4 text-[11px]">
          <div className="flex items-center space-x-6 text-zinc-400">
            <span className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="font-bold text-white">DATA ANALYTICS</span>
            </span>
            <span className="text-zinc-600">•</span>
            <span className="font-bold text-white">AUTOMATION</span>
            <span className="text-zinc-600">•</span>
            <span className="font-bold text-white">WEB DEVELOPMENT</span>
            <span className="text-zinc-600">•</span>
            <span className="font-bold text-white">BUSINESS SYSTEMS</span>
          </div>

          <div className="text-blue-400 font-extrabold tracking-widest text-[10px]">
            {PORTFOLIO_DATA.personalInfo.tagline}
          </div>
        </div>
      </div>

      {/* Main Footer Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-white tracking-wider">
              LESTER MAGLIA <span className="text-zinc-500 font-normal">/ PORTFOLIO</span>
            </span>
            <span className="text-[10px] text-zinc-500 block">
              © {new Date().getFullYear()} Lester Maglia. All Rights Reserved.
            </span>
          </div>
        </div>

        <div className="text-center md:text-right text-[11px] text-zinc-500 space-y-1">
          <div>Lester Maglia | Data Analyst & Business Systems Specialist</div>
          <div className="text-zinc-400 font-semibold">
            "I don't just analyze data — I build the systems that make data useful."
          </div>
        </div>

        <button
          onClick={scrollToTop}
          className="p-2.5 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 text-zinc-300 hover:text-white transition-colors cursor-pointer flex items-center space-x-1 text-[11px]"
          title="Back to top"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>

    </footer>
  );
};

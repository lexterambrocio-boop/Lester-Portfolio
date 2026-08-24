import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowUpRight, MessageSquare, Terminal, Sparkles } from 'lucide-react';

interface CTAProps {
  onOpenInquiry: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenInquiry }) => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0c0c0e] via-[#09090b] to-[#0c0c0e] border-b border-[#27272a] relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 font-mono text-xs">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span>// READY TO AUTOMATE & OPTIMIZE YOUR WORKFLOWS?</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1]">
          {PORTFOLIO_DATA.personalInfo.ctaHeadline} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500">
            {PORTFOLIO_DATA.personalInfo.ctaSubheadline}
          </span>
        </h2>

        <p className="text-base sm:text-lg text-zinc-300 max-w-3xl mx-auto font-sans leading-relaxed">
          {PORTFOLIO_DATA.personalInfo.ctaText}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={onOpenInquiry}
            className="px-8 py-4 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm tracking-wider uppercase transition-all shadow-xl shadow-blue-600/30 flex items-center space-x-2 cursor-pointer active:scale-95"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>

          <a
            href="#contact"
            className="px-8 py-4 rounded border border-[#27272a] bg-[#121214] hover:bg-zinc-800 text-zinc-200 font-semibold text-sm tracking-wider uppercase transition-all flex items-center space-x-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-blue-400" />
            <span>Contact Me</span>
          </a>
        </div>

        <div className="pt-6 font-mono text-xs text-zinc-500 uppercase tracking-widest">
          {PORTFOLIO_DATA.personalInfo.tagline}
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Palette, Layout, Sparkles, Check, Eye } from 'lucide-react';

export const DesignSection: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useState<'dark' | 'light' | 'emerald'>('dark');

  return (
    <section className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-purple-400 uppercase tracking-widest block mb-1">
              // VISUAL COMMUNICATION & UI DESIGN
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              DESIGN & DIGITAL CREATIVE
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Transforming dense spreadsheets into visually clear, executive-ready presentations and interfaces.
          </p>
        </div>

        {/* Key Message Quote Card */}
        <div className="mb-12 bg-gradient-to-r from-purple-950/40 via-[#121214] to-[#0c0c0e] p-8 rounded-lg border border-purple-500/30 text-center relative overflow-hidden tech-border shadow-xl">
          <span className="font-mono text-[11px] font-bold text-purple-400 uppercase tracking-widest block mb-2">
            DESIGN PHILOSOPHY
          </span>
          <blockquote className="text-2xl sm:text-4xl font-extrabold text-white leading-tight max-w-4xl mx-auto tracking-tight">
            "{PORTFOLIO_DATA.personalInfo.designQuote}"
          </blockquote>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Design Capabilities */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2">
              <Palette className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                DESIGN SKILLS & DELIVERABLES
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PORTFOLIO_DATA.designCreative.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded bg-[#121214] border border-[#27272a] hover:border-purple-500/40 text-xs font-mono text-zinc-300 flex items-center space-x-2"
                >
                  <Check className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="truncate">{skill}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded bg-[#0c0c0e] border border-[#27272a] text-xs font-mono text-zinc-400 space-y-2">
              <span className="text-purple-400 font-bold block">// Human-Centric UI/UX:</span>
              <p className="leading-relaxed">
                Color contrast, typography hierarchy, negative space, and clear metrics groupings ensure non-technical executives can read and act on reports instantly.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Dashboard UI Prototype Previewer */}
          <div className="lg:col-span-7">
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 shadow-2xl tech-border space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
                <div className="flex items-center space-x-2">
                  <Layout className="w-5 h-5 text-purple-400" />
                  <span className="font-mono text-xs font-bold text-white uppercase">
                    DASHBOARD UI LAYOUT PREVIEW
                  </span>
                </div>

                <div className="flex items-center space-x-2 font-mono text-xs">
                  <span className="text-zinc-500 text-[10px] uppercase mr-1">Theme:</span>
                  <button
                    onClick={() => setSelectedTheme('dark')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${
                      selectedTheme === 'dark' ? 'bg-purple-600 text-white font-bold' : 'bg-[#09090b] text-zinc-400 border border-[#27272a]'
                    }`}
                  >
                    Dark Tech
                  </button>
                  <button
                    onClick={() => setSelectedTheme('emerald')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${
                      selectedTheme === 'emerald' ? 'bg-emerald-600 text-white font-bold' : 'bg-[#09090b] text-zinc-400 border border-[#27272a]'
                    }`}
                  >
                    Emerald Ops
                  </button>
                  <button
                    onClick={() => setSelectedTheme('light')}
                    className={`px-2.5 py-1 rounded cursor-pointer ${
                      selectedTheme === 'light' ? 'bg-blue-600 text-white font-bold' : 'bg-[#09090b] text-zinc-400 border border-[#27272a]'
                    }`}
                  >
                    Executive
                  </button>
                </div>
              </div>

              {/* Dynamic Theme Preview Card */}
              <div className={`p-5 rounded-lg border transition-all duration-300 font-mono ${
                selectedTheme === 'dark'
                  ? 'bg-[#09090b] border-[#27272a] text-zinc-200'
                  : selectedTheme === 'emerald'
                  ? 'bg-[#062016] border-emerald-700/60 text-emerald-100'
                  : 'bg-zinc-100 border-zinc-300 text-zinc-900'
              }`}>
                
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-current/20">
                  <div className="flex items-center space-x-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                    <span className="font-bold text-xs uppercase tracking-wider">EXECUTIVE SALES SCORECARD</span>
                  </div>
                  <span className="text-[10px] opacity-75">FY2026-Q3</span>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className={`p-3 rounded border ${selectedTheme === 'light' ? 'bg-white border-zinc-200' : 'bg-black/30 border-white/10'}`}>
                    <span className="text-[10px] opacity-70 block">Total Revenue</span>
                    <span className="text-base font-extrabold">$248,920</span>
                  </div>
                  <div className={`p-3 rounded border ${selectedTheme === 'light' ? 'bg-white border-zinc-200' : 'bg-black/30 border-white/10'}`}>
                    <span className="text-[10px] opacity-70 block">Active Orders</span>
                    <span className="text-base font-extrabold">1,420</span>
                  </div>
                  <div className={`p-3 rounded border ${selectedTheme === 'light' ? 'bg-white border-zinc-200' : 'bg-black/30 border-white/10'}`}>
                    <span className="text-[10px] opacity-70 block">Profit Margin</span>
                    <span className="text-base font-extrabold text-emerald-500">34.8%</span>
                  </div>
                </div>

                <div className={`p-3 rounded border text-xs leading-relaxed ${selectedTheme === 'light' ? 'bg-white border-zinc-200' : 'bg-black/30 border-white/10'}`}>
                  <div className="flex justify-between font-bold text-[11px] mb-1">
                    <span>Target Fulfillment SLA</span>
                    <span className="text-emerald-500">98.4%</span>
                  </div>
                  <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[98.4%]"></div>
                  </div>
                </div>

              </div>

              <div className="flex justify-between items-center text-xs font-mono text-zinc-400 pt-2">
                <span className="flex items-center space-x-1.5">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span>High-contrast, accessible typography & layouts</span>
                </span>
                <span className="text-purple-400">Canva & Figma Ready</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

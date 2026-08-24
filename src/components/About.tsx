import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { UserCheck, ShieldCheck, Cpu, BarChart2, Layers, Code, Calculator, Database } from 'lucide-react';

export const About: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    "Data Analytics": <BarChart2 className="w-5 h-5 text-blue-400" />,
    "Business Intelligence": <Database className="w-5 h-5 text-indigo-400" />,
    "Automation": <Cpu className="w-5 h-5 text-emerald-400" />,
    "Web Development": <Code className="w-5 h-5 text-cyan-400" />,
    "Finance & Accounting": <Calculator className="w-5 h-5 text-amber-400" />,
    "Business Systems": <Layers className="w-5 h-5 text-purple-400" />
  };

  return (
    <section id="analytics" className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // PROFILE & PHILOSOPHY
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              ABOUT ME
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Bridging the gap between raw data, financial systems, and operational workflow technology.
          </p>
        </div>

        {/* Narrative & Quote Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-16">
          
          {/* Main Narrative */}
          <div className="lg:col-span-7 bg-[#0c0c0e] p-8 rounded-lg border border-[#27272a] space-y-5 text-zinc-300 text-base leading-relaxed">
            <p>
              <strong className="text-white font-semibold">Lester Maglia</strong> is a Data Analyst and technology-focused business professional with extensive experience combining data analytics, finance and accounting, automation, web development, and business systems.
            </p>
            <p>
              His strength is not limited to analyzing data. He understands how businesses operate in real-world environments and uses technology to improve the way information is collected, processed, analyzed, reported, and acted upon.
            </p>
            <p>
              He specializes in creating practical, resilient solutions using spreadsheets, executive dashboards, workflow automation, modern web technologies, and custom business applications.
            </p>
            
            <div className="pt-4 flex items-center space-x-3 text-xs font-mono text-blue-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full-Spectrum Solutions: Conception → Data Engineering → UI Design → System Deployment</span>
            </div>
          </div>

          {/* Core Philosophy Highlight Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950/40 via-[#121214] to-[#0c0c0e] p-8 rounded-lg border border-blue-500/30 flex flex-col justify-between shadow-xl relative overflow-hidden tech-border">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="space-y-4 relative z-10">
              <span className="font-mono text-[11px] uppercase tracking-widest text-blue-400 font-bold block">
                CORE PHILOSOPHY
              </span>
              <blockquote className="text-2xl sm:text-3xl font-extrabold text-white leading-snug tracking-tight">
                "{PORTFOLIO_DATA.personalInfo.aboutHighlight}"
              </blockquote>
            </div>

            <div className="pt-8 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-400 relative z-10">
              <span className="flex items-center space-x-2">
                <UserCheck className="w-4 h-4 text-blue-400" />
                <span className="text-zinc-200 font-semibold">Lester Maglia</span>
              </span>
              <span className="text-zinc-500">PHILIPPINES</span>
            </div>
          </div>

        </div>

        {/* Profile Statistics Cards Grid */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-bold text-white tracking-wide flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span>SPECIALIZATION METRICS & PROFILE CAPABILITIES</span>
            </h3>
            <span className="font-mono text-xs text-zinc-500 hidden sm:inline">6 CORE CAPABILITY DOMAINS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO_DATA.aboutStats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#121214] p-6 rounded-lg border border-[#27272a] hover:border-blue-500/50 transition-all duration-200 hover:translate-y-[-2px] group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded bg-[#0c0c0e] border border-[#27272a] group-hover:border-blue-500/30">
                    {iconMap[stat.title] || <BarChart2 className="w-5 h-5 text-blue-400" />}
                  </div>
                  <span className="font-mono text-2xl font-extrabold text-white group-hover:text-blue-400 transition-colors">
                    {stat.value}
                  </span>
                </div>
                
                <h4 className="text-base font-bold text-zinc-100 group-hover:text-blue-300 transition-colors">
                  {stat.title}
                </h4>
                <p className="text-xs text-zinc-400 mt-1 mb-3">
                  {stat.desc}
                </p>

                <div className="pt-3 border-t border-[#27272a]/60 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                  <span>Status: Operational</span>
                  <span className="text-emerald-400 font-semibold">{stat.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

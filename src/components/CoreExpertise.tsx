import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { BarChart3, Database, LayoutDashboard, Globe, Code2, Zap, Check, FileSpreadsheet, Sparkles } from 'lucide-react';

export const CoreExpertise: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Domains' },
    { id: 'analytics', label: 'Data Analytics' },
    { id: 'workspace', label: 'Google Workspace' },
    { id: 'bi', label: 'Business Intelligence' },
    { id: 'web', label: 'Websites & Apps' },
    { id: 'automation', label: 'Automation' },
  ];

  return (
    <section id="expertise" className="py-20 bg-[#0c0c0e] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // TECHNICAL CAPABILITIES MATRIX
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              CORE EXPERTISE
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded font-mono text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-[#121214] text-zinc-400 hover:text-white border border-[#27272a]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Expertise Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* 1. DATA ANALYTICS */}
          {(activeCategory === 'all' || activeCategory === 'analytics') && (
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-blue-500/50 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                      DATA ANALYTICS
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-400">Quantitative Insight Engine</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {PORTFOLIO_DATA.expertise.dataAnalytics.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-300 flex items-center space-x-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#27272a]/80 text-[11px] font-mono text-zinc-500 flex justify-between">
                <span>Domain: Analytics</span>
                <span className="text-blue-400">Decision Support</span>
              </div>
            </div>
          )}

          {/* 2. GOOGLE WORKSPACE & ADVANCED SHEETS */}
          {(activeCategory === 'all' || activeCategory === 'workspace') && (
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-emerald-500/50 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-2">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                        GOOGLE WORKSPACE ECOSYSTEM
                      </h3>
                      <span className="text-[10px] font-mono text-emerald-400">Cloud Spreadsheet & Automation Specialist</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-800 text-[10px] font-mono text-emerald-300 hidden sm:inline">
                    PRO FORMULA ENGINE
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Ecosystem Tools */}
                  <div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2">
                      Ecosystem Suite
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PORTFOLIO_DATA.expertise.googleWorkspace.ecosystem.map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-200"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Advanced Sheets Capabilities Highlight */}
                  <div className="p-4 rounded bg-[#09090b] border border-emerald-500/20">
                    <div className="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400 mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>ADVANCED GOOGLE SHEETS MASTERY</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PORTFOLIO_DATA.expertise.googleWorkspace.advancedSheets.map((cap, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-emerald-950/30 border border-emerald-800/40 text-[11px] font-mono text-emerald-200"
                        >
                          ✓ {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#27272a]/80 text-[11px] font-mono text-zinc-500 flex justify-between">
                <span>Ecosystem Integration</span>
                <span className="text-emerald-400">Apps Script + QUERY Architecture</span>
              </div>
            </div>
          )}

          {/* 3. BUSINESS INTELLIGENCE */}
          {(activeCategory === 'all' || activeCategory === 'bi') && (
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-indigo-500/50 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
                    <LayoutDashboard className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                      BUSINESS INTELLIGENCE
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-400">Interactive Visual Dashboards</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {PORTFOLIO_DATA.expertise.businessIntelligence.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-300 flex items-center space-x-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#27272a]/80 text-[11px] font-mono text-zinc-500 flex justify-between">
                <span>Platforms: Looker Studio & Power BI</span>
                <span className="text-indigo-400">Live Reports</span>
              </div>
            </div>
          )}

          {/* 4. WEBSITE DEVELOPMENT */}
          {(activeCategory === 'all' || activeCategory === 'web') && (
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-cyan-500/50 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                      WEBSITE DEVELOPMENT
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-400">Responsive Web Platforms</span>
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap gap-1.5">
                  {PORTFOLIO_DATA.expertise.websiteDevelopment.platforms.map((p, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-800/40 text-[11px] font-mono text-cyan-300 font-bold">
                      {p}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.expertise.websiteDevelopment.capabilities.map((cap, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-300"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#27272a]/80 text-[11px] font-mono text-zinc-500 flex justify-between">
                <span>Type: Web Presence</span>
                <span className="text-cyan-400">SEO & Lead Capture</span>
              </div>
            </div>
          )}

          {/* 5. WEB APPLICATION DEVELOPMENT */}
          {(activeCategory === 'all' || activeCategory === 'web') && (
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-blue-500/50 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                      WEB APPLICATIONS
                    </h3>
                    <span className="text-[10px] font-mono text-zinc-400">Custom Internal Software</span>
                  </div>
                </div>

                <div className="mb-3 text-[11px] font-mono text-zinc-400">
                  Built with React, Firebase, SQL & Workspace APIs:
                </div>

                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.expertise.webAppDevelopment.types.map((type, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-300"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#27272a]/80 text-[11px] font-mono text-zinc-500 flex justify-between">
                <span>Architecture: Full-Stack</span>
                <span className="text-blue-400">Operational Portals</span>
              </div>
            </div>
          )}

          {/* 6. AUTOMATION */}
          {(activeCategory === 'all' || activeCategory === 'automation') && (
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-amber-500/50 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-3">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                        BUSINESS PROCESS AUTOMATION
                      </h3>
                      <span className="text-[10px] font-mono text-amber-400 font-bold">Primary Specialization Domain</span>
                    </div>
                  </div>

                  <div className="hidden sm:block text-right">
                    <span className="text-xs font-mono text-amber-300 font-extrabold uppercase bg-amber-950/60 border border-amber-800 px-3 py-1 rounded">
                      "{PORTFOLIO_DATA.personalInfo.automationHeadline}"
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mt-4">
                  {PORTFOLIO_DATA.expertise.automation.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-300 flex items-center space-x-2"
                    >
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#27272a]/80 text-[11px] font-mono text-zinc-500 flex justify-between">
                <span>Apps Script • Webhooks • Workflows</span>
                <span className="text-amber-400 font-semibold">Max Efficiency Output</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

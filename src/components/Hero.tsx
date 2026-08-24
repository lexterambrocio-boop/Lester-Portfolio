import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Facebook, Mail, Terminal, Database, Activity, Cpu, Layers, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenInquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenInquiry }) => {
  const [activeTab, setActiveTab] = useState<'telemetry' | 'query' | 'script'>('telemetry');
  const [queryCount, setQueryCount] = useState(14820);
  const [cpuUsage, setCpuUsage] = useState(18);

  useEffect(() => {
    const interval = setInterval(() => {
      setQueryCount(prev => prev + Math.floor(Math.random() * 5) + 1);
      setCpuUsage(12 + Math.floor(Math.random() * 15));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 lg:pb-24 overflow-hidden border-b border-[#27272a] bg-gradient-to-b from-[#09090b] via-[#0c0c0e] to-[#09090b]">
      {/* Grid Pattern Background overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none"></div>
      
      {/* Decorative Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[300px] h-[200px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded border border-blue-500/30 bg-blue-500/10 text-blue-400 font-mono text-xs w-fit">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>// DATA ANALYST & BUSINESS SYSTEMS SPECIALIST</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
              LESTER <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-blue-500">
                MAGLIA
              </span>
            </h1>

            {/* Subheadline */}
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-300 font-sans tracking-wide">
              Data Analyst | Automation & Business Systems Specialist
            </h2>

            {/* Supporting Statement */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl font-sans">
              {PORTFOLIO_DATA.personalInfo.coreValueQuote}
            </p>

            {/* Primary Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm tracking-wider uppercase transition-all shadow-lg shadow-blue-600/25 flex items-center space-x-2 cursor-pointer group active:scale-95"
              >
                <span>View My Work</span>
                <ArrowDownRight className="w-4 h-4 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </a>

              <button
                onClick={onOpenInquiry}
                className="px-6 py-3.5 rounded border border-[#27272a] bg-[#121214] hover:bg-zinc-800 hover:border-zinc-500 text-zinc-200 font-semibold text-sm tracking-wider uppercase transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
              >
                <span>Let's Work Together</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Social Links & Credibility Statement */}
            <div className="pt-6 border-t border-[#27272a]/80 space-y-4">
              <div className="flex items-center space-x-4 text-zinc-400">
                <span className="text-xs font-mono uppercase text-zinc-500">Connect:</span>
                <a
                  href={PORTFOLIO_DATA.personalInfo.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_DATA.personalInfo.contact.email}`}
                  className="p-2 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors"
                  title="Email Direct"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_DATA.personalInfo.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PORTFOLIO_DATA.personalInfo.contact.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>

              {/* Credibility Statement */}
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 bg-[#0c0c0e] px-3.5 py-2 rounded border border-[#27272a]">
                <span className="text-blue-400 font-bold">CORE DOMAINS:</span>
                <span>{PORTFOLIO_DATA.personalInfo.credibilityStatement}</span>
              </div>
            </div>

          </div>

          {/* Right Hero Visual Column - Technical Telemetry Dashboard */}
          <div className="lg:col-span-5">
            <div className="bg-[#121214] rounded-lg border border-[#27272a] shadow-2xl overflow-hidden tech-border">
              
              {/* Window Header */}
              <div className="bg-[#0c0c0e] px-4 py-3 border-b border-[#27272a] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="ml-2 font-mono text-xs text-zinc-400 font-semibold">maglia_engine_v2.4.sh</span>
                </div>
                <div className="flex items-center space-x-1.5 font-mono text-[10px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>LIVE_MONITOR</span>
                </div>
              </div>

              {/* Interactive Visual Tabs */}
              <div className="flex border-b border-[#27272a] bg-[#09090b] text-xs font-mono">
                <button
                  onClick={() => setActiveTab('telemetry')}
                  className={`flex-1 py-2.5 px-3 border-r border-[#27272a] flex items-center justify-center space-x-1.5 transition-colors ${
                    activeTab === 'telemetry' ? 'bg-[#121214] text-blue-400 font-bold border-b-2 border-b-blue-500' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Telemetry</span>
                </button>
                <button
                  onClick={() => setActiveTab('query')}
                  className={`flex-1 py-2.5 px-3 border-r border-[#27272a] flex items-center justify-center space-x-1.5 transition-colors ${
                    activeTab === 'query' ? 'bg-[#121214] text-blue-400 font-bold border-b-2 border-b-blue-500' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>SQL & Formulas</span>
                </button>
                <button
                  onClick={() => setActiveTab('script')}
                  className={`flex-1 py-2.5 px-3 flex items-center justify-center space-x-1.5 transition-colors ${
                    activeTab === 'script' ? 'bg-[#121214] text-blue-400 font-bold border-b-2 border-b-blue-500' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Apps Script</span>
                </button>
              </div>

              {/* Window Content */}
              <div className="p-5 font-mono text-xs space-y-4 min-h-[300px]">
                {activeTab === 'telemetry' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#09090b] p-3 rounded border border-[#27272a]">
                        <span className="text-zinc-500 text-[10px] uppercase block">Processed Queries</span>
                        <span className="text-lg font-bold text-blue-400 font-mono">{queryCount.toLocaleString()}</span>
                        <span className="text-[10px] text-emerald-400 block mt-0.5">↑ 99.98% accuracy</span>
                      </div>
                      <div className="bg-[#09090b] p-3 rounded border border-[#27272a]">
                        <span className="text-zinc-500 text-[10px] uppercase block">Automation Load</span>
                        <span className="text-lg font-bold text-emerald-400 font-mono">{cpuUsage}% CPU</span>
                        <span className="text-[10px] text-zinc-400 block mt-0.5">Optimal Execution</span>
                      </div>
                    </div>

                    <div className="bg-[#09090b] p-3 rounded border border-[#27272a] space-y-2">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-zinc-400">Google Workspace Sync:</span>
                        <span className="text-emerald-400 font-semibold">CONNECTED</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[94%]"></div>
                      </div>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-zinc-400">Looker Studio Data Pipeline:</span>
                        <span className="text-blue-400 font-semibold">ACTIVE</span>
                      </div>
                      <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-[88%]"></div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded bg-blue-950/40 border border-blue-800/50 text-[11px] text-blue-200 flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Core Principle:</strong> "Turning raw business data & manual processes into intelligent digital solutions."
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'query' && (
                  <div className="bg-[#09090b] p-3.5 rounded border border-[#27272a] text-zinc-300 leading-relaxed overflow-x-auto">
                    <p className="text-zinc-500 text-[10px] mb-2">// Sample Advanced Google Sheets QUERY formula</p>
                    <code className="text-emerald-400">
                      =QUERY(SalesData!A1:Z1000, <br />
                      &nbsp;&nbsp;<span className="text-blue-300">"SELECT A, B, SUM(E) WHERE F = 'Completed' "</span> & <br />
                      &nbsp;&nbsp;<span className="text-blue-300">"GROUP BY A, B ORDER BY SUM(E) DESC LABEL SUM(E) 'Total Revenue'"</span>, 1)
                    </code>
                    <div className="mt-3 pt-2 border-t border-zinc-800 text-[11px] text-zinc-400 flex justify-between">
                      <span>Status: Optimized</span>
                      <span className="text-emerald-400">Execution: 0.04s</span>
                    </div>
                  </div>
                )}

                {activeTab === 'script' && (
                  <div className="bg-[#09090b] p-3.5 rounded border border-[#27272a] text-zinc-300 leading-relaxed overflow-x-auto font-mono">
                    <p className="text-zinc-500 text-[10px] mb-2">// Google Apps Script Auto-Trigger</p>
                    <code className="text-blue-300">
                      <span className="text-purple-400">function</span> <span className="text-yellow-300">autoReorderCheck</span>() &#123;<br />
                      &nbsp;&nbsp;<span className="text-purple-400">const</span> sheet = SpreadsheetApp.getActive();<br />
                      &nbsp;&nbsp;<span className="text-purple-400">const</span> lowStock = sheet.getRange(<span className="text-emerald-300">'A2:D'</span>).getValues()<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;.filter(r =&gt; r[2] &lt; r[3]);<br />
                      &nbsp;&nbsp;<span className="text-purple-400">if</span> (lowStock.length &gt; 0) &#123;<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;SendEmailNotification(lowStock);<br />
                      &nbsp;&nbsp;&#125;<br />
                      &#125;
                    </code>
                  </div>
                )}
              </div>

              {/* Footer Quote Ribbon */}
              <div className="bg-[#0c0c0e] px-4 py-2.5 border-t border-[#27272a] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="flex items-center space-x-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400" />
                  <span>Architecture: Modern Full-Stack + Workspace</span>
                </span>
                <span className="text-zinc-500">v2026.1</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

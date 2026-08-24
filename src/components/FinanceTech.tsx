import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Calculator, DollarSign, TrendingUp, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const FinanceTech: React.FC = () => {
  // Interactive Commission & Payout Simulator State
  const [salesVolume, setSalesVolume] = useState<number>(125000);
  const [salesTier, setSalesTier] = useState<string>('Tier 2 (Pro)');
  const [includeBonus, setIncludeBonus] = useState<boolean>(true);

  // Financial calculation engine logic
  const calculateCommission = () => {
    let baseRate = 0.05;
    if (salesVolume >= 200000) baseRate = 0.10;
    else if (salesVolume >= 100000) baseRate = 0.075;
    else if (salesVolume >= 50000) baseRate = 0.06;

    const baseCommission = salesVolume * baseRate;
    const bonus = includeBonus && salesVolume > 100000 ? salesVolume * 0.02 : 0;
    const totalPayout = baseCommission + bonus;
    const effectiveRate = ((totalPayout / salesVolume) * 100).toFixed(2);

    return { baseRate: (baseRate * 100).toFixed(1), baseCommission, bonus, totalPayout, effectiveRate };
  };

  const calcResult = calculateCommission();

  return (
    <section id="finance" className="py-20 bg-[#09090b] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-amber-400 uppercase tracking-widest block mb-1">
              // FINANCIAL & ACCOUNTING SYSTEMS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              FINANCE + TECHNOLOGY
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Combining accounting rigor with spreadsheet automation and database logic.
          </p>
        </div>

        {/* Crossover Advantage Statement */}
        <div className="mb-12 bg-gradient-to-r from-amber-950/40 via-[#121214] to-[#0c0c0e] p-8 rounded-lg border border-amber-500/30 relative overflow-hidden tech-border shadow-xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <span className="font-mono text-[11px] font-bold text-amber-400 uppercase tracking-widest">
                UNIQUE ADVANTAGE
              </span>
              <p className="text-xl sm:text-2xl font-bold text-white leading-snug">
                "{PORTFOLIO_DATA.personalInfo.financeQuote}"
              </p>
            </div>
            
            <div className="shrink-0 p-4 rounded-lg bg-[#09090b] border border-amber-500/30 text-center font-mono">
              <span className="text-amber-400 font-extrabold text-2xl block">100% P&L</span>
              <span className="text-[10px] text-zinc-400 uppercase">Accounting Compliance</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Skills Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                FINANCIAL & ACCOUNTING CAPABILITIES
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
              {PORTFOLIO_DATA.financeTech.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded bg-[#121214] border border-[#27272a] hover:border-amber-500/40 transition-colors flex items-center space-x-2.5 text-xs font-mono text-zinc-200"
                >
                  <DollarSign className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="truncate">{skill}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded bg-[#0c0c0e] border border-[#27272a] text-xs font-mono text-zinc-400 space-y-2">
              <span className="text-amber-400 font-bold block uppercase">// Real-World Impact:</span>
              <p className="leading-relaxed">
                Whether creating AR/AP aging schedules, cash flow models, or automated commission engines, systems are built to tie directly into trial balances and management general ledgers.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Financial Calculator Simulator */}
          <div className="lg:col-span-5">
            <div className="bg-[#121214] rounded-lg border border-amber-500/30 p-6 shadow-2xl tech-border space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
                <div className="flex items-center space-x-2">
                  <Calculator className="w-5 h-5 text-amber-400" />
                  <span className="font-mono text-xs font-bold text-white uppercase">COMMISSION ENGINE SIMULATOR</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  LIVE CALC
                </span>
              </div>

              <p className="text-xs text-zinc-400 font-mono">
                Test Lester's automated financial commission computation logic below:
              </p>

              {/* Slider for Sales Volume */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-400">Monthly Sales Volume:</span>
                  <span className="text-amber-400 font-bold">${salesVolume.toLocaleString()} USD</span>
                </div>
                <input
                  type="range"
                  min="20000"
                  max="300000"
                  step="5000"
                  value={salesVolume}
                  onChange={(e) => setSalesVolume(Number(e.target.value))}
                  className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                  <span>$20k</span>
                  <span>$150k</span>
                  <span>$300k+</span>
                </div>
              </div>

              {/* Tier & Bonus Controls */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-400 block uppercase">Bonus Multiplier</label>
                  <button
                    onClick={() => setIncludeBonus(!includeBonus)}
                    className={`w-full py-2 px-3 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
                      includeBonus ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50' : 'bg-[#09090b] text-zinc-500 border border-[#27272a]'
                    }`}
                  >
                    {includeBonus ? 'Bonus Active (+2%)' : 'No Bonus'}
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-zinc-400 block uppercase">Bracket Rate</label>
                  <div className="p-2 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-amber-400 font-bold text-center">
                    {calcResult.baseRate}% Base
                  </div>
                </div>
              </div>

              {/* Live Output Card */}
              <div className="bg-[#09090b] p-4 rounded border border-[#27272a] space-y-2 font-mono">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Base Commission ({calcResult.baseRate}%):</span>
                  <span>${calcResult.baseCommission.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>Target Performance Bonus:</span>
                  <span>${calcResult.bonus.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="pt-2 border-t border-zinc-800 flex justify-between items-center">
                  <span className="text-xs font-bold text-white">Total Rep Payout:</span>
                  <span className="text-xl font-extrabold text-amber-400">
                    ${calcResult.totalPayout.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-[10px] text-right text-emerald-400">
                  Effective Pay Rate: {calcResult.effectiveRate}%
                </div>
              </div>

              <div className="text-[10px] font-mono text-zinc-500 flex items-center justify-between">
                <span>Zero calculation errors</span>
                <span className="text-amber-400">Exportable to PDF Paystub</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

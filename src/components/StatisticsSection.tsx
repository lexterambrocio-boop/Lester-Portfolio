import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Sigma, TrendingUp, BarChart2, CheckCircle2, FunctionSquare } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const StatisticsSection: React.FC = () => {
  const [chartType, setChartType] = useState<'distribution' | 'forecast'>('distribution');

  // Gaussian Normal Distribution Data
  const distributionData = [
    { x: '-3σ', density: 0.05, label: 'Outlier Low' },
    { x: '-2σ', density: 0.22, label: 'Lower Bound' },
    { x: '-1σ', density: 0.68, label: 'Standard Deviation' },
    { x: 'μ (Mean)', density: 1.0, label: 'Mean Benchmark' },
    { x: '+1σ', density: 0.68, label: 'Standard Deviation' },
    { x: '+2σ', density: 0.22, label: 'Upper Bound' },
    { x: '+3σ', density: 0.05, label: 'Outlier High' },
  ];

  // Sales Trend Forecasting Data
  const forecastData = [
    { month: 'Jan', actual: 42000, forecast: 41500 },
    { month: 'Feb', actual: 48000, forecast: 47000 },
    { month: 'Mar', actual: 55000, forecast: 54200 },
    { month: 'Apr', actual: 61000, forecast: 60500 },
    { month: 'May', actual: 68000, forecast: 67000 },
    { month: 'Jun (Est)', actual: null, forecast: 74500 },
    { month: 'Jul (Est)', actual: null, forecast: 81000 },
  ];

  return (
    <section className="py-20 bg-[#0c0c0e] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // MATHEMATICAL FOUNDATION
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              STATISTICS & QUANTITATIVE ANALYSIS
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Grounded in a Mathematics degree background for rigorous quantitative modeling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column: Skills List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2">
              <Sigma className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-bold text-white uppercase tracking-wider">
                STATISTICAL CAPABILITIES
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PORTFOLIO_DATA.statistics.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded bg-[#121214] border border-[#27272a] hover:border-blue-500/40 text-xs font-mono text-zinc-300 flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="truncate">{item}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded bg-[#09090b] border border-[#27272a] text-xs font-mono text-zinc-400 space-y-2">
              <span className="text-blue-400 font-bold block flex items-center space-x-1.5">
                <FunctionSquare className="w-4 h-4" />
                <span>BS Math Rigor in Action:</span>
              </span>
              <p className="leading-relaxed">
                Applying standard deviation, confidence intervals, and correlation metrics to ensure data visualizations reflect statistical truth rather than misleading noise.
              </p>
            </div>
          </div>

          {/* Right Column: Recharts Interactive Graphic */}
          <div className="lg:col-span-7">
            <div className="bg-[#121214] rounded-lg border border-[#27272a] p-6 shadow-2xl tech-border space-y-4 h-full flex flex-col justify-between">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#27272a]">
                <div className="flex items-center space-x-2">
                  <BarChart2 className="w-5 h-5 text-blue-400" />
                  <span className="font-mono text-xs font-bold text-white uppercase">
                    QUANTITATIVE MODEL VISUALIZER
                  </span>
                </div>

                <div className="flex items-center space-x-2 font-mono text-xs">
                  <button
                    onClick={() => setChartType('distribution')}
                    className={`px-3 py-1 rounded cursor-pointer transition-colors ${
                      chartType === 'distribution' ? 'bg-blue-600 text-white font-bold' : 'bg-[#09090b] text-zinc-400 border border-[#27272a]'
                    }`}
                  >
                    Normal Curve
                  </button>
                  <button
                    onClick={() => setChartType('forecast')}
                    className={`px-3 py-1 rounded cursor-pointer transition-colors ${
                      chartType === 'forecast' ? 'bg-blue-600 text-white font-bold' : 'bg-[#09090b] text-zinc-400 border border-[#27272a]'
                    }`}
                  >
                    Trend Forecast
                  </button>
                </div>
              </div>

              {/* Chart Canvas */}
              <div className="w-full h-64 bg-[#09090b] rounded p-2 border border-[#27272a]">
                <ResponsiveContainer width="100%" height="100%">
                  {chartType === 'distribution' ? (
                    <AreaChart data={distributionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                      <XAxis dataKey="x" stroke="#71717a" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                      <YAxis stroke="#71717a" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', color: '#fafafa', fontSize: 12 }} />
                      <Area type="monotone" dataKey="density" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#distGrad)" name="Probability Density" />
                    </AreaChart>
                  ) : (
                    <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <defs>
                        <linearGradient id="forecastGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.7}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0.0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                      <XAxis dataKey="month" stroke="#71717a" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                      <YAxis stroke="#71717a" tick={{ fontSize: 11, fill: '#a1a1aa' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', color: '#fafafa', fontSize: 12 }} />
                      <Area type="monotone" dataKey="forecast" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#forecastGrad)" name="Forecast ($)" />
                      <Area type="monotone" dataKey="actual" stroke="#3b82f6" strokeWidth={2} fill="none" name="Actual ($)" />
                    </AreaChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Statistical Footer Legend */}
              <div className="pt-2 border-t border-[#27272a] flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
                  <span>Confidence Level: 95%</span>
                </span>
                <span className="text-zinc-500">Quantitative Decision Support</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

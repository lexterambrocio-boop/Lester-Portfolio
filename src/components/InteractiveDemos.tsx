import React, { useState } from 'react';
import { Terminal, Cpu, Play, CheckCircle2, AlertTriangle, RefreshCw, Mail, LayoutDashboard, Sliders } from 'lucide-react';

export const InteractiveDemos: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState<'inventory' | 'kpi'>('inventory');

  // Inventory Engine Demo State
  const [itemStock, setItemStock] = useState<number>(14);
  const [safetyStock, setSafetyStock] = useState<number>(25);
  const [unitCost, setUnitCost] = useState<number>(45);
  const [reorderQty, setReorderQty] = useState<number>(100);
  const [simulatedLog, setSimulatedLog] = useState<string[]>([]);
  const [emailSent, setEmailSent] = useState<boolean>(false);

  const runStockCheck = () => {
    const isLow = itemStock < safetyStock;
    const POValue = reorderQty * unitCost;
    const newLog = [
      `[${new Date().toLocaleTimeString()}] Executing Google Apps Script: checkStockLevels()`,
      `[${new Date().toLocaleTimeString()}] Item SKU-8842 Stock: ${itemStock} units (Safety Threshold: ${safetyStock})`,
      isLow 
        ? `[${new Date().toLocaleTimeString()}] ⚠️ ALERT: Stock below safety threshold! Reorder required.` 
        : `[${new Date().toLocaleTimeString()}] ✅ Stock levels adequate. No reorder trigger required.`,
      isLow ? `[${new Date().toLocaleTimeString()}] Generating Purchase Order for ${reorderQty} units ($${POValue.toLocaleString()} USD)` : '',
    ].filter(Boolean);

    setSimulatedLog(newLog);
    if (isLow) {
      setEmailSent(true);
    } else {
      setEmailSent(false);
    }
  };

  // KPI Scorecard State
  const [selectedRegion, setSelectedRegion] = useState<'Global' | 'North America' | 'Asia Pacific'>('Global');

  const getKpiData = () => {
    switch (selectedRegion) {
      case 'North America':
        return { rev: '$184,200', growth: '+18.4%', orders: '1,240', sla: '99.2%' };
      case 'Asia Pacific':
        return { rev: '$142,800', growth: '+24.1%', orders: '980', sla: '98.8%' };
      default:
        return { rev: '$327,000', growth: '+21.2%', orders: '2,220', sla: '99.0%' };
    }
  };

  const kpiMetrics = getKpiData();

  return (
    <section id="automation" className="py-20 bg-[#0c0c0e] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-400 uppercase tracking-widest block mb-1">
              // INTERACTIVE SYSTEM PLAYGROUND
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              LIVE SYSTEM DEMOS
            </h2>
          </div>

          {/* Demo Selectors */}
          <div className="mt-4 md:mt-0 flex gap-2 font-mono text-xs">
            <button
              onClick={() => setActiveDemo('inventory')}
              className={`px-3.5 py-1.5 rounded cursor-pointer font-semibold transition-colors flex items-center space-x-1.5 ${
                activeDemo === 'inventory' ? 'bg-emerald-600 text-white' : 'bg-[#121214] text-zinc-400 border border-[#27272a]'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Inventory Reorder Engine</span>
            </button>
            <button
              onClick={() => setActiveDemo('kpi')}
              className={`px-3.5 py-1.5 rounded cursor-pointer font-semibold transition-colors flex items-center space-x-1.5 ${
                activeDemo === 'kpi' ? 'bg-blue-600 text-white' : 'bg-[#121214] text-zinc-400 border border-[#27272a]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Executive KPI Filter</span>
            </button>
          </div>
        </div>

        {/* Playground Container */}
        {activeDemo === 'inventory' && (
          <div className="bg-[#121214] rounded-lg border border-emerald-500/30 p-6 shadow-2xl tech-border space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#27272a]">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase font-mono">
                    AUTOMATED STOCK MONITOR & EMAIL TRIGGER
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono">
                    Adjust current inventory below safety threshold to trigger automated purchase order generation.
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950 px-2.5 py-1 rounded border border-emerald-800">
                APPS SCRIPT ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Controls */}
              <div className="lg:col-span-5 space-y-5 font-mono text-xs">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-300 font-semibold">Current Stock (Units):</span>
                    <span className={`font-bold ${itemStock < safetyStock ? 'text-red-400' : 'text-emerald-400'}`}>
                      {itemStock} units
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="60"
                    value={itemStock}
                    onChange={(e) => setItemStock(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded appearance-none cursor-pointer accent-emerald-500"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-300 font-semibold">Safety Stock Threshold:</span>
                    <span className="text-amber-400 font-bold">{safetyStock} units</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="40"
                    value={safetyStock}
                    onChange={(e) => setSafetyStock(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div>
                    <label className="text-zinc-500 block mb-1">Unit Cost ($):</label>
                    <input
                      type="number"
                      value={unitCost}
                      onChange={(e) => setUnitCost(Number(e.target.value))}
                      className="w-full p-2 rounded bg-[#09090b] border border-[#27272a] text-white font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-500 block mb-1">Reorder Qty:</label>
                    <input
                      type="number"
                      value={reorderQty}
                      onChange={(e) => setReorderQty(Number(e.target.value))}
                      className="w-full p-2 rounded bg-[#09090b] border border-[#27272a] text-white font-mono text-xs"
                    />
                  </div>
                </div>

                <button
                  onClick={runStockCheck}
                  className="w-full py-3 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold tracking-wider uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Execute Apps Script Check</span>
                </button>
              </div>

              {/* Live Output Log */}
              <div className="lg:col-span-7 bg-[#09090b] p-4 rounded border border-[#27272a] font-mono text-xs flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-zinc-500 text-[10px] pb-2 border-b border-zinc-800">
                    <span>TERMINAL OUTPUT // LOGS</span>
                    <span>TRIGGER: ON_EDIT / SCHEDULED</span>
                  </div>

                  {simulatedLog.length === 0 ? (
                    <p className="text-zinc-600 italic py-6 text-center">
                      Click "Execute Apps Script Check" to simulate real-time workflow logic.
                    </p>
                  ) : (
                    <div className="space-y-1.5 text-zinc-300">
                      {simulatedLog.map((log, idx) => (
                        <p key={idx} className={log.includes('ALERT') ? 'text-red-400 font-bold' : ''}>
                          {log}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {emailSent && (
                  <div className="p-3 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center space-x-2 animate-fadeIn">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      <strong>Automated Gmail Sent:</strong> Reorder notification dispatched to procurement@company.com with Purchase Order attached.
                    </span>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {activeDemo === 'kpi' && (
          <div className="bg-[#121214] rounded-lg border border-blue-500/30 p-6 shadow-2xl tech-border space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#27272a] gap-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  <LayoutDashboard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase font-mono">
                    DYNAMIC LOOKER STUDIO / REGIONAL KPI ENGINE
                  </h3>
                  <span className="text-xs text-zinc-400 font-mono">
                    Filter regional parameters to observe real-time data aggregation.
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2 font-mono text-xs">
                {(['Global', 'North America', 'Asia Pacific'] as const).map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setSelectedRegion(reg)}
                    className={`px-3 py-1.5 rounded cursor-pointer font-semibold transition-colors ${
                      selectedRegion === reg ? 'bg-blue-600 text-white' : 'bg-[#09090b] text-zinc-400 border border-[#27272a]'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            {/* Metrics Scorecard */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
              <div className="bg-[#09090b] p-4 rounded border border-[#27272a] space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase block">Regional Revenue</span>
                <span className="text-2xl font-extrabold text-blue-400">{kpiMetrics.rev}</span>
                <span className="text-[10px] text-emerald-400 block">{kpiMetrics.growth} vs prior period</span>
              </div>

              <div className="bg-[#09090b] p-4 rounded border border-[#27272a] space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase block">Total Orders</span>
                <span className="text-2xl font-extrabold text-white">{kpiMetrics.orders}</span>
                <span className="text-[10px] text-zinc-400 block">Verified Transactions</span>
              </div>

              <div className="bg-[#09090b] p-4 rounded border border-[#27272a] space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase block">Service SLA</span>
                <span className="text-2xl font-extrabold text-emerald-400">{kpiMetrics.sla}</span>
                <span className="text-[10px] text-emerald-400 block">Target Met</span>
              </div>

              <div className="bg-[#09090b] p-4 rounded border border-[#27272a] space-y-1">
                <span className="text-[10px] text-zinc-500 uppercase block">Data Source</span>
                <span className="text-xs font-bold text-zinc-200 block pt-1">Google Sheets API</span>
                <span className="text-[10px] text-blue-400 block">Auto-Sync Enabled</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

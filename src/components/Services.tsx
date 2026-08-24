import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { BarChart3, LayoutDashboard, FileSpreadsheet, Zap, Globe, Code2, Calculator, DatabaseZap, Palette, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-blue-400" />;
      case 'LayoutDashboard': return <LayoutDashboard className="w-6 h-6 text-indigo-400" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-6 h-6 text-emerald-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-amber-400" />;
      case 'Globe': return <Globe className="w-6 h-6 text-cyan-400" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-blue-400" />;
      case 'Calculator': return <Calculator className="w-6 h-6 text-amber-400" />;
      case 'DatabaseZap': return <DatabaseZap className="w-6 h-6 text-purple-400" />;
      case 'Palette': return <Palette className="w-6 h-6 text-pink-400" />;
      default: return <BarChart3 className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#0c0c0e] border-b border-[#27272a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[#27272a]/60">
          <div>
            <span className="font-mono text-xs font-semibold text-blue-400 uppercase tracking-widest block mb-1">
              // SOLUTIONS & OFFERS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              MY SERVICES
            </h2>
          </div>
          <p className="mt-2 md:mt-0 font-mono text-xs text-zinc-400 max-w-md">
            Custom-tailored analytics, automation, web, and financial system services designed for real business growth.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.services.map((service) => (
            <div
              key={service.id}
              className="bg-[#121214] rounded-lg border border-[#27272a] p-6 hover:border-blue-500/50 transition-all duration-200 flex flex-col justify-between tech-border group hover:translate-y-[-2px]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded bg-[#09090b] border border-[#27272a] group-hover:border-blue-500/40 transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                    SERVICE_ID // {service.id}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-wider group-hover:text-blue-300 transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {service.description}
                </p>

                {/* Deliverables List */}
                <div className="pt-2 space-y-1.5 font-mono text-xs">
                  <span className="text-[10px] text-zinc-500 uppercase block tracking-wider font-semibold">
                    Core Deliverables:
                  </span>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-zinc-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#27272a]">
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full py-2.5 px-4 rounded bg-[#09090b] border border-[#27272a] hover:bg-blue-600 hover:border-blue-600 text-zinc-300 hover:text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center space-x-2 cursor-pointer group/btn"
                >
                  <span>Inquire About Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

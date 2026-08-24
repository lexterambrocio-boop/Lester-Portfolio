import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, ArrowUpRight, Code, BarChart, Zap, Calculator } from 'lucide-react';

interface HeaderProps {
  onOpenInquiry: (serviceId?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenInquiry }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    const updateClock = () => {
      const now = new Date();
      setTimeString(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { name: 'Analytics', href: '#analytics', icon: BarChart },
    { name: 'Expertise', href: '#expertise', icon: Code },
    { name: 'Finance', href: '#finance', icon: Calculator },
    { name: 'Automation', href: '#automation', icon: Zap },
    { name: 'Projects', href: '#projects', icon: Terminal },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b ${
      scrolled 
        ? 'bg-[#09090b]/90 backdrop-blur-md border-[#27272a] shadow-lg shadow-black/40' 
        : 'bg-[#09090b]/70 backdrop-blur-sm border-[#27272a]/60'
    }`}>
      {/* Top Status Bar Ticker */}
      <div className="hidden sm:flex items-center justify-between px-6 py-1 bg-[#0c0c0e] border-b border-[#27272a]/40 text-[11px] font-mono text-zinc-400">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-emerald-400 font-semibold">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></span>
            SYSTEM_READY // ONLINE
          </span>
          <span className="text-zinc-600">|</span>
          <span className="text-zinc-400">PHILIPPINES (GMT+8)</span>
          <span className="text-zinc-600">|</span>
          <span className="text-blue-400 font-mono">{timeString} UTC</span>
        </div>
        <div className="flex items-center space-x-3 text-zinc-400">
          <span className="tracking-widest uppercase font-bold text-zinc-200 text-[10px]">DATA. SYSTEMS. AUTOMATION. RESULTS.</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-200">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold tracking-wider text-base text-zinc-100 group-hover:text-blue-400 transition-colors">
              MAGLIA <span className="text-blue-500 font-mono text-sm font-normal">/ SYSTEMS</span>
            </span>
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest -mt-1">
              Data Analyst & Systems Specialist
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-blue-400 transition-colors py-1 relative group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-200 group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center space-x-3">
          <button
            onClick={() => onOpenInquiry()}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-sm flex items-center space-x-1.5 cursor-pointer active:scale-95"
          >
            <span>Let's Work Together</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded border border-[#27272a] text-zinc-300 hover:text-white hover:border-zinc-500"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0c0c0e] border-b border-[#27272a] px-4 pt-3 pb-6 space-y-3 font-mono text-sm">
          <div className="text-[10px] uppercase text-zinc-500 tracking-widest pb-2 border-b border-zinc-800">
            Navigation Menu
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded text-zinc-300 hover:text-white hover:bg-zinc-800/60 uppercase font-medium text-xs tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInquiry();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wider rounded bg-blue-600 hover:bg-blue-500 text-white text-center flex items-center justify-center space-x-2"
            >
              <span>Let's Work Together</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

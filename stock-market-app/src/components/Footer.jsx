import React from "react";
import { Link } from "react-router-dom";
import { Github, Instagram, Linkedin, Globe } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-12 pb-8 mt-auto font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Section: Branding and Socials */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-black tracking-tighter text-white uppercase italic"></h2>
              Trade<span className="text-emerald-500">Nexus</span>
            <p className="text-slate-500 text-xs mt-2 tracking-widest uppercase">
              The Future of Paper Trading
            </p>
          </div>

          <div className="flex gap-5">
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors"><Github size={20} /></a>
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-slate-500 hover:text-emerald-500 transition-colors"><Globe size={20} /></a>
          </div>
        </div>

        {/* Middle Section: Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pb-10 border-b border-slate-900">
          <div className="flex flex-col gap-3">
            <h3 className="text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Legal</h3>
            <Link to="/terms" className="text-slate-400 hover:text-white text-sm transition-colors">Terms of Service</Link>
            <Link to="/privacy" className="text-slate-400 hover:text-white text-sm transition-colors">Privacy Policy</Link>
          </div>
          
          <div className="flex flex-col gap-3">
            <h3 className="text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Support</h3>
            <Link to="/guidelines" className="text-slate-400 hover:text-white text-sm transition-colors">Community Guidelines</Link>
            <Link to="/help" className="text-slate-400 hover:text-white text-sm transition-colors">Help Center</Link>
          </div>

          <div className="hidden md:flex flex-col gap-3">
            <h3 className="text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">Environment</h3>
            <p className="text-slate-500 text-sm">Simulation Mode v1.0.4</p>
            <p className="text-slate-500 text-sm">Market Data: Real-time</p>
          </div>
        </div>

        {/* Bottom Section: Disclaimer */}
        <div className="pt-8 text-center md:text-left">
          <p className="text-[10px] text-slate-600 leading-relaxed max-w-4xl mx-auto md:mx-0">
            DISCLAIMER: TradeNexus is a paper trading simulation environment. No real money is used or traded. 
            Past performance in a simulation does not guarantee future results in live markets. 
            All trading involves risk.
          </p>
          <div className="mt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-xs italic font-mono">
              &copy; {currentYear} TradeNexus Terminal.
            </p>
            <div className="flex gap-4">
               <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
               <span className="text-[10px] text-slate-500 uppercase tracking-widest">Global Servers Online</span>
            </div>
          </div>
        </div>
        
      </div>
    </footer>
  );
}

export default Footer;
import { Link, useLocation } from "react-router-dom";
import { Home, Search, Briefcase,ChartCandlestick, History, User } from "lucide-react";

const Navbar = () => {
  const location = useLocation();

  // Highlight color for active state
  const isActive = (path) => 
    location.pathname === path ? "text-emerald-500 border-emerald-500" : "text-slate-500 border-transparent";

  return (
    <nav className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* --- DESKTOP VIEW (Shows on md screens and up) --- */}
        <div className="hidden md:flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-1.5 rounded-lg">
              {/* <Briefcase  /> */}
              <ChartCandlestick size={18} className="text-slate-900"/>
            </div>
            <span className="text-lg font-black tracking-tighter text-white uppercase italic">
              Stock-Market<span className="text-emerald-500">Simulator</span>
            </span>
          </div>

          <div className="flex gap-8">
            <Link to="/home" className={`text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors ${isActive("/home").split(' ')[0]}`}>Home</Link>
            <Link to="/search" className={`text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors ${isActive("/search").split(' ')[0]}`}>Search</Link>
            <Link to="/portfolio" className={`text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors ${isActive("/portfolio").split(' ')[0]}`}>Portfolio</Link>
            <Link to="/transaction" className={`text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors ${isActive("/transaction").split(' ')[0]}`}>Transaction</Link>
            <Link to="/account" className={`text-xs font-bold uppercase tracking-widest hover:text-emerald-400 transition-colors ${isActive("/account").split(' ')[0]}`}>Account</Link>
          </div>
        </div>

        {/* --- MOBILE VIEW (Only shows on small screens) --- */}
        <div className="md:hidden">
            {/* Small Brand Header */}
            <div className="flex justify-center pt-3 pb-1">
                <span className="text-[10px] font-black tracking-[0.3em] text-slate-500 uppercase italic">
                    Stock<span className="text-emerald-500">Market</span> Simulator
                </span>
            </div>
            
            {/* 5-Button Tab Row */}
            <div className="flex justify-around items-center">
                <Link to="/home" className={`flex-1 flex flex-col items-center py-3 border-b-2 transition-all ${isActive("/home")}`}>
                    <Home size={18} />
                    <span className="text-[9px] font-bold uppercase mt-1">Home</span>
                </Link>
                <Link to="/search" className={`flex-1 flex flex-col items-center py-3 border-b-2 transition-all ${isActive("/search")}`}>
                    <Search size={18} />
                    <span className="text-[9px] font-bold uppercase mt-1">Search</span>
                </Link>
                <Link to="/portfolio" className={`flex-1 flex flex-col items-center py-3 border-b-2 transition-all ${isActive("/portfolio")}`}>
                    <Briefcase size={18} />
                    <span className="text-[9px] font-bold uppercase mt-1">Portfolio </span>
                </Link>
                <Link to="/transaction" className={`flex-1 flex flex-col items-center py-3 border-b-2 transition-all ${isActive("/transaction")}`}>
                    <History size={18} />
                    <span className="text-[9px] font-bold uppercase mt-1">Transaction</span>
                </Link>
                <Link to="/account" className={`flex-1 flex flex-col items-center py-3 border-b-2 transition-all ${isActive("/account")}`}>
                    <User size={18} />
                    <span className="text-[9px] font-bold uppercase mt-1">Account</span>
                </Link>
            </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
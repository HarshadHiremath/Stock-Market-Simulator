import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Briefcase, TrendingUp, TrendingDown, Layers, ArrowRightLeft } from "lucide-react";

const Portfolio = () => {
    // Mock Data for Holdings
    const holdings = [
        { company: "Apple Inc.", symbol: "AAPL", currentPrice: 195.50, buyPrice: 180.20, qty: 15 },
        { company: "Tesla, Inc.", symbol: "TSLA", currentPrice: 168.40, buyPrice: 175.00, qty: 10 },
        { company: "NVIDIA Corp.", symbol: "NVDA", currentPrice: 820.10, buyPrice: 750.50, qty: 5 }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-200 font-sans">
            <Navbar />
            
            <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-10">
                {/* 1. HEADER */}
                <div className="flex justify-between items-center mb-10 border-b border-slate-900 pb-8">
                    <div className="flex items-center gap-4">
                        <div className="bg-emerald-500 p-2.5 rounded-2xl shadow-lg shadow-emerald-500/20">
                            <Briefcase size={24} className="text-slate-950" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">Market Holdings</h1>
                            <p className="text-[10px] text-slate-500 uppercase tracking-[0.4em] mt-1 font-bold">Secure Terminal v1.0</p>
                        </div>
                    </div>
                </div>

                {/* 2. HORIZONTAL BARS LIST (FLEXBOX) */}
                <div className="flex flex-col gap-4">
                    {holdings.map((stock, index) => {
                        const investment = stock.buyPrice * stock.qty;
                        const currentValue = stock.currentPrice * stock.qty;
                        const pnl = currentValue - investment;
                        const isProfit = pnl >= 0;

                        return (
                            <div 
                                key={index} 
                                className="flex flex-col lg:flex-row items-center justify-between p-6 bg-slate-900 border border-slate-800 rounded-[2rem] hover:bg-slate-800/50 transition-all gap-6"
                            >
                                {/* SECTION 1: ASSET INFO */}
                                <div className="flex items-center gap-5 min-w-[200px] w-full lg:w-auto">
                                    <div className={`p-3 rounded-2xl ${isProfit ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                        {isProfit ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xl font-black text-white tracking-tighter leading-none uppercase italic">{stock.symbol}</span>
                                        <span className="text-[10px] text-slate-500 font-bold uppercase truncate max-w-[120px]">{stock.company}</span>
                                    </div>
                                </div>

                                {/* SECTION 2: POSITION (QTY & BUY PRICE) */}
                                <div className="flex flex-row lg:flex-col justify-between w-full lg:w-auto gap-1 border-t lg:border-none border-slate-800 pt-4 lg:pt-0">
                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Position Size</span>
                                    <div className="flex flex-col lg:items-start">
                                        <span className="text-sm font-bold text-white">{stock.qty} Shares</span>
                                        <span className="text-[10px] text-slate-600 font-mono italic">Avg. ${stock.buyPrice}</span>
                                    </div>
                                </div>

                                {/* SECTION 3: MARKET VALUE (CURRENT PRICE & INVESTMENT) */}
                                <div className="flex flex-row lg:flex-col justify-between w-full lg:w-auto gap-1">
                                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Market Data</span>
                                    <div className="flex flex-col lg:items-start">
                                        <span className="text-sm font-bold text-white font-mono">${stock.currentPrice.toFixed(2)}</span>
                                        <span className="text-[10px] text-slate-600 font-mono">Invested: ${investment.toLocaleString()}</span>
                                    </div>
                                </div>

                                {/* SECTION 4: PERFORMANCE (PROFIT/LOSS) */}
                                <div className="flex flex-row lg:flex-col justify-between items-center lg:items-end w-full lg:w-auto bg-slate-950/50 p-4 lg:p-0 lg:bg-transparent rounded-2xl lg:rounded-none">
                                    <div className="flex flex-col lg:items-end">
                                        <span className={`text-[9px] font-bold uppercase tracking-widest ${isProfit ? 'text-emerald-500' : 'text-red-500'}`}>
                                            {isProfit ? 'Profit Yield' : 'Loss Deficit'}
                                        </span>
                                        <span className={`text-xl font-black font-mono ${isProfit ? 'text-emerald-500' : 'text-red-500'}`}>
                                            {isProfit ? '+' : ''}${pnl.toLocaleString(undefined, {minimumFractionDigits: 2})}
                                        </span>
                                    </div>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border mt-1 ${isProfit ? 'border-emerald-500/20 text-emerald-500' : 'border-red-500/20 text-red-500'}`}>
                                        {((pnl / investment) * 100).toFixed(2)}%
                                    </span>
                                </div>

                                {/* SECTION 5: ACTIONS */}
                                <div className="hidden lg:flex flex-col gap-2">
                                    <button className="p-2 bg-slate-950 border border-slate-800 rounded-xl hover:text-emerald-500 transition-colors">
                                        <ArrowRightLeft size={16} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Portfolio;
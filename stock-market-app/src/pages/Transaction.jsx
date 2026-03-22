import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { History, ArrowUpRight, ArrowDownRight, Download, Search } from "lucide-react";

const Transactions = () => {
    // Mock Data for the Ledger
    const history = [
        { id: 1, company: "Apple Inc.", symbol: "AAPL", date: "2026-02-25", price: 189.43, qty: 10, total: 1894.30, type: "BUY" },
        { id: 2, company: "Tesla, Inc.", symbol: "TSLA", date: "2026-02-24", price: 175.20, qty: 5, total: 876.00, type: "SELL" },
        { id: 3, company: "NVIDIA Corp.", symbol: "NVDA", date: "2026-02-22", price: 785.10, qty: 2, total: 1570.20, type: "BUY" },
        { id: 4, company: "Microsoft", symbol: "MSFT", date: "2026-02-20", price: 405.15, qty: 15, total: 6077.25, type: "BUY" },
        { id: 5, company: "Amazon.com", symbol: "AMZN", date: "2026-02-18", price: 174.50, qty: 20, total: 3490.00, type: "SELL" },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-200 font-sans">
            <Navbar />
            
            <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-10">
                {/* 1. HEADER SECTION */}
                <div className="flex flex-col gap-6 mb-10">
                    <div className="flex items-center gap-3">
                        <div className="bg-emerald-500 p-2 rounded-xl">
                            <History size={20} className="text-slate-950" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter">Order Logs</h1>
                            <p className="text-emerald-500/60 text-[10px] font-bold uppercase tracking-[0.3em]">Authorized Terminal Access</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-full">
                        <div className="flex-grow flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-3 rounded-2xl">
                            <Search size={16} className="text-slate-500" />
                            <input 
                                type="text" 
                                placeholder="Search symbol or company..." 
                                className="bg-transparent border-none outline-none text-sm w-full text-slate-300 placeholder:text-slate-600"
                            />
                        </div>
                        <button className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-slate-400 hover:text-emerald-500">
                            <Download size={18} />
                        </button>
                    </div>
                </div>

                {/* 2. TRANSACTION LIST (FLEXBOX) */}
                <div className="flex flex-col gap-4">
                    {history.map((trade) => (
                        <div 
                            key={trade.id} 
                            className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-slate-900 border border-slate-800 rounded-[2rem] hover:border-emerald-500/30 transition-all group"
                        >
                            {/* Left Side: Info */}
                            <div className="flex items-center gap-4 mb-4 md:mb-0">
                                <div className={`p-3 rounded-2xl ${trade.type === 'BUY' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {trade.type === 'BUY' ? <ArrowUpRight size={24}/> : <ArrowDownRight size={24}/>}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-white font-bold text-lg leading-none">{trade.company}</span>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] font-black bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-mono uppercase">{trade.symbol}</span>
                                        <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest">{trade.date}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side: Financials */}
                            <div className="flex justify-between w-full md:w-auto md:flex-col md:items-end gap-1 border-t border-slate-800 pt-4 md:pt-0 md:border-none">
                                <div className="flex flex-col md:items-end">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Transaction Total</span>
                                    <span className="text-xl font-black text-white font-mono">${trade.total.toLocaleString()}</span>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Details</span>
                                    <span className="text-xs text-slate-400 font-mono">{trade.qty} shares @ ${trade.price}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer Disclaimer */}
                <div className="mt-12 text-center">
                    <p className="text-[10px] text-slate-700 uppercase tracking-[0.4em] font-bold">
                        End of Ledger — Session Secure
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Transactions;
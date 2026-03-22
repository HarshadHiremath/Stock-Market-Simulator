import { useState } from "react";
import { Search as SearchIcon, Eye, Loader2, Cpu, Globe } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import StockDetail from "../components/StockDetail";

function Search() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [viewingDetails, setViewingDetails] = useState(null);
    const API_URL = import.meta.env.VITE_API_URL;

    const handleSearch = async () => {
        if (!query.trim()) return;
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/stocks/search?query=${query}`);
            const data = await response.json();
            setResults(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Query Failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-300 font-sans">
            <Navbar />
            
            <main className="flex-grow max-w-[1500px] mx-auto w-full px-4 py-6">
                {/* ENHANCED SEARCH BAR */}
                <div className="mb-10 max-w-4xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="relative flex-grow">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <SearchIcon size={20} className="text-emerald-500/50" />
                            </div>
                            <input 
                                type="text" 
                                placeholder="ENTER TICKER SYMBOL..." 
                                className="block w-full pl-12 pr-4 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-white font-black uppercase tracking-widest text-base focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all placeholder:text-slate-700 shadow-2xl"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                        <button 
                            onClick={handleSearch} 
                            disabled={loading}
                            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-10 py-4 rounded-2xl font-black uppercase text-sm tracking-[0.2em] transition-all shadow-lg shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-3"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : "Query Symbol"}
                        </button>
                    </div>
                </div>

                {/* HIGH-READABILITY DENSITY GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
                    {results.map((stock, index) => (
                        <div key={index} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl hover:border-emerald-500/50 transition-all group flex flex-col justify-between shadow-xl">
                            <div>
                                {/* Line 1: Symbol and Exchange (Increased Size) */}
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-2xl font-black text-white italic tracking-tighter group-hover:text-emerald-500 transition-colors uppercase leading-none">
                                        {stock.longname || stock.shortname}
                                    </span>
                                    <span className="text-[10px] font-black text-emerald-500 bg-emerald-500/5 px-2 py-1 rounded border border-emerald-500/20 uppercase">
                                        {stock.exchDisp}
                                    </span>
                                </div>

                                {/* Line 2: Entity Names (Increased Size) */}
                                <p className="text-xs text-slate-100 font-bold uppercase tracking-tight truncate mb-1">
                                    {stock.symbol}
                                </p>
                                <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider mb-6">
                                    <Globe size={11} className="text-slate-600" /> {stock.industry}
                                </div>
                            </div>

                            {/* Line 3: Technical Specs */}
                            <div className="bg-slate-950/50 rounded-xl p-3 border border-slate-800/50 mb-6 space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-[8px] font-black text-slate-600 uppercase">Class</span>
                                    <span className="text-[10px] font-bold text-slate-300 uppercase">{stock.typeDisp}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[8px] font-black text-slate-600 uppercase">Algo Score</span>
                                    <span className="text-[10px] font-bold text-emerald-500 font-mono">{stock.score}</span>
                                </div>
                            </div>

                            {/* Action */}
                            <button 
                                onClick={() => setViewingDetails(stock)}
                                className="w-full bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border border-slate-700/50 transition-all active:scale-95 shadow-md"
                            >
                                Open Analysis
                            </button>
                        </div>
                    ))}
                </div>
            </main>

            {viewingDetails && <StockDetail stock={viewingDetails} close={() => setViewingDetails(null)} />}
            <Footer />
        </div>
    );
}

export default Search;
import { useState, useEffect } from "react";
import { X, TrendingUp, TrendingDown, Briefcase, Globe, Activity, Zap, Loader2, BarChart3, Clock } from "lucide-react";

function StockDetail({ stock, close }) {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [tradeLoading, setTradeLoading] = useState(false);
    const [qty, setQty] = useState(1);
    const [userAccount, setUserAccount] = useState({ balance: 0 });
    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const initTerminal = async () => {
            try {
                // Fetch local account data for balance validation
                const accData = JSON.parse(localStorage.getItem('account'));
                setUserAccount(accData || { balance: 0 });

                // Fetch deep analytics from backend
                const response = await fetch(`${API_URL}/api/stocks/details/${stock.symbol}`);
                const data = await response.json();
                setDetails(data);
            } catch (error) {
                console.error("Terminal initialization failed", error);
            } finally {
                setLoading(false);
            }
        };
        initTerminal();
    }, [stock.symbol, API_URL]);

    // Trade Execution Logic
    const handleTrade = async (action) => {
        if (qty <= 0) return alert("Please enter a valid quantity.");
        
        setTradeLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/trade/execute`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}` 
                },
                body: JSON.stringify({
                    symbol: details.symbol,
                    quantity: Number(qty),
                    price: details.regularMarketPrice,
                    action
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Update local balance state immediately for UI feedback
                const updatedAcc = { ...userAccount, balance: data.newBalance };
                setUserAccount(updatedAcc);
                localStorage.setItem('account', JSON.stringify(updatedAcc));
                alert(`${action} Successful! Remaining Balance: ${details.currency} ${data.newBalance.toLocaleString()}`);
            } else {
                alert(`Trade Error: ${data.msg}`);
            }
        } catch (error) {
            alert("Network Error: Could not reach the trading server.");
        } finally {
            setTradeLoading(false);
        }
    };

    if (loading) return <LoadingScreen />;
    if (!details) return null;

    const isPositive = (details.regularMarketChangePercent || 0) >= 0;
    const totalOrderValue = qty * (details.regularMarketPrice || 0);
    const canAfford = totalOrderValue <= userAccount.balance;

    return (
        <div className="fixed inset-0 bg-slate-950 z-[300] overflow-y-auto font-sans p-4 md:p-8 animate-in fade-in zoom-in duration-300">
            <div className="max-w-6xl mx-auto">
                
                {/* 1. TOP NAVIGATION & STATUS */}
                <div className="flex justify-between items-center mb-10">
                    <button onClick={close} className="text-slate-500 hover:text-white flex items-center gap-2 uppercase font-black text-[10px] tracking-[0.3em] transition-colors">
                        <X size={18} /> Exit Terminal
                    </button>
                    <div className="flex gap-2">
                        <StatusBadge label="Market" value={details.marketState} color={details.marketState === 'CLOSED' ? 'text-red-500' : 'text-emerald-500'} />
                        <StatusBadge label="Source" value={details.quoteSourceName} color="text-slate-400" />
                    </div>
                </div>

                {/* 2. IDENTITY & LIVE PRICE */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-12">
                    <div>
                        <div className="flex items-center gap-4 mb-2">
                            <h1 className="text-6xl md:text-8xl font-black text-white italic leading-none tracking-tighter uppercase">{details.symbol}</h1>
                            <div className="bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded text-emerald-500 text-[10px] font-black uppercase">
                                {details.fullExchangeName}
                            </div>
                        </div>
                        <p className="text-xl md:text-2xl text-slate-400 font-bold uppercase tracking-tight">{details.longName || details.shortName}</p>
                        <div className="flex items-center gap-4 mt-3">
                            <MetaItem icon={<Globe size={12}/>} text={`${details.exchangeTimezoneShortName} (${details.region})`} />
                            <MetaItem icon={<Clock size={12}/>} text={new Date(details.regularMarketTime).toLocaleTimeString()} />
                        </div>
                    </div>
                    
                    <div className="text-left md:text-right bg-slate-900/40 p-6 rounded-[2rem] border border-slate-800/50 min-w-[300px] backdrop-blur-md">
                        <p className="text-5xl font-mono font-black text-white leading-none mb-2">
                            {details.currency === 'INR' ? '₹' : '$'}{details.regularMarketPrice?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                        </p>
                        <div className={`flex items-center md:justify-end gap-2 text-lg font-black ${isPositive ? 'text-emerald-500' : 'text-red-500'}`}>
                            {isPositive ? <TrendingUp size={20}/> : <TrendingDown size={20}/>}
                            {details.regularMarketChange?.toFixed(2)} ({details.regularMarketChangePercent?.toFixed(2)}%)
                        </div>
                    </div>
                </div>

                {/* 3. ANALYTICS BENTO GRID */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
                    <StatTile label="Market Cap" value={formatLargeNum(details.marketCap)} icon={<Zap size={14}/>} />
                    <StatTile label="PE Ratio" value={details.trailingPE?.toFixed(2)} icon={<Activity size={14}/>} />
                    <StatTile label="Div Yield" value={details.dividendYield ? `${details.dividendYield}%` : "0.00%"} icon={<BarChart3 size={14}/>} />
                    <StatTile label="EPS (TTM)" value={details.epsTrailingTwelveMonths} icon={<TrendingUp size={14}/>} />
                    <StatTile label="Avg Rating" value={details.averageAnalystRating} icon={<Briefcase size={14}/>} />
                    <StatTile label="Book Value" value={details.bookValue} icon={<Globe size={14}/>} />
                </div>

                {/* 4. MARKET RANGES */}
                <div className="grid md:grid-cols-2 gap-4 mb-10">
                    <RangeBar label="Day Session Range" low={details.regularMarketDayLow} high={details.regularMarketDayHigh} current={details.regularMarketPrice} />
                    <RangeBar label="52-Week Range" low={details.fiftyTwoWeekLow} high={details.fiftyTwoWeekHigh} current={details.regularMarketPrice} />
                </div>

                {/* 5. EXECUTION DESK (The Trading Panel) */}
                <div className="bg-slate-900 border border-slate-800 p-6 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/50 to-transparent"></div>
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                            <h3 className="text-white font-black uppercase italic tracking-widest text-lg">Order Execution</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Available Capital</p>
                            <p className="text-lg font-mono font-bold text-white italic">{details.currency} {userAccount.balance?.toLocaleString()}</p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3 block text-center md:text-left">Shares to Transact</label>
                                <input 
                                    type="number" 
                                    min="1"
                                    className="w-full bg-slate-950 border border-slate-800 p-5 rounded-2xl text-4xl font-black text-white outline-none focus:border-emerald-500 transition-all font-mono text-center md:text-left shadow-inner"
                                    value={qty}
                                    onChange={(e) => setQty(e.target.value)}
                                />
                            </div>
                            {!canAfford && (
                                <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg text-center">
                                    <p className="text-red-500 text-[10px] font-black uppercase">Insufficient funds for this transaction</p>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col justify-center gap-4">
                            <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800/50 text-center">
                                <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest mb-1">Estimated Order Value</p>
                                <p className="text-4xl font-black text-white font-mono tracking-tighter">
                                    {details.currency} {totalOrderValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <button 
                                    onClick={() => handleTrade('BUY')}
                                    disabled={!canAfford || tradeLoading}
                                    className={`flex items-center justify-center gap-2 font-black py-4 rounded-xl uppercase text-[11px] tracking-widest transition-all active:scale-95 shadow-lg
                                        ${!canAfford ? 'bg-slate-800 text-slate-600 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-emerald-500/10'}`}
                                >
                                    {tradeLoading ? <Loader2 className="animate-spin" size={16} /> : "Execute Buy"}
                                </button>
                                <button 
                                    onClick={() => handleTrade('SELL')}
                                    disabled={tradeLoading}
                                    className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white font-black py-4 rounded-xl uppercase text-[11px] tracking-widest transition-all active:scale-95 shadow-lg shadow-red-500/10"
                                >
                                    {tradeLoading ? <Loader2 className="animate-spin" size={16} /> : "Execute Sell"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- SUB-COMPONENTS & HELPERS ---

const LoadingScreen = () => (
    <div className="fixed inset-0 bg-slate-950 z-[400] flex items-center justify-center">
        <div className="text-center">
            <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-emerald-500 font-mono text-xs uppercase tracking-[0.4em]">Establishing Secure Feed...</p>
        </div>
    </div>
);

const StatTile = ({ label, value, icon }) => (
    <div className="bg-slate-900 border border-slate-800/60 p-4 rounded-xl hover:bg-slate-800/40 transition-colors">
        <div className="text-emerald-500 mb-2">{icon}</div>
        <p className="text-[8px] text-slate-600 font-black uppercase tracking-widest mb-1">{label}</p>
        <p className="text-sm font-black text-white tracking-tight uppercase truncate">{value || "---"}</p>
    </div>
);

const RangeBar = ({ label, low, high, current }) => {
    const progress = ((current - low) / (high - low)) * 100;
    return (
        <div className="bg-slate-900/30 border border-slate-800/40 p-6 rounded-3xl backdrop-blur-sm">
            <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest mb-4 text-center">{label}</p>
            <div className="flex justify-between text-[10px] font-mono font-bold text-slate-400 mb-2">
                <span>L: {low?.toLocaleString()}</span>
                <span>H: {high?.toLocaleString()}</span>
            </div>
            <div className="h-1.5 bg-slate-950 rounded-full relative overflow-hidden">
                <div 
                    className="absolute h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)] transition-all duration-1000" 
                    style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
                ></div>
            </div>
        </div>
    );
};

const MetaItem = ({ icon, text }) => (
    <div className="flex items-center gap-2 text-[10px] text-slate-600 font-black uppercase">
        <span className="text-emerald-500/50">{icon}</span>
        {text}
    </div>
);

const StatusBadge = ({ label, value, color }) => (
    <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 flex gap-2 items-center">
        <span className="text-[9px] font-bold text-slate-600 uppercase">{label}:</span>
        <span className={`text-[9px] font-black uppercase ${color}`}>{value || 'ACTIVE'}</span>
    </div>
);

function formatLargeNum(num) {
    if (!num) return "---";
    if (num >= 1e12) return (num / 1e12).toFixed(2) + "T";
    if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
    if (num >= 1e7) return (num / 1e7).toFixed(2) + "Cr";
    return num.toLocaleString();
}

export default StockDetail;
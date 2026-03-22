import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { 
    User, Mail, Phone, Wallet, TrendingUp, ArrowUpRight, 
    ArrowDownRight, Globe, BarChart3, Activity, LogOut, Calendar, ShieldCheck 
} from "lucide-react";

const Account = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                // Fetching from your local storage/db integration
                const user = JSON.parse(localStorage.getItem("user"));
                const account = JSON.parse(localStorage.getItem("account"));
                
                // Combining data as requested
                setProfile({
                    firstName: user?.firstName || "Trader",
                    lastName: user?.lastName || "Nexus",
                    email: user?.email,
                    phone: user?.phone || "+91 0000000000",
                    availableCash: account?.balance || 0,
                    investedCash: account?.investedCash || 0,
                    totalProfit: account?.totalProfit || 0,
                    totalLoss: account?.totalLoss || 0,
                    rank: account?.rank || "#999+",
                    totalTransactions: account?.totalTransactions || 0,
                    joinedDate: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Feb 2026"
                });
            } catch (error) {
                console.error("Failed to load profile", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-emerald-500 font-mono text-xs uppercase tracking-widest">Initialising Terminal...</div>;

    const netPNL = profile.totalProfit - profile.totalLoss;
    const isProfit = netPNL >= 0;

    return (
        <div className="flex flex-col min-h-screen bg-slate-950 text-slate-200 selection:bg-emerald-500/30">
            <Navbar />
            
            <main className="flex-grow max-w-7xl mx-auto w-full px-6 py-10">
                {/* 1. PROFILE HEADER */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="h-24 w-24 rounded-3xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                            <User size={48} className="text-slate-900" />
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter">
                                {profile.firstName} {profile.lastName}
                            </h1>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-2">
                                <span className="flex items-center gap-2 text-slate-500 text-xs font-mono"><Mail size={14}/> {profile.email}</span>
                                <span className="flex items-center gap-2 text-slate-500 text-xs font-mono"><Phone size={14}/> {profile.phone}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-3">
                        <button 
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/10"
                        >
                            <LogOut size={14}/> Terminate Session
                        </button>
                        <div className="text-right">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Account Rank</span>
                            <div className="flex items-center gap-2 text-3xl font-black text-white italic">
                                <Globe className="text-emerald-500" size={24} />
                                {profile.rank}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. WEALTH BENTO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="md:col-span-2 p-8 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-[2.5rem] flex flex-col justify-between shadow-xl">
                        <div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Liquidity & Assets</span>
                            <h2 className="text-5xl font-black text-white mt-2 tracking-tighter font-mono">
                                ₹{(profile.availableCash + profile.investedCash).toLocaleString()}
                            </h2>
                        </div>
                        <div className="flex gap-10 mt-10">
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Available Cash</p>
                                <p className="text-xl font-bold text-white font-mono">₹{profile.availableCash.toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Market Exposure</p>
                                <p className="text-xl font-bold text-emerald-500 font-mono">₹{profile.investedCash.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>

                    {/* Performance Card */}
                    <div className="p-8 bg-slate-900 border border-slate-800 rounded-[2.5rem] flex flex-col justify-between shadow-xl relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 opacity-5">
                            <TrendingUp size={120} />
                        </div>
                        <div className="flex justify-between items-start">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Net P/L</span>
                            <BarChart3 className="text-slate-700" size={20} />
                        </div>
                        <div>
                            <div className={`flex items-center gap-2 text-3xl font-black ${isProfit ? "text-emerald-500" : "text-red-500"}`}>
                                {isProfit ? <ArrowUpRight /> : <ArrowDownRight />}
                                ₹{Math.abs(netPNL).toLocaleString()}
                            </div>
                            <div className="flex gap-3 mt-2">
                                <span className="text-[8px] font-black uppercase text-emerald-500/60">Profit: ₹{profile.totalProfit}</span>
                                <span className="text-[8px] font-black uppercase text-red-500/60">Loss: ₹{profile.totalLoss}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. ACTIVITY & INFO GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatBox 
                        icon={<Activity size={20} className="text-blue-500" />} 
                        label="Trade Volume" 
                        value={`${profile.totalTransactions} Orders`} 
                    />
                    <StatBox 
                        icon={<ShieldCheck size={20} className="text-purple-500" />} 
                        label="Security Status" 
                        value="Encrypted" 
                    />
                    <StatBox 
                        icon={<Calendar size={20} className="text-amber-500" />} 
                        label="Joined Date" 
                        value={profile.joinedDate} 
                    />
                    <StatBox 
                        icon={<Wallet size={20} className="text-emerald-500" />} 
                        label="Base Currency" 
                        value="INR (₹)" 
                    />
                </div>
            </main>

            <Footer />
        </div>
    );
};

const StatBox = ({ icon, label, value }) => (
    <div className="p-5 bg-slate-900/50 border border-slate-800 rounded-2xl flex items-center gap-4 hover:border-emerald-500/30 transition-all cursor-default group backdrop-blur-sm">
        <div className="p-2 bg-slate-950 rounded-xl group-hover:scale-110 transition-transform duration-300">
            {icon}
        </div>
        <div>
            <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{label}</p>
            <p className="text-sm font-black text-white italic tracking-tight">{value}</p>
        </div>
    </div>
);

export default Account;
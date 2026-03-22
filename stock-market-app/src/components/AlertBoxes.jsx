import { ShieldCheck, ShieldAlert } from "lucide-react";

// SUCCESS BOX - Centered with Backdrop Blur
export const LoginSuccess = () => (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
        <div className="bg-slate-900 border-2 border-emerald-500/50 p-10 rounded-[2.5rem] shadow-[0_0_50px_rgba(16,185,129,0.3)] flex flex-col items-center gap-6 max-w-sm w-full text-center scale-110">
            <div className="bg-emerald-500 p-4 rounded-2xl shadow-lg shadow-emerald-500/40">
                <ShieldCheck size={40} className="text-slate-950" />
            </div>
            <div>
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Access Granted</h3>
                <p className="text-emerald-500/70 text-sm font-mono mt-2 tracking-widest uppercase">Initializing Portfolio...</p>
                <div className="mt-6 flex gap-1 justify-center">
                    <div className="w-2 h-2 bg-emerald-500 animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-emerald-500 animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-emerald-500 animate-bounce"></div>
                </div>
            </div>
        </div>
    </div>
);

// FAILED BOX - Centered with Backdrop Blur
export const LoginFailed = ({ message }) => (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-in fade-in duration-300">
        <div className="bg-slate-900 border-2 border-red-500/50 p-10 rounded-[2.5rem] shadow-[0_0_50px_rgba(239,68,68,0.3)] flex flex-col items-center gap-6 max-w-sm w-full text-center">
            <div className="bg-red-500 p-4 rounded-2xl shadow-lg shadow-red-500/40">
                <ShieldAlert size={40} className="text-slate-950" />
            </div>
            <div>
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Access Denied</h3>
                <p className="text-slate-400 text-sm font-mono mt-2">{message || "Invalid Terminal Keys"}</p>
                <button 
                    onClick={() => window.location.reload()} 
                    className="mt-6 text-[10px] text-red-500 font-bold uppercase tracking-[0.3em] hover:text-white transition-colors"
                >
                    Try Again
                </button>
            </div>
        </div>
    </div>
);
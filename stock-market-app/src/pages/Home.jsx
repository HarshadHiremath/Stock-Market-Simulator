import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
    TrendingUp,
    ShieldCheck,
    Zap,
    BarChart3,
    Wallet,
    Brain,
    LineChart,
    ChevronDown,
} from "lucide-react";

function Home() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-950">
            <Navbar />

            {/* 1. HERO SECTION */}
            <section className="relative h-[80vh] flex flex-col justify-center items-center text-center p-6 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-slate-950 to-slate-950">
                <div className="absolute top-10 animate-bounce">
                    <span className="text-emerald-500/100 text-[15px] font-mono tracking-[0.2em] uppercase font-bold">
                        Made By Harshad Hiremath & Team
                    </span>
                </div>

                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white italic uppercase tracking-tight sm:tracking-tighter mb-4 text-center">
                    Stock Market
                    <span className="text-emerald-500 block sm:inline">
                        Simulator
                    </span>
                </h1>
                <p className="max-w-2xl text-slate-400 font-medium text-sm md:text-lg leading-relaxed">
                    The ultimate Stock Market Simulator Sandbox. Start your
                    journey with
                    <span className="text-emerald-400 font-bold">
                        {" "}
                        $100,000 virtual capital{" "}
                    </span>
                    and master the markets with real-world data.
                </p>

                <div className="flex gap-4 mt-10">
                    <button className="px-8 py-3 bg-emerald-500 text-slate-950 font-black rounded-full hover:bg-emerald-400 transition-all uppercase text-xs tracking-widest shadow-xl shadow-emerald-500/20">
                        Start Trading
                    </button>
                    <button className="px-8 py-3 bg-slate-800 text-white font-bold rounded-full hover:bg-slate-700 transition-all uppercase text-xs tracking-widest border border-slate-700">
                        View Guide
                    </button>
                </div>

                <div className="absolute bottom-10">
                    <ChevronDown
                        className="text-slate-700 animate-pulse"
                        size={32}
                    />
                </div>
            </section>

            {/* 2. THE SIMULATOR MISSION (Your Provided Data) */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h3 className="text-emerald-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">
                            The Sandbox Experience
                        </h3>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                            Learn. Practice. Improve. <br />
                            <span className="text-slate-500">
                                Trade with Confidence.
                            </span>
                        </h2>
                        <p className="text-slate-400 leading-relaxed mb-8">
                            Whether you are a beginner exploring the market for
                            the first time or a seasoned pro sharpening
                            strategies, TradeNexus provides a safe, practical
                            learning environment without risking a single cent
                            of real money.
                        </p>

                        <div className="space-y-4">
                            <CheckItem text="Buy and sell stocks in real time" />
                            <CheckItem text="Track your portfolio performance" />
                            <CheckItem text="Analyze company financials and data" />
                            <CheckItem text="Build confidence before real investing" />
                        </div>
                    </div>

                    {/* Feature Grid inside the Info Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <MiniCard
                            icon={<TrendingUp size={20} />}
                            title="Real-Time Data"
                        />
                        <MiniCard
                            icon={<Wallet size={20} />}
                            title="$100k Virtual Cash"
                        />
                        <MiniCard
                            icon={<LineChart size={20} />}
                            title="Live Analytics"
                        />
                        <MiniCard
                            icon={<Brain size={20} />}
                            title="Strategy Sandbox"
                        />
                    </div>
                </div>
            </section>

            {/* 3. CORE PLATFORM FEATURES (Grid) */}
            <section className="bg-slate-900/30 py-24 border-y border-slate-900">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <FeatureCard
                            icon={<Zap className="text-emerald-500" />}
                            title="Instant Execution"
                            desc="Execute trades against real market conditions instantly."
                        />
                        <FeatureCard
                            icon={<ShieldCheck className="text-blue-500" />}
                            title="Zero Risk"
                            desc="A beginner-friendly platform designed to help you master trading safely."
                        />
                        <FeatureCard
                            icon={<BarChart3 className="text-purple-500" />}
                            title="Market Insights"
                            desc="Use financial data to make informed, data-driven decisions."
                        />
                    </div>
                </div>
            </section>

            {/* 4. BOTTOM CINEMATIC IMAGE */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="relative h-[500px] w-full rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
                        <img
                            src="https://images.unsplash.com/photo-1611974717483-3600983dcc02?q=80&w=2070&auto=format&fit=crop"
                            alt="Market Analysis"
                            className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                        />
                        <div className="absolute bottom-12 left-12 z-20 max-w-lg">
                            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4">
                                The Markets Never Sleep.
                            </h2>
                            <p className="text-slate-300 font-mono text-xs uppercase tracking-widest leading-relaxed">
                                Join 10,000+ traders mastering the art of the
                                bull and the bear. Your terminal is ready.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

// Small helper components
const CheckItem = ({ text }) => (
    <div className="flex items-center gap-3">
        <div className="bg-emerald-500/20 p-1 rounded-full">
            <ShieldCheck size={14} className="text-emerald-500" />
        </div>
        <span className="text-slate-300 text-sm font-medium">{text}</span>
    </div>
);

const MiniCard = ({ icon, title }) => (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl flex flex-col items-center justify-center gap-3 hover:border-emerald-500/40 transition-all cursor-default">
        <div className="text-emerald-500">{icon}</div>
        <span className="text-white text-[10px] font-bold uppercase tracking-widest">
            {title}
        </span>
    </div>
);

const FeatureCard = ({ icon, title, desc }) => (
    <div className="text-center md:text-left">
        <div className="mb-4 flex justify-center md:justify-start">{icon}</div>
        <h4 className="text-white font-bold text-xl mb-2 uppercase tracking-tight">
            {title}
        </h4>
        <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
);

export default Home;

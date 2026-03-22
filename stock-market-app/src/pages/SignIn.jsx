import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { LoginSuccess, LoginFailed } from "../components/AlertBoxes"; // Import the boxes above

function SignIn() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [status, setStatus] = useState("idle"); // idle, loading, success, error
    const [errorMessage, setErrorMessage] = useState("");

    const handleLogin = async () => {
        if (!form.email || !form.password) return alert("Fill all fields");

        setStatus("loading");
        try {
            const response = await fetch("http://localhost:5000/api/auth/signin", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await response.json();

            if (response.ok) {
                // Save Data
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                localStorage.setItem("account", JSON.stringify(data.account));

                setStatus("success");

                // 5 SECOND DELAY BEFORE HOME
                setTimeout(() => {
                    navigate("/home");
                }, 5000);

            } else {
                setErrorMessage(data.msg || "Authentication failed");
                setStatus("error");
                // Hide error after 3 seconds
                setTimeout(() => setStatus("idle"), 3000);
            }
        } catch (error) {
            setErrorMessage("Terminal Server Offline");
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <div className="relative flex justify-center items-center h-screen bg-slate-950 font-sans px-4 overflow-hidden">
            
            {/* Show Success Box */}
            {status === "success" && <LoginSuccess />}
            
            {/* Show Failed Box */}
            {status === "error" && <LoginFailed message={errorMessage} />}

            <div className={`w-full max-w-md p-8 bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl transition-all duration-500 ${status === "success" ? "opacity-20 scale-95 blur-sm" : ""}`}>
                <div className="flex flex-col items-center mb-8">
                    <img src={logo} alt="Logo" className="w-20 h-20 mb-3 object-contain" />
                    <h1 className="text-2xl font-bold text-white tracking-tight">Trade with Confidence</h1>
                    <p className="text-slate-400 text-sm">Paper Trading Environment</p>
                </div>

                <div className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-slate-800 border border-slate-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full bg-slate-800 border border-slate-700 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />

                    <button
                        disabled={status === "loading" || status === "success"}
                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black p-3 rounded-lg mt-4 transition-all active:scale-95 disabled:opacity-50"
                        onClick={handleLogin}
                    >
                        {status === "loading" ? "Validating..." : "Access Terminal"}
                    </button>
                </div>

                <div className="text-center mt-8">
                    <Link to="/signup" className="text-emerald-400 text-sm hover:underline">Open a New Account</Link>
                </div>
            </div>
        </div>
    );
}

export default SignIn;
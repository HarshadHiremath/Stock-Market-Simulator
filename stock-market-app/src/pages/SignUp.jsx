import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { LoginSuccess, LoginFailed } from "../components/AlertBoxes"; 

function SignUp() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState("");
  
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    dob: "",
  });

  const handleSubmit = async () => {
    if (!form.firstName || !form.email || !form.password) {
        setErrorMessage("Required fields missing");
        setStatus("error");
        setTimeout(() => {
                setStatus("idle");
            }, 5000);
        return;
    }

    setStatus("loading");

    try {
        const response = await fetch("http://localhost:5000/api/auth/signup", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await response.json();

        if (response.ok) {
            // NEW: Store all session data immediately
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("account", JSON.stringify(data.account));

            setStatus("success");

            // Move straight to Home after the success message
            setTimeout(() => {
                navigate("/home");
            }, 5000);
        } else {
            setErrorMessage(data.msg || "Registration failed");
            setStatus("error");
        }
    } catch (error) {
        setErrorMessage("Server Connection Failed");
        setStatus("error");
    }
};

  // Styles
  const inputStyle = "w-full bg-slate-800 border border-slate-700 text-white p-3 rounded-xl focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder:text-slate-600 text-sm";
  const labelStyle = "block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 ml-1";

  return (
    <div className="relative flex justify-center items-center min-h-screen bg-slate-950 p-4 font-sans overflow-hidden">
      
      {/* Dynamic Alerts */}
      {status === "success" && <LoginSuccess />}
      {status === "error" && <LoginFailed message={errorMessage} />}

      <div className={`w-full max-w-xl p-8 bg-slate-900 border border-slate-800 shadow-2xl rounded-2xl transition-all duration-500 ${status === "success" ? "opacity-20 blur-sm scale-95" : ""}`}>
        
        {/* Header */}
        <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight italic">Create Trader Account</h2>
            <p className="text-emerald-500 text-[15px] font-bold uppercase tracking-widest mt-2">Initializing Financial Portfolio</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelStyle}>First Name</label>
            <input className={inputStyle} placeholder="Harshad" onChange={(e) => setForm({...form, firstName: e.target.value})} />
          </div>
          <div>
            <label className={labelStyle}>Last Name</label>
            <input className={inputStyle} placeholder="Hiremath" onChange={(e) => setForm({...form, lastName: e.target.value})} />
          </div>

          <div className="md:col-span-2">
            <label className={labelStyle}>Email Address</label>
            <input className={inputStyle} type="email" placeholder="harshadhiremath5@gmail.com" onChange={(e) => setForm({...form, email: e.target.value})} />
          </div>

          <div className="md:col-span-2">
            <label className={labelStyle}>Password</label>
            <input type="password" className={inputStyle} placeholder="••••••••" onChange={(e) => setForm({...form, password: e.target.value})} />
          </div>

          <div>
            <label className={labelStyle}>Phone Number</label>
            <input className={inputStyle} placeholder="+91 7722 0404 42" onChange={(e) => setForm({...form, phone: e.target.value})} />
          </div>
          <div>
            <label className={labelStyle}>Date of Birth</label>
            <input type="date" className={inputStyle} onChange={(e) => setForm({...form, dob: e.target.value})} />
          </div>
        </div>

        <button 
          disabled={status === "loading" || status === "success"}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 rounded-xl mt-8 transition-all uppercase tracking-widest text-sm shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-50" 
          onClick={handleSubmit}
        >
          {status === "loading" ? "Processing..." : "Initialize Account"}
        </button>

        <p className="text-center text-slate-500 text-sm mt-6">
          Already have a terminal?{" "}
          <Link to="/" className="text-emerald-500 hover:underline">Access Terminal</Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
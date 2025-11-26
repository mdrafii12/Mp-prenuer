import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/explore");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      {/* Card */}
      <div className="w-full max-w-md bg-[#0f0f0f] border border-white/10 rounded-3xl p-10 space-y-8 shadow-[0_0_80px_rgba(255,255,255,0.04)]">

        {/* Title */}
        <h1 className="text-5xl font-semibold tracking-tight">
          Welcome Back
        </h1>

        {/* EMAIL */}
        <div className="space-y-1">
          <label className="text-sm text-gray-300">Email</label>
          <input
            type="email"
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-all"
            placeholder="you@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="space-y-1 relative">
          <label className="text-sm text-gray-300">Password</label>
          <input
            type={showPass ? "text" : "password"}
            className="w-full bg-[#1a1a1a] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-all"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="absolute right-4 top-10 text-gray-400 hover:text-white transition"
          >
            {showPass ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full py-3 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition-all shadow-lg"
        >
          Login
        </button>

        {/* SWITCH */}
        <p className="text-xs text-gray-400 text-center">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-white underline hover:opacity-80 transition"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;

import { useState } from "react";
import { EyeIcon, EyeSlashIcon, LockClosedIcon, UserIcon } 
from "@heroicons/react/24/solid";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // fixed credentials
    if (email === "admin@crackers.com" && password === "123456") {
      login();
      navigate("/admin-dashboard");
    } else {
      setError("❌ Invalid Email or Password!");
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-red-600 font-family
     via-red-500 to-yellow-500   flex items-center justify-center p-4">
    
      
      {/* Card */}
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 
      shadow-2xl rounded-2xl p-8 w-full max-w-md text-white">
        
        <h1 className="text-3xl font-bold text-center mb-2">🔥 Admin Login</h1>
        <p className="text-center text-white/80 mb-8">Access your dashboard</p>

        {/* ERROR MESSAGE */}
        {error && <p className="text-red-300 text-sm font-semibold mb-4">{error}</p>}

        {/* Email field */}
        <div className="mb-5">
          <label className="block text-sm mb-1">Email</label>
          <div className="flex items-center gap-2 bg-white/20 px-4 py-3 
          rounded-lg border border-white/30 focus-within:ring-2
           focus-within:ring-yellow-300">
            <UserIcon className="w-5 opacity-60" />
            <input
              type="email"
              placeholder="new@crackers.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent outline-none flex-1
               text-white placeholder-white/50"
            />
          </div>
        </div>

        {/* Password field */}
        <div className="mb-6">
          <label className="block text-sm mb-1">Password</label>
          <div className="flex items-center gap-2 bg-white/20 px-4 py-3 rounded-lg
           border border-white/30 focus-within:ring-2 focus-within:ring-yellow-300">
            <LockClosedIcon className="w-5 opacity-60" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent outline-none flex-1 
              text-white placeholder-white/50"
            />
            <button onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <EyeSlashIcon className="w-5 opacity-60" />
              ) : (
                <EyeIcon className="w-5 opacity-60" />
              )}
            </button>
          </div>
        </div>

        {/* Login Button */}
        <button 
          onClick={handleLogin} 
          className="w-full bg-gradient-to-r from-orange-500 to-yellow-400 py-1 
          rounded-lg text-black font-bold text-lg hover:brightness-110 transition
           cursor-pointer"
        >
          Login
        </button>

        {/* Footer */}
        <p className="text-center text-sm mt-6 opacity-80">
          © {new Date().getFullYear()} Crackers Admin — Secure Login
        </p>
      </div>
    </div>
  );
}

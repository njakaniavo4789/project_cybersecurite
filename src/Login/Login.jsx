import React, { useState } from 'react';
import { Eye, EyeOff, Apple } from 'lucide-react';
import { Link } from "react-router-dom";

<Link to="/" className="text-purple-400 hover:text-purple-300">
  Join Now
</Link>


export default function CosmicLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isHovering, setIsHovering] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black font-['Outfit',sans-serif]">
      {/* Deep space gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0514] to-[#0d0520]" />
     
      {/* Animated starfield background */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              width: Math.random() * 2.5 + 0.5 + 'px',
              height: Math.random() * 2.5 + 0.5 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 3 + 's',
              animationDuration: Math.random() * 2 + 2 + 's',
              opacity: Math.random() * 0.5 + 0.2
            }}
          />
        ))}
      </div>

      {/* Gradient orbs floating in background - darker and more dramatic */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-purple-600/20 to-pink-600/20 blur-[140px] animate-float" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-indigo-600/20 to-violet-600/20 blur-[140px] animate-float-delayed" />
      <div className="absolute top-[40%] left-[50%] w-[400px] h-[400px] rounded-full bg-gradient-to-br from-fuchsia-600/15 to-purple-600/15 blur-[130px] animate-float" />

      {/* Main planet sphere - upper right - more vibrant */}
      <div className="absolute top-[-15%] right-[-5%] w-[700px] h-[700px] rounded-full overflow-hidden animate-rotate-slow">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-500" />
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/30 to-white/50" />
        <div className="absolute top-[30%] left-[-10%] w-full h-[40%] bg-gradient-to-r from-transparent via-white/40 to-transparent blur-lg transform -rotate-12" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_70%)]" />
        {/* Glow effect around planet */}
        <div className="absolute inset-[-20%] bg-gradient-to-br from-violet-500/30 via-fuchsia-500/30 to-pink-500/30 blur-3xl -z-10" />
      </div>

      {/* Secondary smaller planet - bottom left - darker */}
      <div className="absolute bottom-[-10%] left-[-8%] w-[400px] h-[400px] rounded-full overflow-hidden animate-float opacity-40">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-600 to-violet-700 opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/10 to-white/20" />
      </div>

      {/* Main content container */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-12">
        <div
          className="w-full max-w-md transform transition-all duration-700 ease-out animate-slide-up"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Glass card - darker with more dramatic effects */}
          <div className={`relative backdrop-blur-xl bg-gradient-to-br from-black/40 to-black/20 rounded-3xl p-8 shadow-2xl border border-white/10 transition-all duration-500 ${isHovering ? 'shadow-[0_0_60px_rgba(168,85,247,0.5)] border-purple-500/30' : ''}`}>
            {/* Inner glow effect - more prominent */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-600/5 via-transparent to-fuchsia-600/5 pointer-events-none" />
           
            {/* Dark overlay for extra depth */}
            <div className="absolute inset-0 rounded-3xl bg-black/30 pointer-events-none" />
           
            {/* Content */}
            <div className="relative z-10">
              {/* Header */}
              <div className="mb-8 animate-fade-in">
                <h1 className="text-4xl font-bold text-white mb-2 tracking-tight drop-shadow-lg">
                  Sign In
                </h1>
                <p className="text-gray-400/90 text-sm font-light tracking-wide">
                  Keep it all together and you'll be fine
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email input */}
                <div className="animate-fade-in-delay-1">
                  <input
                    type="text"
                    placeholder="Email or Phone"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3.5 bg-black/40 border border-white/5 rounded-xl text-white placeholder-gray-500/70 focus:outline-none focus:ring-2 focus:ring-purple-500/60 focus:border-purple-500/60 focus:bg-black/50 transition-all duration-300 hover:bg-black/50 hover:border-white/10 backdrop-blur-sm"
                  />
                </div>

                {/* Password input */}
                <div className="relative animate-fade-in-delay-2">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3.5 pr-20 bg-black/40 border border-white/5 rounded-xl text-white placeholder-gray-500/70 focus:outline-none focus:ring-2 focus:ring-purple-500/60 focus:border-purple-500/60 focus:bg-black/50 transition-all duration-300 hover:bg-black/50 hover:border-white/10 backdrop-blur-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs text-purple-400 hover:text-purple-300 transition-colors duration-200"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <span className="absolute right-12 top-1/2 -translate-y-1/2 text-xs text-gray-500/80 font-light tracking-wide">
                    Show
                  </span>
                </div>

                {/* Forgot password */}
                <div className="animate-fade-in-delay-3">
                  <button
                    type="button"
                    className="text-sm text-gray-400/80 hover:text-white transition-colors duration-200 font-light"
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Sign in button */}
                <div className="animate-fade-in-delay-4">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Sign In
                  </button>
                </div>

                {/* Divider */}
                <div className="relative my-6 animate-fade-in-delay-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/5"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-transparent text-gray-500/80 font-light">or</span>
                  </div>
                </div>

                {/* Apple sign in */}
                <div className="animate-fade-in-delay-6">
                  <button
                    type="button"
                    className="w-full py-3.5 bg-black/40 hover:bg-black/60 border border-white/5 hover:border-white/10 text-white font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group backdrop-blur-sm"
                  >
                    <Apple size={20} className="group-hover:scale-110 transition-transform duration-200" />
                    Sign in with Apple
                  </button>
                </div>
              </form>

              {/* Footer */}
              <div className="mt-8 text-center animate-fade-in-delay-7">
                <p className="text-sm text-gray-500/80 font-light">
                  New to Atomz?{' '}
                  <button className="text-purple-400 hover:text-purple-300 transition-colors duration-200 font-normal">
                    Join Now
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom styles */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
       
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
       
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.05); }
          66% { transform: translate(-20px, 20px) scale(0.95); }
        }
       
        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(-30px, 30px) scale(1.05); }
          66% { transform: translate(20px, -20px) scale(0.95); }
        }
       
        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
       
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
       
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
       
        .animate-twinkle {
          animation: twinkle ease-in-out infinite;
        }
       
        .animate-float {
          animation: float 20s ease-in-out infinite;
        }
       
        .animate-float-delayed {
          animation: float-delayed 25s ease-in-out infinite;
        }
       
        .animate-rotate-slow {
          animation: rotate-slow 180s linear infinite;
        }
       
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
       
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
       
        .animate-fade-in-delay-1 {
          animation: fade-in 0.8s ease-out 0.1s backwards;
        }
       
        .animate-fade-in-delay-2 {
          animation: fade-in 0.8s ease-out 0.2s backwards;
        }
       
        .animate-fade-in-delay-3 {
          animation: fade-in 0.8s ease-out 0.3s backwards;
        }
       
        .animate-fade-in-delay-4 {
          animation: fade-in 0.8s ease-out 0.4s backwards;
        }
       
        .animate-fade-in-delay-5 {
          animation: fade-in 0.8s ease-out 0.5s backwards;
        }
       
        .animate-fade-in-delay-6 {
          animation: fade-in 0.8s ease-out 0.6s backwards;
        }
       
        .animate-fade-in-delay-7 {
          animation: fade-in 0.8s ease-out 0.7s backwards;
        }
      `}</style>
    </div>
  );
}
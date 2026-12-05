// src/pages/NotFoundPage.tsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Compass } from "lucide-react";
import animation from "../assets/404-animation.gif"; 

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#050706] text-white flex flex-col relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-emerald-500/6 blur-[140px] rounded-full pointer-events-none" />

      {/* Top-left Back Button */}
      <div className="p-6 relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>
      </div>

      {/* Center Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 relative z-10 -mt-16">
        
        {/* Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg mb-6"
        >
          <img
            src={animation}
            alt="Page Not Found"
            className="w-full h-auto object-contain"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-center max-w-md"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono uppercase tracking-widest mb-4">
            <Compass className="w-3 h-3" />
            <span>Error 404 — Route Not Found</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Lost in the Markets?
          </h1>
          <p className="text-sm text-zinc-400 mb-6 leading-relaxed">
            The page you're looking for doesn't exist, was moved, or is currently under maintenance. Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-colors shadow-lg shadow-emerald-500/20"
            >
              <Home className="w-3.5 h-3.5" />
              Back to Home
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-semibold text-white transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Bottom mono text */}
        <p className="mt-12 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          TradingPulse • Engine v2.4 • All Systems Operational
        </p>
      </div>
    </div>
  );
}
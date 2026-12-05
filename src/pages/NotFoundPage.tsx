// src/pages/NotFoundPage.tsx

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import animation from "../assets/404-animation.gif";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#050706] text-white flex flex-col items-center justify-center relative overflow-hidden px-4">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-emerald-500/6 blur-[140px] rounded-full pointer-events-none" />

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Animation */}
        <motion.div
          animate={{ opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 0.6, ease: "easeInOut" }}
          className="w-full max-w-sm mb-10"
        >
          <img
            src={animation}
            alt="404 Not Found"
            className="w-full h-55 object-contain"
          />
        </motion.div>

        {/* Glowing Back to Home Button */}
        <a
          href="/"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-black-200 hover:bg-black-100 text-white font-bold text-sm transition-all shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(16,185,129,0.6)]"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </a>
      </div>
    </div>
  );
}
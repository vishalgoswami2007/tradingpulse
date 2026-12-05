// src/pages/NotFoundPage.tsx

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import animationVideo from "../assets/no-data.mp4"; // <-- Video import

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white text-white flex flex-col items-center border-white/10 justify-center relative overflow-hidden px-4">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-emerald-500/6 blur-[140px] rounded-full pointer-events-none" />

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Video Animation (Loop + Muted + Autoplay) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm mb-10 rounded-2xl overflow-hidden"
        >
          <video
            src={animationVideo}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-contain "
          />
        </motion.div>

        {/* Glowing Back to Home Button */}
        <a
          href="/"
          className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm transition-all shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(16,185,129,0.6)]"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </a>
      </div>
    </div>
  );
}
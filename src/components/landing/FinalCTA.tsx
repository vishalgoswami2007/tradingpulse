// src/components/landing/FinalCTA.tsx

import { motion } from "framer-motion";
import { ArrowRight, Terminal, Sparkles, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export function FinalCTA() {
  return (
    <section className="relative bg-[#050706] py-24 px-4 md:px-6 text-white overflow-hidden border-t border-border">
      <div className="max-w-5xl mx-auto relative">
        
        {/* Outer Subtle Glow */}
        <div className="absolute -inset-1 bg-linear-to-r from-emerald-500/20 via-teal-500/10 to-emerald-500/20 rounded-4xl blur-2xl opacity-70 pointer-events-none" />

        {/* Main Premium CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[28px] bg-[#090D0B] border border-white/10 p-8 md:p-16 text-center overflow-hidden shadow-2xl"
        >
          {/* Top Center Emerald Spotlight */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-55 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none" />

          {/* Top Border Highlight Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-linear-to-r from-transparent via-emerald-400 to-transparent" />

          {/* Subtle Cyber Grid Background */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />

          {/* Content Wrapper */}
          <div className="relative z-10 max-w-2xl mx-auto">
            
            {/* Live Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>1,240+ ACTIVE TRADERS SCANNING LIVE</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15] mb-5">
              Stop Watching Charts. <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-teal-300 to-emerald-400">
                Start Catching Moves.
              </span>
            </h2>

            {/* Subtext */}
            <p className="text-zinc-400 text-base md:text-lg mb-9 leading-relaxed">
              Let our 24/7 algorithmic scanner monitor 500+ NSE stocks and crypto pairs while you focus only on high-probability setups.
            </p>

            {/* Dual Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              
              {/* Primary Shimmer CTA */}
              <Link to="/signup" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.35)] overflow-hidden"
                >
                  {/* Moving Light Sweep */}
                  <motion.span
                    className="absolute inset-0 w-1/2 h-full bg-linear-to-r from-transparent via-white/40 to-transparent -skew-x-12"
                    animate={{ x: ["-150%", "300%"] }}
                    transition={{
                      repeat: Infinity,
                      repeatDelay: 2.5,
                      duration: 1.2,
                      ease: "easeInOut",
                    }}
                  />
                  <Sparkles className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">Start 7-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>

              {/* Secondary Glass CTA */}
              <Link to="/live-terminal" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/4 hover:bg-white/8 border border-white/15 hover:border-white/25 text-white font-medium px-7 py-4 rounded-xl transition-all"
                >
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span>Launch Live Terminal</span>
                </motion.button>
              </Link>
            </div>

            {/* Bottom Micro-Assurances */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-400 font-mono">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                30-second Telegram setup
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Cancel anytime in 1 click
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
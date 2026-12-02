// src/components/landing/LiveTerminal.tsx

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ArrowRight, Activity } from "lucide-react";

const initialLogs = [
  { id: 1, time: "10:45:01", asset: "SCANNER_INIT", details: "Top 500 Assets Loaded.", status: "SYSTEM" },
  { id: 2, time: "10:45:03", asset: "BTC/USDT", details: "RSI: 52 | Vol: 1.1x", status: "NORMAL" },
  { id: 3, time: "10:45:05", asset: "NIFTY50", details: "RSI: 48 | Vol: 0.9x", status: "NORMAL" },
  { id: 4, time: "10:45:12", asset: "ETH/USDT", details: "RSI: 72 | Vol: 3.4x", status: "BREAKOUT" },
  { id: 5, time: "10:45:15", asset: "RELIANCE", details: "RSI: 62 | Vol: 2.1x", status: "WATCHING" },
];

const extraLogs = [
  { asset: "SOL/USDT", details: "RSI: 75 | Vol: 4.1x", status: "BREAKOUT" },
  { asset: "BANKNIFTY", details: "RSI: 55 | Vol: 1.3x", status: "NORMAL" },
  { asset: "HDFCBANK", details: "RSI: 66 | Vol: 2.4x", status: "WATCHING" },
  { asset: "XRP/USDT", details: "RSI: 49 | Vol: 0.8x", status: "NORMAL" },
];

export function LivePreview() {
  const [logs, setLogs] = useState(initialLogs);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextLog = {
        ...extraLogs[index % extraLogs.length],
        id: Date.now(),
        time: new Date().toTimeString().slice(0, 8),
      };
      setLogs((prev) => [...prev.slice(1), nextLog]);
      setIndex((prev) => prev + 1);
    }, 2200);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <section className="relative bg-[#050706] py-24 px-4 md:px-6 text-white overflow-hidden border-t border-border">
      
      {/* Ambient Emerald Glow */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-112.5 h-75 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>Live Terminal Preview</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.15]">
            See the Engine <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
              in Action.
            </span>
          </h2>

          <p className="text-zinc-400 text-base leading-relaxed">
            Don't just take our word for it. Take a look at our live terminal to see how we scan, filter, and deliver alerts in real-time. No signup required.
          </p>

          <div className="pt-2">
            <button className="group inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-6 py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
              <span>Open Full Terminal</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mini Metrics */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-xl font-bold text-white font-mono">500+</p>
              <p className="text-xs text-zinc-500">Assets Scanned / Sec</p>
            </div>
            <div>
              <p className="text-xl font-bold text-emerald-400 font-mono">&lt; 50ms</p>
              <p className="text-xs text-zinc-500">Telegram Alert Latency</p>
            </div>
          </div>
        </div>

        {/* Right Terminal Window */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-[#0A0E0C] border border-white/10 shadow-2xl shadow-black/80 overflow-hidden backdrop-blur-xl">
            
            {/* Terminal Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#111613] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-mono text-zinc-400">alerts.log — bash</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>LIVE FEED</span>
              </div>
            </div>

            {/* Terminal Logs Body */}
            <div className="p-5 font-mono text-xs sm:text-sm space-y-2.5 min-h-75 flex flex-col justify-end">
              <AnimatePresence initial={false}>
                {logs.map((log) => {
                  const isBreakout = log.status === "BREAKOUT";
                  const isWatching = log.status === "WATCHING";

                  return (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border transition-colors ${
                        isBreakout
                          ? "bg-emerald-500/15 border-emerald-500/40 text-white shadow-sm shadow-emerald-500/10"
                          : "bg-white/2 border-transparent text-zinc-300"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-zinc-500">{log.time}</span>
                        <span className="font-bold text-white">{log.asset}</span>
                        <span className="text-zinc-400 hidden sm:inline">{log.details}</span>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide ${
                          isBreakout
                            ? "bg-emerald-500 text-black animate-pulse"
                            : isWatching
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                            : "text-zinc-500"
                        }`}
                      >
                        {isBreakout ? "🚨 BREAKOUT" : log.status}
                      </span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {/* Blinking Prompt */}
              <div className="flex items-center gap-2 pt-2 text-zinc-500 text-xs">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                <span>Scanning NIFTY50 & Top Crypto pairs...</span>
                <span className="w-2 h-4 bg-emerald-400 animate-pulse inline-block" />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
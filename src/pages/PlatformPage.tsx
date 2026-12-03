// src/pages/PlatformPage.tsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Zap,
  Sliders,
  Send,
  Webhook,
  Layers,
  Clock,
  Check,
  X,
  ArrowRight,
  Database,
  BellRing,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const modules = [
  {
    icon: Layers,
    title: "Multi-Timeframe Engine",
    desc: "Combine 5m breakout triggers with 1H trend confirmation so you never trade against the dominant momentum.",
  },
  {
    icon: Zap,
    title: "Sub-50ms Alert Pipeline",
    desc: "Direct WebSocket market feeds process tick data in memory and push alerts to Telegram before candles even close.",
  },
  {
    icon: Sliders,
    title: "No-Code Rule Builder",
    desc: "Stack RSI, EMA crossovers, VWAP, and relative volume multipliers using simple dropdowns—zero PineScript required.",
  },
  {
    icon: Send,
    title: "Rich Telegram Formatting",
    desc: "Receive clean, structured alerts with entry price, RSI value, volume spike ratio, and instant TradingView chart links.",
  },
  {
    icon: Webhook,
    title: "Custom Webhook & JSON",
    desc: "Connect TradingPulse signals directly to your custom execution bots, Discord servers, or Algo platforms.",
  },
  {
    icon: Clock,
    title: "24/7 Cloud Watchdog",
    desc: "Your scanners run continuously on isolated cloud workers—even when your PC is off or you're away from screens.",
  },
];

const comparisonFeatures = [
  { feature: "Assets Scanned", manual: "1-2 charts", pulse: "500+ assets", manualCheck: false, pulseCheck: true },
  { feature: "Time Required", manual: "4-6 hours/day", pulse: "Zero (automated)", manualCheck: false, pulseCheck: true },
  { feature: "Missed Breakouts", manual: "Very High", pulse: "Near Zero", manualCheck: false, pulseCheck: true },
  { feature: "Emotional Bias", manual: "High", pulse: "Zero", manualCheck: false, pulseCheck: true },
  { feature: "Multi-Timeframe", manual: "Manual switching", pulse: "Parallel scanning", manualCheck: false, pulseCheck: true },
  { feature: "24/7 Monitoring", manual: "Impossible", pulse: "Cloud-based", manualCheck: false, pulseCheck: true },
];

export default function PlatformPage() {
  const [market, setMarket] = useState<"NIFTY 50" | "CRYPTO">("NIFTY 50");
  const [rsi, setRsi] = useState(70);
  const [volume, setVolume] = useState("3.0x");

  return (
    <div className="min-h-screen bg-[#050706] text-white">
      <Navbar />
      
      <main className="pt-28 pb-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto space-y-24">
          
          {/* 1. HERO & DATA PIPELINE */}
          <section className="text-center max-w-3xl mx-auto space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono uppercase tracking-wider"
            >
              Inside The Engine
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.12]"
            >
              Institutional Scanning. <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
                Built for Retail Speed.
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-base md:text-lg leading-relaxed"
            >
              Explore the architecture powering TradingPulse—from raw exchange WebSockets to instant Telegram breakout alerts in under 50 milliseconds.
            </motion.p>

            {/* Animated 3-Node Pipeline */}
            <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="p-5 rounded-2xl bg-[#0B0F0D] border border-white/10 flex items-center gap-3.5 text-left">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">STEP 01 • INGEST</p>
                  <p className="text-sm font-semibold text-white">NSE & Crypto Live Ticks</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0D1411] border border-emerald-500/40 flex items-center gap-3.5 text-left shadow-lg shadow-emerald-500/10">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-black flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-emerald-400">STEP 02 • COMPUTE (&lt;50ms)</p>
                  <p className="text-sm font-semibold text-white">RSI + Volume Filter Core</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0B0F0D] border border-white/10 flex items-center gap-3.5 text-left">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                  <BellRing className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-zinc-500">STEP 03 • DISPATCH</p>
                  <p className="text-sm font-semibold text-white">Instant Telegram / Webhook</p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. INTERACTIVE RULE BUILDER SANDBOX */}
          <section className="rounded-3xl bg-[#0A0E0C] border border-white/10 p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Interactive Sandbox</span>
                <h2 className="text-2xl md:text-3xl font-bold mt-1">Test How Rules Trigger Alerts</h2>
                <p className="text-sm text-zinc-400 mt-2">
                  Toggle parameters below to see the exact payload TradingPulse sends to your Telegram in real time.
                </p>
              </div>

              {/* Market Switch */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-400">SELECT MARKET</label>
                <div className="flex gap-3">
                  {(["NIFTY 50", "CRYPTO"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMarket(m)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold border transition-all ${
                        market === m
                          ? "bg-emerald-500 text-black border-emerald-500"
                          : "bg-white/3 text-zinc-400 border-white/10 hover:border-white/25"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* RSI Threshold */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-400">RSI (14) CROSSOVER</span>
                  <span className="text-emerald-400 font-bold">Above {rsi}</span>
                </div>
                <input
                  type="range"
                  min={55}
                  max={85}
                  value={rsi}
                  onChange={(e) => setRsi(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Volume Multiplier */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-400">VOLUME SPIKE MULTIPLIER</label>
                <div className="flex gap-2.5">
                  {["1.5x", "2.0x", "3.0x", "5.0x"].map((v) => (
                    <button
                      key={v}
                      onClick={() => setVolume(v)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-all ${
                        volume === v
                          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50"
                          : "bg-white/2 text-zinc-400 border-white/10"
                      }`}
                    >
                      {v} Avg
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Live Telegram Alert Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#060908] border border-emerald-500/30 p-6 font-mono text-xs space-y-4 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-emerald-400 font-semibold">TradingPulse Alert Bot</span>
                  </div>
                  <span className="text-zinc-500">Just now</span>
                </div>

                <div className="space-y-2 text-zinc-300 leading-relaxed">
                  <p className="text-sm font-bold text-white">
                    🚨 BREAKOUT DETECTED —{" "}
                    <span className="text-emerald-400">
                      {market === "NIFTY 50" ? "RELIANCE.NSE" : "SOL/USDT"}
                    </span>
                  </p>
                  <p>• <span className="text-zinc-500">Price:</span> {market === "NIFTY 50" ? "₹2,984.50 (+2.4%)" : "$184.20 (+4.8%)"}</p>
                  <p>• <span className="text-zinc-500">Trigger:</span> RSI(14) crossed <span className="text-emerald-400">{rsi}</span></p>
                  <p>• <span className="text-zinc-500">Volume Spike:</span> <span className="text-emerald-400">{volume}</span> above 20-SMA</p>
                  <p>• <span className="text-zinc-500">Timeframe:</span> 15m Intraday</p>
                </div>

                <div className="pt-2">
                  <span className="inline-block w-full text-center py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 cursor-pointer hover:bg-emerald-500/25 transition-colors">
                    📈 Open Instant Chart ↗
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 3. DEEP-DIVE CAPABILITIES GRID */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">6 Core Modules. One Engine.</h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                Everything you need to automate scanning and execution across Indian equities and global crypto.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((mod, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-[#0B0F0D] border border-white/10 hover:border-emerald-500/40 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                    <mod.icon size={22} />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{mod.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{mod.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 4. COMPARISON TABLE */}
          <section>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">TradingPulse vs. Manual Charting</h2>
              <p className="text-zinc-400 max-w-xl mx-auto">
                Stop wasting hours switching charts. Let the engine do the heavy lifting.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0E0C]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#0B0F0D]">
                    <th className="p-5 text-sm font-semibold text-zinc-400 font-mono uppercase">Feature</th>
                    <th className="p-5 text-sm font-semibold text-zinc-400 font-mono uppercase">Manual Charting</th>
                    <th className="p-5 text-sm font-semibold text-emerald-400 font-mono uppercase">TradingPulse</th>
                  </tr>
                </thead>
                <tbody>
                    {comparisonFeatures.map((row, i) => (
                        <tr key={i} className="border-b border-white/5 last:border-b-0 hover:bg-white/2 transition-colors">
                        <td className="p-5 text-sm text-white font-medium">{row.feature}</td>
                        
                        {/* Manual Column */}
                        <td className="p-5 text-sm text-zinc-400">
                            <div className="flex items-center gap-2">
                            <X className="w-4 h-4 text-rose-500 shrink-0" />
                            <span>{row.manual}</span>
                            </div>
                        </td>
                        
                        {/* TradingPulse Column */}
                        <td className="p-5 text-sm text-emerald-300">
                            <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{row.pulse}</span>
                            </div>
                        </td>
                        </tr>
                    ))}
                    </tbody>
              </table>
            </div>
          </section>

          {/* 5. BOTTOM CTA */}
          <section className="text-center pt-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to test the engine yourself?</h3>
            <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
              Watch live alerts firing on 500+ assets or start your 7-day free trial.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/live-terminal"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-colors"
              >
                Open Live Terminal <ArrowRight size={16} />
              </a>
              <a
                href="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/4 border border-white/15 text-white font-medium hover:bg-white/8 transition-colors"
              >
                View Plans & Access
              </a>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
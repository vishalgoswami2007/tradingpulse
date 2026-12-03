// src/pages/WallOfWinsPage.tsx

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Zap,
  Filter,
  Award,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

type MarketType = "ALL" | "NSE" | "CRYPTO";

interface WinSignal {
  id: string;
  symbol: string;
  market: "NSE" | "CRYPTO";
  strategy: string;
  triggerPrice: string;
  peakPrice: string;
  gainPercent: string;
  timeTaken: string;
  timestamp: string;
  rsi: number;
  volumeSpike: string;
  sparkline: string;
}

const verifiedWins: WinSignal[] = [
  {
    id: "1",
    symbol: "SOL/USDT",
    market: "CRYPTO",
    strategy: "RSI + 3.8x Volume Breakout",
    triggerPrice: "$184.20",
    peakPrice: "$197.45",
    gainPercent: "+7.19%",
    timeTaken: "38 mins",
    timestamp: "Triggered Today, 09:42 AM",
    rsi: 71,
    volumeSpike: "3.8x",
    sparkline: "M0,45 L25,42 L50,44 L75,38 L100,25 L130,18 L160,8 L200,4",
  },
  {
    id: "2",
    symbol: "TATAMOTORS",
    market: "NSE",
    strategy: "Opening Range Breakout + Vol",
    triggerPrice: "₹942.50",
    peakPrice: "₹981.00",
    gainPercent: "+4.08%",
    timeTaken: "1 hr 15m",
    timestamp: "Triggered Yesterday, 09:30 AM",
    rsi: 68,
    volumeSpike: "2.9x",
    sparkline: "M0,48 L30,45 L60,46 L90,34 L120,26 L160,15 L200,6",
  },
  {
    id: "3",
    symbol: "ETH/USDT",
    market: "CRYPTO",
    strategy: "Bullish Divergence + Whale Vol",
    triggerPrice: "$3,410.00",
    peakPrice: "$3,625.00",
    gainPercent: "+6.30%",
    timeTaken: "52 mins",
    timestamp: "Triggered 2 days ago",
    rsi: 74,
    volumeSpike: "4.2x",
    sparkline: "M0,44 L35,46 L70,40 L105,28 L145,14 L200,5",
  },
  {
    id: "4",
    symbol: "BANKNIFTY 52400 CE",
    market: "NSE",
    strategy: "Momentum Surge Scanner",
    triggerPrice: "₹310.00",
    peakPrice: "₹468.00",
    gainPercent: "+50.9%",
    timeTaken: "24 mins",
    timestamp: "Triggered 2 days ago",
    rsi: 76,
    volumeSpike: "5.1x",
    sparkline: "M0,48 L40,46 L80,42 L115,24 L155,10 L200,3",
  },
  {
    id: "5",
    symbol: "RELIANCE",
    market: "NSE",
    strategy: "200-EMA Reclaim + Vol Spike",
    triggerPrice: "₹2,985.00",
    peakPrice: "₹3,074.50",
    gainPercent: "+3.00%",
    timeTaken: "2 hrs 10m",
    timestamp: "Triggered 3 days ago",
    rsi: 65,
    volumeSpike: "2.4x",
    sparkline: "M0,46 L45,44 L85,39 L125,30 L165,18 L200,9",
  },
  {
    id: "6",
    symbol: "INJ/USDT",
    market: "CRYPTO",
    strategy: "Volatility Squeeze Breakout",
    triggerPrice: "$26.40",
    peakPrice: "$28.95",
    gainPercent: "+9.65%",
    timeTaken: "1 hr 05m",
    timestamp: "Triggered 4 days ago",
    rsi: 73,
    volumeSpike: "4.6x",
    sparkline: "M0,47 L30,47 L65,45 L100,30 L140,16 L200,4",
  },
];

const testimonials = [
  {
    name: "Rohan Verma",
    role: "NSE F&O Trader • Mumbai",
    quote:
      "I stopped staring at 15 charts all morning. TradingPulse pings my Telegram the exact second volume spikes on NIFTY 50 stocks.",
  },
  {
    name: "Aarav Mehta",
    role: "Crypto Swing Trader • Bengaluru",
    quote:
      "Caught the SOL and INJ breakouts before they trended on X. The sub-50ms latency makes a massive difference during volatile opens.",
  },
  {
    name: "Vikramaditya Singh",
    role: "Full-Time Intraday Trader • Delhi",
    quote:
      "Cleanest scanner I've used. No cluttered indicators—just pure RSI + Volume math delivered straight to my phone.",
  },
];

export default function WallOfWinsPage() {
  const [filter, setFilter] = useState<MarketType>("ALL");

  const filteredWins =
    filter === "ALL"
      ? verifiedWins
      : verifiedWins.filter((item) => item.market === filter);

  return (
    <div className="min-h-screen bg-[#050706] text-white">
      <Navbar />

      <main className="pt-28 pb-24 px-4 md:px-6 relative overflow-hidden">
        
        {/* Ambient Emerald Glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-162.5 h-70 bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Verified Signal Track Record</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Real Alerts.{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
                Measurable Moves.
              </span>
            </h1>
            <p className="text-zinc-400 text-base">
              Every card below represents an actual automated breakout alert dispatched by our scanner engine in real-time—before the major move happened.
            </p>
          </div>

          {/* 4 Key Performance Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {[
              { label: "30-Day Signal Accuracy", value: "84.2%", sub: "Verified >2% follow-through" },
              { label: "Avg. Breakout Move", value: "+5.8%", sub: "Within 2 hours of alert" },
              { label: "Breakouts Caught (30D)", value: "1,420+", sub: "Across NSE & Crypto" },
              { label: "Avg. Telegram Latency", value: "38ms", sub: "From candle close to ping" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10"
              >
                <p className="text-xs font-mono text-zinc-400 mb-1">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-bold font-mono text-emerald-400">
                  {stat.value}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Market Filter Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-sm text-zinc-400">
              <Filter className="w-4 h-4 text-emerald-400" />
              <span>Filter Verified Breakouts:</span>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#0B0F0D] border border-white/10">
              {(["ALL", "NSE", "CRYPTO"] as MarketType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                    filter === tab
                      ? "bg-emerald-500 text-black shadow"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab === "ALL" ? "All Markets" : tab === "NSE" ? "NSE / Stocks" : "Crypto Pairs"}
                </button>
              ))}
            </div>
          </div>

          {/* Verified Breakout Cards Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
          >
            <AnimatePresence>
              {filteredWins.map((win) => (
                <motion.div
                  layout
                  key={win.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group rounded-2xl bg-[#0A0E0C] border border-white/10 hover:border-emerald-500/40 p-6 flex flex-col justify-between transition-all shadow-lg hover:shadow-emerald-500/5"
                >
                  <div>
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-white font-mono">{win.symbol}</h3>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">
                            {win.market}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-400/90 mt-1 flex items-center gap-1">
                          <Zap className="w-3 h-3" />
                          {win.strategy}
                        </p>
                      </div>

                      <div className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-mono font-bold text-sm flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {win.gainPercent}
                      </div>
                    </div>

                    {/* Animated SVG Sparkline */}
                    <div className="my-5 p-3 rounded-xl bg-[#060907] border border-white/5 relative overflow-hidden">
                      <svg viewBox="0 0 200 55" className="w-full h-14 overflow-visible">
                        <defs>
                          <linearGradient id={`grad-${win.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d={`${win.sparkline} L200,55 L0,55 Z`} fill={`url(#grad-${win.id})`} />
                        <motion.path
                          d={win.sparkline}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                        />
                      </svg>
                    </div>

                    {/* Price Box */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-2.5 rounded-lg bg-white/2 border border-white/5">
                        <p className="text-[10px] text-zinc-500 font-mono mb-1">ALERT TRIGGER</p>
                        <p className="text-sm font-bold font-mono text-white">{win.triggerPrice}</p>
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                        <p className="text-[10px] text-emerald-400/80 font-mono mb-1">SUBSEQUENT PEAK</p>
                        <p className="text-sm font-bold font-mono text-emerald-400">{win.peakPrice}</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Metadata */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[11px] text-zinc-500 font-mono">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      In {win.timeTaken}
                    </span>
                    <span>RSI: {win.rsi} • Vol: {win.volumeSpike}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Community Traders Wall */}
          <section className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-4xl font-bold mb-3">Trusted by Active Traders</h2>
              <p className="text-zinc-400 text-sm">Real feedback from verified Pro members.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-[#0A0E0C] border border-white/10"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <span key={j} className="text-emerald-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed mb-6 italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-9 h-9 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-[11px] text-zinc-500">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Bottom CTA Strip */}
          <section className="rounded-3xl bg-linear-to-br from-[#0B120E] to-[#050706] border border-emerald-500/30 p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-100 h-37.5 bg-emerald-500/20 blur-[100px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold mb-4">Want the next breakout alert directly on your Telegram?</h2>
              <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
                Start your 7-day free trial in 30 seconds. No credit card required.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-emerald-500/25"
              >
                Start Free Trial <ArrowRight size={18} />
              </Link>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
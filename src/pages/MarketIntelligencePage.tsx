// src/pages/MarketIntelligencePage.tsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  TrendingUp,
  TrendingDown,
  Flame,
  Layers,
  ArrowUpRight,
  Clock,
  Radar,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

type MarketTab = "NSE" | "CRYPTO";

const sectorData = {
  NSE: [
    { name: "NIFTY IT", change: "+2.45%", volume: "2.8x", status: "STRONG_BUY" },
    { name: "NIFTY BANK", change: "+1.18%", volume: "1.9x", status: "BULLISH" },
    { name: "NIFTY PHARMA", change: "+1.64%", volume: "2.1x", status: "BULLISH" },
    { name: "NIFTY ENERGY", change: "+0.42%", volume: "1.1x", status: "NEUTRAL" },
    { name: "NIFTY AUTO", change: "-0.78%", volume: "1.4x", status: "BEARISH" },
    { name: "NIFTY METAL", change: "-1.35%", volume: "2.2x", status: "STRONG_SELL" },
  ],
  CRYPTO: [
    { name: "Layer-1 (SOL, SUI)", change: "+5.80%", volume: "3.9x", status: "STRONG_BUY" },
    { name: "AI & Compute Tokens", change: "+4.12%", volume: "3.2x", status: "STRONG_BUY" },
    { name: "DeFi Bluechips", change: "+1.95%", volume: "1.8x", status: "BULLISH" },
    { name: "Bitcoin Ecosystem", change: "+0.85%", volume: "1.3x", status: "NEUTRAL" },
    { name: "Gaming / Metaverse", change: "-1.10%", volume: "1.1x", status: "BEARISH" },
    { name: "Meme Index", change: "-2.40%", volume: "2.6x", status: "STRONG_SELL" },
  ],
};

const unusualVolume = [
  {
    symbol: "INFY",
    market: "NSE",
    price: "₹1,894.50",
    change: "+3.20%",
    volSpike: "4.4x Avg",
    rsi: 71,
    signal: "Institutional Accumulation",
  },
  {
    symbol: "SUI/USDT",
    market: "CRYPTO",
    price: "$3.82",
    change: "+8.45%",
    volSpike: "5.1x Avg",
    rsi: 74,
    signal: "Whale Spot Inflow",
  },
  {
    symbol: "HDFCBANK",
    market: "NSE",
    price: "₹1,742.00",
    change: "+1.55%",
    volSpike: "2.7x Avg",
    rsi: 64,
    signal: "Resistance Breakout",
  },
  {
    symbol: "RENDER/USDT",
    market: "CRYPTO",
    price: "$8.95",
    change: "+6.10%",
    volSpike: "3.8x Avg",
    rsi: 69,
    signal: "Momentum Expansion",
  },
];

const quantBriefs = [
  {
    tag: "OPTIONS FLOW",
    readTime: "3 min read",
    title: "NIFTY & BANKNIFTY Weekly OI Shift: Where Writers Are Trapped",
    summary: "Heavy Put writing at 24,500 combined with IV crush indicates strong intraday support levels heading into expiry.",
    date: "Updated 25 mins ago",
  },
  {
    tag: "ON-CHAIN & FUNDING",
    readTime: "4 min read",
    title: "Crypto Perpetual Funding Reset: Why Altcoins Are Primed for Squeeze",
    summary: "Open interest climbed 14% while funding rates stayed neutral—historically a precursor to sharp upside continuation.",
    date: "Updated 1 hr ago",
  },
  {
    tag: "ALGO RESEARCH",
    readTime: "5 min read",
    title: "Backtest Report: Combining 15-Min RSI Divergence with 2.5x Volume",
    summary: "Analyzing 1,200 historical breakouts across NSE F&O stocks shows a 28% reduction in false signals using volume filters.",
    date: "Updated Today",
  },
];

export default function MarketIntelligencePage() {
  const [activeMarket, setActiveMarket] = useState<MarketTab>("NSE");

  return (
    <div className="min-h-screen bg-[#050706] text-white">
      <Navbar />

      <main className="pt-28 pb-24 px-4 md:px-6 relative overflow-hidden">
        
        {/* Ambient Emerald Glow */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-175 h-75 bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          {/* Top Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 py-1 px-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-mono uppercase tracking-wider mb-4">
                <BrainCircuit className="w-3.5 h-3.5" />
                <span>Quant & Sentiment Engine</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                Market{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">
                  Intelligence.
                </span>
              </h1>
            </div>
            <p className="text-zinc-400 text-sm md:text-base max-w-md">
              Real-time sector rotation, institutional volume anomalies, and algorithmic market briefings—distilled into actionable data.
            </p>
          </div>

          {/* Row 1: Market Pulse & Macro Sentiment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
            
            {/* Sentiment Meter Card */}
            <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-zinc-400">MARKET SENTIMENT</span>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">GREED (72)</span>
              </div>
              <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden my-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "72%" }}
                  transition={{ duration: 1 }}
                  className="h-full bg-linear-to-r from-amber-400 via-emerald-400 to-emerald-500 rounded-full"
                />
              </div>
              <p className="text-[11px] text-zinc-500 mt-1">Risk-on momentum active across large-caps</p>
            </div>

            {/* India VIX */}
            <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10">
              <span className="text-xs font-mono text-zinc-400 block mb-2">INDIA VIX (VOLATILITY)</span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-bold font-mono text-white">13.42</span>
                <span className="text-xs font-mono text-emerald-400">-4.15% (Low Risk)</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-2">Favorable environment for trend breakouts</p>
            </div>

            {/* FII / DII Net Flow */}
            <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10">
              <span className="text-xs font-mono text-zinc-400 block mb-2">INSTITUTIONAL FLOW (24H)</span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-bold font-mono text-emerald-400">+₹2,840 Cr</span>
              </div>
              <p className="text-[11px] text-zinc-500 mt-2">Net buying in IT, Banking & Auto index futures</p>
            </div>

            {/* Active Scanner Heat */}
            <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10">
              <span className="text-xs font-mono text-zinc-400 block mb-2">BREAKOUT DENSITY</span>
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-bold font-mono text-white">68% Bullish</span>
                <Flame className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-[11px] text-zinc-500 mt-2">342 of 500 tracked assets trading above 20-EMA</p>
            </div>
          </div>

          {/* Row 2: Interactive Sector Momentum Heatmap */}
          <div className="mb-16 p-6 md:p-8 rounded-3xl bg-[#090D0B] border border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-bold">Sector Rotation Heatmap</h2>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-[#050706] border border-white/10">
                {(["NSE", "CRYPTO"] as MarketTab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveMarket(tab)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                      activeMarket === tab ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab === "NSE" ? "NSE Sectors" : "Crypto Narratives"}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sectorData[activeMarket].map((sector) => {
                const isPositive = sector.change.startsWith("+");
                const isStrongBuy = sector.status === "STRONG_BUY";

                return (
                  <motion.div
                    key={sector.name}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-5 rounded-2xl border transition-all ${
                      isStrongBuy
                        ? "bg-emerald-500/15 border-emerald-500/40"
                        : isPositive
                        ? "bg-emerald-500/6 border-emerald-500/20"
                        : "bg-rose-500/8 border-rose-500/25"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-white">{sector.name}</span>
                      <span className={`font-mono font-bold text-sm flex items-center gap-1 ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                        {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {sector.change}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-zinc-400 font-mono">Rel. Volume: {sector.volume}</span>
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">
                        {sector.status.replace("_", " ")}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Row 3: Unusual Volume & Whale Radar Table */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2.5">
                <Radar className="w-5 h-5 text-emerald-400" />
                <h2 className="text-xl font-bold">Unusual Volume Anomalies (Live Radar)</h2>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Auto-Updating
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0A0E0C]">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#0B0F0D]">
                    <th className="p-4 text-xs font-semibold text-zinc-400 font-mono uppercase">Asset</th>
                    <th className="p-4 text-xs font-semibold text-zinc-400 font-mono uppercase">Last Price</th>
                    <th className="p-4 text-xs font-semibold text-zinc-400 font-mono uppercase">24h Move</th>
                    <th className="p-4 text-xs font-semibold text-zinc-400 font-mono uppercase">Volume Spike</th>
                    <th className="p-4 text-xs font-semibold text-zinc-400 font-mono uppercase">RSI (14)</th>
                    <th className="p-4 text-xs font-semibold text-zinc-400 font-mono uppercase">Quant Tag</th>
                  </tr>
                </thead>
                <tbody>
                  {unusualVolume.map((row, i) => (
                    <tr key={i} className="border-b border-white/5 last:border-b-0 hover:bg-white/2 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-white font-mono">{row.symbol}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{row.market}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sm font-mono text-zinc-300">{row.price}</td>
                      <td className="p-4 text-sm font-mono font-bold text-emerald-400">{row.change}</td>
                      <td className="p-4">
                        <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {row.volSpike}
                        </span>
                      </td>
                      <td className="p-4 text-sm font-mono text-zinc-300">{row.rsi}</td>
                      <td className="p-4 text-xs text-zinc-400">{row.signal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Row 4: Quant Market Briefings */}
          <section className="mb-8">
            <div className="flex items-center gap-2.5 mb-6">
              <BrainCircuit className="w-5 h-5 text-emerald-400" />
              <h2 className="text-xl font-bold">Algorithmic Research & Notes</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quantBriefs.map((brief, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-6 rounded-2xl bg-[#0A0E0C] border border-white/10 hover:border-emerald-500/40 transition-colors cursor-pointer flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono uppercase px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {brief.tag}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {brief.readTime}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white mb-2 leading-snug group-hover:text-emerald-300 transition-colors">
                    {brief.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6 grow">
                    {brief.summary}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-[11px] text-zinc-500">{brief.date}</span>
                    <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Note <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
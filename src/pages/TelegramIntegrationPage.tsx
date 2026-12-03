import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  Send,
  Zap,
  ShieldCheck,
  Terminal,
  Bell,
  Check,
  Smartphone,
  Settings2,
} from "lucide-react";

export default function TelegramIntegrationPage() {
  const [username, setUsername] = useState("");
  const [simulating, setSimulating] = useState(false);
  const [simulated, setSimulated] = useState(false);

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    setSimulating(true);
    setSimulated(false);
    setTimeout(() => {
      setSimulating(false);
      setSimulated(true);
    }, 2000);
  };

  const features = [
    {
      icon: Settings2,
      title: "Custom Alert Templates",
      desc: "Choose between compact mobile views or detailed technical metrics based on your trading style.",
    },
    {
      icon: Send,
      title: "Private Group Routing",
      desc: "Forward signals directly to your own Telegram channels or community groups.",
    },
    {
      icon: Bell,
      title: "Smart Cooldown / Anti-Spam",
      desc: "Prevents duplicate pings for the same asset within a customizable timeframe.",
    },
    {
      icon: ShieldCheck,
      title: "Zero Broker Access",
      desc: "100% read-only market data. We never ask for broker API keys or trading permissions.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#040605] text-white pt-24 pb-20">
       
      {/* Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-emerald-500/5 blur-[120px] rounded-full" />
       <Navbar/>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          {/* Left Text */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-emerald-300 mb-6">
              <Zap className="w-3.5 h-3.5" />
              Instant Mobile Dispatch • 35ms Latency
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1] mb-6">
              Market Breakouts, <br />
              <span className="bg-linear-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Delivered Straight to Telegram.
              </span>
            </h1>
            <p className="text-white/50 text-lg mb-8 max-w-lg leading-relaxed">
              Stop staring at screens. Let our sub-50ms quant engine scan 500+ NSE & Crypto assets 24/7 and ping your phone the moment a high-probability setup triggers.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://t.me/TradingPulseBot"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 px-6 py-3 text-sm font-semibold text-[#040605] transition hover:opacity-90"
              >
                Connect @TradingPulseBot
                <Send className="w-4 h-4" />
              </a>
              <span className="text-xs font-mono text-white/40">Zero setup cost</span>
            </div>
          </div>

          {/* Right Mockup - Telegram Chat UI */}
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/10 blur-[80px] rounded-full" />
            <div className="relative rounded-2xl border border-white/10 bg-[#090D0B] shadow-2xl overflow-hidden">
              {/* Chat Header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-[#050706]">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <Send className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold flex items-center gap-1">
                    TradingPulse Bot <Check className="w-3 h-3 text-emerald-400" />
                  </div>
                  <div className="text-[10px] text-emerald-400 font-mono">bot • online</div>
                </div>
              </div>
              {/* Chat Messages */}
              <div className="p-4 space-y-4 font-mono text-sm max-h-100 overflow-y-auto scrollbar-hide bg-[#070A09]">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-[#0A0E0C] border border-white/10 rounded-xl rounded-tl-none p-3 max-w-[90%]"
                >
                  <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
                    🚨 BREAKOUT DETECTED
                  </div>
                  <div className="text-white space-y-0.5 text-[13px]">
                    <div><span className="text-white/40">Asset:</span> TATAMOTORS (NSE)</div>
                    <div><span className="text-white/40">Price:</span> ₹968.50</div>
                    <div><span className="text-white/40">RSI:</span> 71.2 <span className="text-white/40">| Vol:</span> 3.1x</div>
                    <div><span className="text-white/40">TF:</span> 15m</div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 text-[11px] bg-white/5 hover:bg-white/10 border border-white/10 rounded-md py-1.5 transition text-center">
                      View on Chart
                    </button>
                    <button className="flex-1 text-[11px] bg-white/5 hover:bg-white/10 border border-white/10 rounded-md py-1.5 transition text-center">
                      Mute 1h
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-[#0A0E0C] border border-white/10 rounded-xl rounded-tl-none p-3 max-w-[90%]"
                >
                  <div className="flex items-center gap-2 text-amber-400 font-bold mb-1">
                    ⚡ VOLUME SPIKE
                  </div>
                  <div className="text-white space-y-0.5 text-[13px]">
                    <div><span className="text-white/40">Asset:</span> BTC/USDT (BINANCE)</div>
                    <div><span className="text-white/40">Price:</span> $67,842.10</div>
                    <div><span className="text-white/40">RSI:</span> 76.5 <span className="text-white/40">| Vol:</span> 4.2x</div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Simulator */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold mb-2">Test the dispatch speed</h2>
            <p className="text-white/50 text-sm">Enter your Telegram handle to trigger a simulated live alert.</p>
          </div>
          
          <div className="max-w-2xl mx-auto rounded-2xl border border-white/10 bg-[#090D0B] p-6 sm:p-8">
            <form onSubmit={handleSimulate} className="flex gap-3 mb-8">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 font-mono">@</span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/^@/, ""))}
                  placeholder="yourhandle"
                  className="w-full bg-[#070A09] border border-white/10 rounded-lg pl-8 pr-3 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-emerald-500/50"
                />
              </div>
              <button
                type="submit"
                disabled={simulating || !username.trim()}
                className="rounded-lg bg-emerald-500 px-5 text-sm font-semibold text-[#040605] hover:bg-emerald-400 disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                {simulating ? "Dispatching..." : "Send Sample Alert"}
              </button>
            </form>

            {/* Pipeline Animation */}
            <div className="flex items-center justify-between font-mono text-xs">
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-white/40">Quant Engine</span>
              </div>
              
              <div className="flex-1 h-px bg-white/10 relative mx-2">
                {simulating && (
                  <motion.div
                    initial={{ left: "0%" }}
                    animate={{ left: "100%" }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981]"
                  />
                )}
                {simulated && <div className="absolute inset-0 bg-emerald-500/50" />}
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <Send className="w-4 h-4 text-white/60" />
                </div>
                <span className="text-white/40">Telegram API</span>
              </div>

              <div className="flex-1 h-px bg-white/10 relative mx-2">
                {simulated && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    className="absolute inset-0 bg-emerald-500/50 origin-left"
                  />
                )}
              </div>

              <div className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors ${simulated ? "bg-emerald-500/20 border-emerald-500/50" : "bg-white/5 border-white/10"}`}>
                  <Smartphone className={`w-4 h-4 ${simulated ? "text-emerald-400" : "text-white/60"}`} />
                </div>
                <span className={simulated ? "text-emerald-400" : "text-white/40"}>@{username || "you"}</span>
              </div>
            </div>

            {/* Success Message */}
            <AnimatePresence>
              {simulated && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 text-center text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 py-2 rounded-lg"
                >
                  ✓ Payload delivered in 34ms
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 3-Step Setup */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-3">Live in 30 seconds</h2>
            <p className="text-white/50">No coding, no complex API keys. Just connect and trade.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Launch Bot", desc: "Open Telegram and search for @TradingPulseBot. Hit Start." },
              { step: "02", title: "Link Pairing Code", desc: "Enter the 6-digit code shown in your TradingPulse dashboard." },
              { step: "03", title: "Configure Filters", desc: "Set your watchlists, timeframes, and quiet hours directly in the bot." },
            ].map((item, i) => (
              <div key={i} className="relative p-6 rounded-2xl border border-white/10 bg-[#090D0B]">
                <div className="text-4xl font-mono font-bold text-emerald-500/20 mb-4">{item.step}</div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold mb-3">Built for serious execution</h2>
            <p className="text-white/50">Everything you need to stay ahead of the market.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl border border-white/10 bg-[#090D0B] flex gap-4 hover:border-emerald-500/30 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <f.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{f.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
       <Footer/>
    </div>
  );
}
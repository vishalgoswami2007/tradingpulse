// src/pages/Dashboard/Overview.tsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bell,
  TrendingUp,
  Activity,
  Pause,
  Play,
  Plus,
  Radio,
  Zap,
  Send,
  Cpu,
  Sliders,
} from "lucide-react";

interface AlertItem {
  id: string;
  symbol: string;
  market: "NSE" | "CRYPTO";
  strategy: string;
  triggerPrice: string;
  moveSinceAlert: string;
  rsi: number;
  volume: string;
  time: string;
  isNew?: boolean;
}

const recentAlerts: AlertItem[] = [
  { id: "1", symbol: "SOL/USDT", market: "CRYPTO", strategy: "RSI + Volume Surge", triggerPrice: "$194.20", moveSinceAlert: "+7.19%", rsi: 74, volume: "3.9x", time: "2m ago", isNew: true },
  { id: "2", symbol: "TATAMOTORS", market: "NSE", strategy: "15m ORB Breakout", triggerPrice: "₹968.50", moveSinceAlert: "+3.42%", rsi: 71, volume: "3.1x", time: "14m ago" },
  { id: "3", symbol: "BANKNIFTY 52600 CE", market: "NSE", strategy: "Momentum Spike", triggerPrice: "₹340.00", moveSinceAlert: "+28.5%", rsi: 76, volume: "4.6x", time: "29m ago" },
  { id: "4", symbol: "ETH/USDT", market: "CRYPTO", strategy: "Bullish Divergence", triggerPrice: "$3,580.00", moveSinceAlert: "+4.15%", rsi: 69, volume: "2.8x", time: "41m ago" },
  { id: "5", symbol: "INFY", market: "NSE", strategy: "200-EMA Reclaim", triggerPrice: "₹1,894.50", moveSinceAlert: "+2.10%", rsi: 66, volume: "2.4x", time: "1h ago" },
];

export default function Overview() {
  const [engineActive, setEngineActive] = useState(true);
  const [feedFilter, setFeedFilter] = useState<"ALL" | "NSE" | "CRYPTO">("ALL");
  const [rules, setRules] = useState([
    { id: "r1", name: "NIFTY 50 High-Vol Breakout", timeframe: "15m", active: true },
    { id: "r2", name: "Crypto USDT Momentum (RSI > 70)", timeframe: "15m", active: true },
    { id: "r3", name: "BANKNIFTY Opening Range Surge", timeframe: "5m", active: false },
  ]);

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  };

  const filteredAlerts = feedFilter === "ALL" ? recentAlerts : recentAlerts.filter((a) => a.market === feedFilter);

  return (
    <div className="space-y-6 text-white">
      
      {/* 1. Live Market Telemetry Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#080C0A] border border-white/8 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500">NIFTY 50</span>
            <span className="text-white font-semibold">24,680.40</span>
            <span className="text-emerald-400">+0.85%</span>
          </div>
          <span className="text-zinc-800 hidden sm:inline">|</span>
          <div className="flex items-center gap-2">
            <span className="text-zinc-500">BANKNIFTY</span>
            <span className="text-white font-semibold">52,640.00</span>
            <span className="text-emerald-400">+1.12%</span>
          </div>
          <span className="text-zinc-800 hidden md:inline">|</span>
          <div className="hidden md:flex items-center gap-2">
            <span className="text-zinc-500">BTC/USDT</span>
            <span className="text-white font-semibold">$96,420</span>
            <span className="text-emerald-400">+2.10%</span>
          </div>
          <span className="text-zinc-800 hidden xl:inline">|</span>
          <div className="hidden xl:flex items-center gap-2">
            <span className="text-zinc-500">INDIA VIX</span>
            <span className="text-zinc-300">13.42</span>
          </div>
        </div>

        <button
          onClick={() => setEngineActive(!engineActive)}
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-[11px] font-semibold transition-all ${
            engineActive ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-amber-500/10 border-amber-500/30 text-amber-400"
          }`}
        >
          <span className={`w-2 h-2 rounded-full ${engineActive ? "bg-emerald-400 animate-ping" : "bg-amber-400"}`} />
          <span>{engineActive ? "SCANNER RUNNING" : "SCANNER PAUSED"}</span>
          {engineActive ? <Pause className="w-3 h-3 ml-1" /> : <Play className="w-3 h-3 ml-1" />}
        </button>
      </div>

      {/* 2. Command Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Command Center</h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-mono">Session ID: TP-8842 • Monitoring 15 Watchlist Assets across NSE & Crypto</p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link to="/dashboard/watchlist" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/4 hover:bg-white/8 border border-white/10 text-xs font-medium text-zinc-200 transition-colors">
            <Plus className="w-3.5 h-3.5 text-emerald-400" /> <span>Add Symbol</span>
          </Link>
          <Link to="/dashboard/scanner" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-all shadow-lg shadow-emerald-500/20">
            <Radio className="w-3.5 h-3.5" /> <span>Open Live Scanner</span>
          </Link>
        </div>
      </div>

      {/* 3. High-Density 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/15 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase text-zinc-400">Signals Dispatched (24h)</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400"><Bell className="w-3.5 h-3.5" /></div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold font-mono text-white">24</span>
            <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">+33% vs avg</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>NSE: 14 alerts</span><span>Crypto: 10 alerts</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/15 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase text-zinc-400">30D Follow-Through Rate</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400"><TrendingUp className="w-3.5 h-3.5" /></div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold font-mono text-emerald-400">84.2%</span>
            <span className="text-[11px] font-mono text-zinc-400">Avg +5.8% move</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Target &gt;2% hit</span><span className="text-zinc-300">128 / 152 wins</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/15 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase text-zinc-400">Active Watchlist Slots</span>
            <div className="w-7 h-7 rounded-lg bg-white/4 border border-white/10 flex items-center justify-center text-zinc-300"><Activity className="w-3.5 h-3.5 text-emerald-400" /></div>
          </div>
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-1 font-mono"><span className="text-2xl font-bold text-white">15</span><span className="text-xs text-zinc-500">/ 50 Pro</span></div>
            <span className="text-[11px] font-mono text-zinc-400">30% utilized</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/5">
            <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden"><div className="w-[30%] h-full bg-emerald-500 rounded-full" /></div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10 hover:border-white/15 transition-colors">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-mono uppercase text-zinc-400">Webhook & Bot Latency</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400"><Cpu className="w-3.5 h-3.5" /></div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold font-mono text-white">34ms</span>
            <span className="text-[11px] font-mono text-emerald-400">99.98% Uptime</span>
          </div>
          <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span>Node: ap-south-1</span><span className="flex items-center gap-1 text-emerald-400"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Healthy</span>
          </div>
        </div>
      </div>

      {/* 4. Main Grid: 8 Cols Table + 4 Cols Controls */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* LEFT: Signal Table (8 cols) */}
        <div className="xl:col-span-8 rounded-2xl bg-[#090D0B] border border-white/10 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <h3 className="font-bold text-sm">Recent Triggered Breakouts</h3>
            </div>
            <div className="inline-flex p-1 rounded-lg bg-[#050706] border border-white/10">
              {(["ALL", "NSE", "CRYPTO"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFeedFilter(tab)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${feedFilter === tab ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto grow">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B0F0D] border-b border-white/10">
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Instrument</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Trigger</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Post-Alert Move</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">RSI / Vol</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Dispatched</th>
                </tr>
              </thead>
              <tbody>
                {filteredAlerts.map((item) => (
                  <tr key={item.id} className={`border-b border-white/5 hover:bg-white/2 transition-colors ${item.isNew ? "bg-emerald-500/3" : ""}`}>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs font-mono text-white">{item.symbol}</span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{item.market}</span>
                        {item.isNew && <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 animate-pulse">NEW</span>}
                      </div>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{item.strategy}</p>
                    </td>
                    <td className="p-3 text-xs font-mono text-zinc-300 text-right">{item.triggerPrice}</td>
                    <td className="p-3 text-xs font-mono font-bold text-emerald-400 text-right">{item.moveSinceAlert}</td>
                    <td className="p-3 text-[11px] font-mono text-center text-zinc-400">
                      <span className="text-emerald-400">{item.rsi}</span> / <span className="text-emerald-400">{item.volume}</span>
                    </td>
                    <td className="p-3 text-[11px] font-mono text-zinc-500 text-right">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT: Rules + Telegram (4 cols) */}
        <div className="xl:col-span-4 space-y-4">
          
          {/* Active Rules Card */}
          <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold flex items-center gap-2"><Sliders className="w-4 h-4 text-emerald-400" /> Active Scanner Rules</h3>
              <Link to="/dashboard/settings" className="text-[10px] font-mono text-zinc-400 hover:text-emerald-400">Configure</Link>
            </div>
            <div className="space-y-3">
              {rules.map((rule) => (
                <div key={rule.id} className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-[#050706] border border-white/5">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{rule.name}</p>
                    <p className="text-[10px] text-zinc-500 font-mono">Timeframe: {rule.timeframe} • Auto-Telegram</p>
                  </div>
                  <button
                    onClick={() => toggleRule(rule.id)}
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors shrink-0 ${rule.active ? "bg-emerald-500" : "bg-zinc-700"}`}
                  >
                    <motion.div
                      layout
                      className="w-4 h-4 rounded-full bg-black shadow"
                      animate={{ x: rule.active ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Telegram Bot Card */}
          <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold flex items-center gap-2"><Send className="w-4 h-4 text-emerald-400" /> Telegram Webhook</h3>
              <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> CONNECTED
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-zinc-500">Target Handle:</span>
                <span className="text-white">@vishal_goswami</span>
              </div>
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-zinc-500">Quiet Hours:</span>
                <span className="text-zinc-300">Off (24/7 Active)</span>
              </div>
            </div>
            <Link to="/dashboard/settings" className="mt-4 block w-full text-center py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors">
              Manage Integration
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
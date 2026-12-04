// src/pages/Dashboard/Overview.tsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BellRing,
  Activity,
  Target,
  Clock,
  ArrowRight,
  Zap,
  TrendingUp,
} from "lucide-react";
import { KPICard } from "./components/KPICard";
import { AlertCard } from "./components/AlertCard";

const initialAlerts = [
  { id: 1, symbol: "SOL/USDT", market: "CRYPTO", strategy: "RSI + Volume Breakout", price: "$194.20", change: "+7.19%", time: "Just now", isBreakout: true, rsi: 74, volumeSpike: "3.9x" },
  { id: 2, symbol: "TATAMOTORS", market: "NSE", strategy: "Opening Range Breakout", price: "₹968.50", change: "+3.42%", time: "2 min ago", isBreakout: true, rsi: 71, volumeSpike: "3.1x" },
  { id: 3, symbol: "ETH/USDT", market: "CRYPTO", strategy: "Bullish Divergence", price: "$3,580.00", change: "+4.15%", time: "5 min ago", isBreakout: false, rsi: 69, volumeSpike: "2.8x" },
  { id: 4, symbol: "INFY", market: "NSE", strategy: "Momentum Surge", price: "₹1,898.00", change: "+3.10%", time: "8 min ago", isBreakout: true, rsi: 72, volumeSpike: "3.6x" },
  { id: 5, symbol: "RELIANCE", market: "NSE", strategy: "200-EMA Reclaim", price: "₹3,042.10", change: "+1.85%", time: "12 min ago", isBreakout: false, rsi: 63, volumeSpike: "2.1x" },
];

export default function Overview() {
  const [alerts] = useState(initialAlerts);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Welcome back, Vishal 👋</h2>
          <p className="text-sm text-zinc-400 mt-1">Here's what's happening in your scanner today.</p>
        </div>
        <Link
          to="/dashboard/scanner"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors shadow-lg shadow-emerald-500/20"
        >
          Open Live Scanner <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="TOTAL ALERTS TODAY"
          value="24"
          subtext="+8 from yesterday"
          icon={BellRing}
          trend="up"
        />
        <KPICard
          title="ACTIVE WATCHLIST"
          value="15"
          subtext="Stocks & Crypto"
          icon={Target}
          trend="neutral"
        />
        <KPICard
          title="BOT UPTIME"
          value="99.98%"
          subtext="Last 30 days"
          icon={Activity}
          trend="up"
        />
        <KPICard
          title="AVG. DELIVERY LATENCY"
          value="38ms"
          subtext="Telegram alerts"
          icon={Clock}
          trend="neutral"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Live Alerts Feed (2 cols) */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-[#0A0E0C] border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Live Alerts Feed</h3>
            </div>
            <Link to="/dashboard/history" className="text-xs font-mono text-zinc-400 hover:text-emerald-400 transition-colors flex items-center gap-1">
              View all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <AlertCard {...alert} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Sidebar (1 col) */}
        <div className="space-y-6">
          
          {/* Quick Stats Card */}
          <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10">
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              30-Day Performance
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-zinc-400">Signal Accuracy</span>
                  <span className="text-emerald-400 font-bold">84.2%</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "84.2%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-zinc-400">Avg. Breakout Move</span>
                  <span className="text-emerald-400 font-bold">+5.8%</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "58%" }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs font-mono mb-1.5">
                  <span className="text-zinc-400">Breakouts Caught</span>
                  <span className="text-emerald-400 font-bold">1,420+</span>
                </div>
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: "92%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Telegram Status Card */}
          <div className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10">
            <h3 className="text-sm font-bold text-white mb-3">Telegram Bot</h3>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-xs font-mono text-emerald-400">Connected & Active</span>
            </div>
            <p className="text-[11px] text-zinc-500 mb-4 font-mono">@vishal_trader • Last ping 2 min ago</p>
            <Link
              to="/dashboard/settings"
              className="block w-full text-center py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors"
            >
              Manage Connection
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
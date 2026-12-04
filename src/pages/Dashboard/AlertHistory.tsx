// src/pages/Dashboard/AlertHistory.tsx

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  History,
  Search,
  Filter,
  Download,
  Calendar,
  TrendingUp,
  TrendingDown,
  Zap,
  CheckCircle2,
  XCircle,
} from "lucide-react";

interface AlertRecord {
  id: string;
  symbol: string;
  market: "NSE" | "CRYPTO";
  strategy: string;
  triggerPrice: string;
  peakPrice: string;
  gainPercent: string;
  timeTaken: string;
  date: string;
  status: "WIN" | "LOSS" | "OPEN";
  rsi: number;
  volumeSpike: string;
}

const alertHistory: AlertRecord[] = [
  { id: "1", symbol: "SOL/USDT", market: "CRYPTO", strategy: "RSI + Volume Breakout", triggerPrice: "$184.20", peakPrice: "$197.45", gainPercent: "+7.19%", timeTaken: "38 mins", date: "2026-12-04", status: "WIN", rsi: 71, volumeSpike: "3.8x" },
  { id: "2", symbol: "TATAMOTORS", market: "NSE", strategy: "Opening Range Breakout", triggerPrice: "₹942.50", peakPrice: "₹981.00", gainPercent: "+4.08%", timeTaken: "1h 15m", date: "2026-12-04", status: "WIN", rsi: 68, volumeSpike: "2.9x" },
  { id: "3", symbol: "ETH/USDT", market: "CRYPTO", strategy: "Bullish Divergence", triggerPrice: "$3,410.00", peakPrice: "$3,625.00", gainPercent: "+6.30%", timeTaken: "52 mins", date: "2026-12-03", status: "WIN", rsi: 74, volumeSpike: "4.2x" },
  { id: "4", symbol: "BANKNIFTY 52400 CE", market: "NSE", strategy: "Momentum Surge", triggerPrice: "₹310.00", peakPrice: "₹468.00", gainPercent: "+50.9%", timeTaken: "24 mins", date: "2026-12-03", status: "WIN", rsi: 76, volumeSpike: "5.1x" },
  { id: "5", symbol: "RELIANCE", market: "NSE", strategy: "200-EMA Reclaim", triggerPrice: "₹2,985.00", peakPrice: "₹3,074.50", gainPercent: "+3.00%", timeTaken: "2h 10m", date: "2026-12-02", status: "WIN", rsi: 65, volumeSpike: "2.4x" },
  { id: "6", symbol: "INJ/USDT", market: "CRYPTO", strategy: "Volatility Squeeze", triggerPrice: "$26.40", peakPrice: "$28.95", gainPercent: "+9.65%", timeTaken: "1h 05m", date: "2026-12-02", status: "WIN", rsi: 73, volumeSpike: "4.6x" },
  { id: "7", symbol: "HDFCBANK", market: "NSE", strategy: "Resistance Breakout", triggerPrice: "₹1,742.00", peakPrice: "₹1,728.00", gainPercent: "-0.80%", timeTaken: "3h 20m", date: "2026-12-01", status: "LOSS", rsi: 58, volumeSpike: "2.1x" },
  { id: "8", symbol: "BTC/USDT", market: "CRYPTO", strategy: "Volume Spike", triggerPrice: "$96,420.00", peakPrice: "$97,100.00", gainPercent: "+0.70%", timeTaken: "45 mins", date: "2026-12-01", status: "OPEN", rsi: 62, volumeSpike: "1.9x" },
  { id: "9", symbol: "INFY", market: "NSE", strategy: "Momentum Surge", triggerPrice: "₹1,898.00", peakPrice: "₹1,945.00", gainPercent: "+2.47%", timeTaken: "1h 40m", date: "2026-11-30", status: "WIN", rsi: 69, volumeSpike: "3.2x" },
  { id: "10", symbol: "SUI/USDT", market: "CRYPTO", strategy: "Whale Accumulation", triggerPrice: "$3.88", peakPrice: "$4.15", gainPercent: "+6.96%", timeTaken: "2h 15m", date: "2026-11-30", status: "WIN", rsi: 77, volumeSpike: "4.5x" },
];

type DateFilter = "ALL" | "TODAY" | "WEEK" | "MONTH";
type StatusFilter = "ALL" | "WIN" | "LOSS" | "OPEN";

export default function AlertHistory() {
  const [dateFilter, setDateFilter] = useState<DateFilter>("ALL");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const [marketFilter, setMarketFilter] = useState<"ALL" | "NSE" | "CRYPTO">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRecords = useMemo(() => {
    const now = new Date();
    return alertHistory.filter((record) => {
      const recordDate = new Date(record.date);
      const diffDays = Math.floor((now.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24));

      if (dateFilter === "TODAY" && diffDays > 0) return false;
      if (dateFilter === "WEEK" && diffDays > 7) return false;
      if (dateFilter === "MONTH" && diffDays > 30) return false;

      if (statusFilter !== "ALL" && record.status !== statusFilter) return false;
      if (marketFilter !== "ALL" && record.market !== marketFilter) return false;
      if (searchQuery.trim() && !record.symbol.toLowerCase().includes(searchQuery.toLowerCase())) return false;

      return true;
    });
  }, [dateFilter, statusFilter, marketFilter, searchQuery]);

  // Stats
  const totalTrades = filteredRecords.length;
  const wins = filteredRecords.filter(r => r.status === "WIN").length;
  const winRate = totalTrades > 0 ? ((wins / totalTrades) * 100).toFixed(1) : "0.0";
  const totalGain = filteredRecords
    .filter(r => r.status === "WIN")
    .reduce((sum, r) => sum + parseFloat(r.gainPercent), 0)
    .toFixed(1);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "WIN":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold">
            <CheckCircle2 className="w-3 h-3" /> WIN
          </span>
        );
      case "LOSS":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-rose-400 text-[10px] font-mono font-bold">
            <XCircle className="w-3 h-3" /> LOSS
          </span>
        );
      case "OPEN":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-mono font-bold">
            ● OPEN
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Alert History</h2>
          <p className="text-sm text-zinc-400 mt-1">Track every breakout signal your scanner has dispatched.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/1 border border-white/10 text-xs font-semibold transition-colors">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Signals", value: totalTrades.toString(), color: "text-white" },
          { label: "Win Rate", value: `${winRate}%`, color: "text-emerald-400" },
          { label: "Total Gain", value: `+${totalGain}%`, color: "text-emerald-400" },
          { label: "Active Now", value: filteredRecords.filter(r => r.status === "OPEN").length.toString(), color: "text-amber-400" },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-xl bg-[#0A0E0C] border border-white/10">
            <p className="text-[10px] font-mono text-zinc-400 mb-1 uppercase">{stat.label}</p>
            <p className={`text-2xl font-bold font-mono ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="p-4 rounded-2xl bg-[#0A0E0C] border border-white/10 space-y-4">
        
        {/* Date Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span className="font-mono uppercase">Date Range:</span>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-[#050706] border border-white/10">
            {(["ALL", "TODAY", "WEEK", "MONTH"] as DateFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setDateFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-all ${dateFilter === f ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}
              >
                {f === "ALL" ? "All Time" : f === "TODAY" ? "Today" : f === "WEEK" ? "7 Days" : "30 Days"}
              </button>
            ))}
          </div>
        </div>

        {/* Status & Market Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <Filter className="w-4 h-4 text-emerald-400" />
            <span className="font-mono uppercase">Status:</span>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-[#050706] border border-white/10">
            {(["ALL", "WIN", "LOSS", "OPEN"] as StatusFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-all ${statusFilter === f ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[#050706] border border-white/10">
            {(["ALL", "NSE", "CRYPTO"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setMarketFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition-all ${marketFilter === f ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative ml-auto">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search symbol..."
              className="bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-lg pl-8 pr-3 py-1.5 text-xs font-mono text-white placeholder:text-zinc-600 focus:outline-none w-48"
            />
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="rounded-2xl bg-[#0A0E0C] border border-white/10 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-sm">Signal History</h3>
            <span className="text-[10px] font-mono text-zinc-500">({filteredRecords.length} results)</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B0F0D] border-b border-white/10">
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Symbol</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Strategy</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Trigger</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Peak</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Gain</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Status</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Date</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-12 text-center text-sm text-zinc-500">
                      No alerts found matching your filters.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => {
                    const isPositive = record.gainPercent.startsWith("+");
                    return (
                      <motion.tr
                        key={record.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-white/5 hover:bg-white/2 transition-colors"
                      >
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs font-mono text-white">{record.symbol}</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{record.market}</span>
                          </div>
                        </td>
                        <td className="p-3">
                          <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                            <Zap className="w-3 h-3 text-emerald-400" />
                            {record.strategy}
                          </span>
                        </td>
                        <td className="p-3 text-xs font-mono text-zinc-300 text-right">{record.triggerPrice}</td>
                        <td className="p-3 text-xs font-mono text-emerald-400 text-right font-semibold">{record.peakPrice}</td>
                        <td className="p-3 text-xs font-mono text-center">
                          <span className={`inline-flex items-center gap-1 font-bold ${isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {record.gainPercent}
                          </span>
                        </td>
                        <td className="p-3 text-center">{getStatusBadge(record.status)}</td>
                        <td className="p-3 text-[11px] font-mono text-zinc-500 text-right">{record.date}</td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
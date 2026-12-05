// src/pages/Dashboard/AlertHistory.tsx

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  Download,
  History,
  Radio,
  Search,
  TrendingDown,
  TrendingUp,
  X,
  XCircle,
  Zap,
} from "lucide-react";

type SignalOutcome = "WIN" | "LOSS" | "OPEN";
type MarketSegment = "NSE" | "CRYPTO";
type DateRange = "ALL" | "TODAY" | "7D" | "30D";

interface HistoricalAlert {
  id: string;
  symbol: string;
  market: MarketSegment;
  strategy: string;
  timeframe: string;
  triggerPrice: string;
  peakPrice: string;
  gainPercent: number;
  outcome: SignalOutcome;
  rsiAtTrigger: number;
  volSpike: string;
  latencyMs: number;
  date: string;
  time: string;
  rangeBucket: Exclude<DateRange, "ALL">[];
}

const historicalData: HistoricalAlert[] = [
  { id: "TP-9041", symbol: "SOL/USDT", market: "CRYPTO", strategy: "RSI + Volume Breakout", timeframe: "15m", triggerPrice: "$184.20", peakPrice: "$197.45", gainPercent: 7.19, outcome: "WIN", rsiAtTrigger: 73, volSpike: "3.9x", latencyMs: 32, date: "2026-12-05", time: "11:18 AM", rangeBucket: ["TODAY", "7D", "30D"] },
  { id: "TP-9040", symbol: "TATAMOTORS", market: "NSE", strategy: "15m ORB Breakout", timeframe: "15m", triggerPrice: "₹965.10", peakPrice: "₹998.10", gainPercent: 3.42, outcome: "WIN", rsiAtTrigger: 71, volSpike: "3.2x", latencyMs: 28, date: "2026-12-05", time: "09:42 AM", rangeBucket: ["TODAY", "7D", "30D"] },
  { id: "TP-9039", symbol: "BANKNIFTY 52600 CE", market: "NSE", strategy: "Momentum Surge", timeframe: "5m", triggerPrice: "₹340.00", peakPrice: "₹372.50", gainPercent: 9.56, outcome: "OPEN", rsiAtTrigger: 75, volSpike: "4.4x", latencyMs: 24, date: "2026-12-05", time: "01:15 PM", rangeBucket: ["TODAY", "7D", "30D"] },
  { id: "TP-9038", symbol: "ETH/USDT", market: "CRYPTO", strategy: "Bullish Divergence", timeframe: "15m", triggerPrice: "$3,510.00", peakPrice: "$3,655.60", gainPercent: 4.15, outcome: "WIN", rsiAtTrigger: 70, volSpike: "2.9x", latencyMs: 36, date: "2026-12-04", time: "08:50 PM", rangeBucket: ["7D", "30D"] },
  { id: "TP-9037", symbol: "HDFCBANK", market: "NSE", strategy: "Resistance Breakout", timeframe: "15m", triggerPrice: "₹1,758.00", peakPrice: "₹1,736.90", gainPercent: -1.2, outcome: "LOSS", rsiAtTrigger: 68, volSpike: "2.4x", latencyMs: 31, date: "2026-12-03", time: "02:10 PM", rangeBucket: ["7D", "30D"] },
  { id: "TP-9036", symbol: "INFY", market: "NSE", strategy: "200-EMA Reclaim", timeframe: "1h", triggerPrice: "₹1,840.00", peakPrice: "₹1,919.10", gainPercent: 4.3, outcome: "WIN", rsiAtTrigger: 69, volSpike: "3.5x", latencyMs: 29, date: "2026-12-02", time: "10:30 AM", rangeBucket: ["7D", "30D"] },
  { id: "TP-9035", symbol: "SUI/USDT", market: "CRYPTO", strategy: "Volatility Squeeze", timeframe: "15m", triggerPrice: "$3.42", peakPrice: "$3.88", gainPercent: 13.45, outcome: "WIN", rsiAtTrigger: 76, volSpike: "4.8x", latencyMs: 35, date: "2026-11-28", time: "04:15 PM", rangeBucket: ["30D"] },
  { id: "TP-9034", symbol: "RELIANCE", market: "NSE", strategy: "Volume Breakout", timeframe: "15m", triggerPrice: "₹3,065.00", peakPrice: "₹3,037.40", gainPercent: -0.9, outcome: "LOSS", rsiAtTrigger: 67, volSpike: "2.3x", latencyMs: 30, date: "2026-11-24", time: "11:05 AM", rangeBucket: ["30D"] },
];

export default function AlertHistory() {
  const [dateRange, setDateRange] = useState<DateRange>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | SignalOutcome>("ALL");
  const [marketFilter, setMarketFilter] = useState<"ALL" | MarketSegment>("ALL");
  const [search, setSearch] = useState("");
  const [selectedAlert, setSelectedAlert] = useState<HistoricalAlert | null>(null);

  const filteredAlerts = useMemo(() => {
    return historicalData.filter((item) => {
      if (dateRange !== "ALL" && !item.rangeBucket.includes(dateRange)) return false;
      if (statusFilter !== "ALL" && item.outcome !== statusFilter) return false;
      if (marketFilter !== "ALL" && item.market !== marketFilter) return false;
      if (search && !item.symbol.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [dateRange, statusFilter, marketFilter, search]);

  // Dynamic KPI Metrics
  const stats = useMemo(() => {
    const total = filteredAlerts.length;
    const closed = filteredAlerts.filter((a) => a.outcome !== "OPEN");
    const wins = filteredAlerts.filter((a) => a.outcome === "WIN").length;
    const winRate = closed.length > 0 ? ((wins / closed.length) * 100).toFixed(1) : "0.0";
    const netGain = filteredAlerts.reduce((acc, item) => acc + item.gainPercent, 0);
    const activeOpen = filteredAlerts.filter((a) => a.outcome === "OPEN").length;
    return { total, winRate, netGain, activeOpen };
  }, [filteredAlerts]);

  // CSV Export Handler
  const handleExportCsv = () => {
    const headers = ["Signal_ID", "Symbol", "Market", "Strategy", "Trigger_Price", "Peak_Price", "Move_Percent", "Status", "Date", "Time"];
    const rows = filteredAlerts.map((a) => [
      a.id, a.symbol, a.market, `"${a.strategy}"`, a.triggerPrice, a.peakPrice,
      `${a.gainPercent > 0 ? "+" : ""}${a.gainPercent}%`, a.outcome, a.date, a.time,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `tradingpulse_signals_${dateRange.toLowerCase()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 text-white relative">
      
      {/* Header & CSV Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Alert History</h1>
          <p className="text-xs text-zinc-400 mt-0.5 font-mono">Immutable audit log of every breakout signal dispatched to your Telegram.</p>
        </div>
        <button onClick={handleExportCsv} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/4 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/35 text-xs font-mono font-semibold text-zinc-200 hover:text-emerald-300 transition-all self-start sm:self-auto">
          <Download className="w-3.5 h-3.5 text-emerald-400" />
          <span>Export CSV ({filteredAlerts.length})</span>
        </button>
      </div>

      {/* Dynamic 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1.5">Total Signals</span>
          <p className="text-2xl font-bold font-mono text-white">{stats.total}</p>
          <p className="text-[11px] font-mono text-zinc-500 mt-1">In selected filter view</p>
        </div>
        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1.5">Closed Win Rate</span>
          <p className="text-2xl font-bold font-mono text-emerald-400">{stats.winRate}%</p>
          <p className="text-[11px] font-mono text-zinc-500 mt-1">Target &gt;2.0% follow-through</p>
        </div>
        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1.5">Cumulative Move</span>
          <p className={`text-2xl font-bold font-mono ${stats.netGain >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
            {stats.netGain >= 0 ? "+" : ""}{stats.netGain.toFixed(1)}%
          </p>
          <p className="text-[11px] font-mono text-zinc-500 mt-1">Gross peak excursion</p>
        </div>
        <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10">
          <span className="text-[10px] font-mono uppercase text-zinc-400 block mb-1.5">Active Open</span>
          <div className="flex items-center gap-2">
            <p className="text-2xl font-bold font-mono text-amber-400">{stats.activeOpen}</p>
            {stats.activeOpen > 0 && <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />}
          </div>
          <p className="text-[11px] font-mono text-zinc-500 mt-1">Currently tracking peak</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-[#090D0B] border border-white/10 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Date Range */}
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-zinc-500" />
            <div className="flex gap-1 p-0.5 rounded-lg bg-[#050706] border border-white/10">
              {([{ id: "ALL", label: "All Time" }, { id: "TODAY", label: "Today" }, { id: "7D", label: "7D" }, { id: "30D", label: "30D" }] as const).map((d) => (
                <button key={d.id} onClick={() => setDateRange(d.id)} className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${dateRange === d.id ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}>{d.label}</button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="flex gap-1 p-0.5 rounded-lg bg-[#050706] border border-white/10">
            {(["ALL", "WIN", "LOSS", "OPEN"] as const).map((st) => (
              <button key={st} onClick={() => setStatusFilter(st)} className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${statusFilter === st ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}>{st}</button>
            ))}
          </div>

          {/* Market */}
          <div className="flex gap-1 p-0.5 rounded-lg bg-[#050706] border border-white/10">
            {(["ALL", "NSE", "CRYPTO"] as const).map((mk) => (
              <button key={mk} onClick={() => setMarketFilter(mk)} className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${marketFilter === mk ? "bg-white/15 text-emerald-400" : "text-zinc-400 hover:text-white"}`}>{mk}</button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search symbol..." className="w-full xl:w-56 bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-lg pl-8 pr-3 py-1.5 text-xs font-mono text-white placeholder:text-zinc-600 focus:outline-none" />
        </div>
      </div>

      {/* Signal Ledger Table */}
      <div className="rounded-2xl bg-[#090D0B] border border-white/10 overflow-hidden">
        <div className="p-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-emerald-400" />
            <h3 className="font-bold text-sm">Signal Ledger</h3>
            <span className="text-[10px] font-mono text-zinc-500">({filteredAlerts.length} records)</span>
          </div>
          <span className="text-[10px] font-mono text-zinc-500 hidden sm:block">Click any row to inspect dispatch telemetry</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B0F0D] border-b border-white/10">
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Symbol</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Strategy</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Trigger</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Peak</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Move</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Outcome</th>
                <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filteredAlerts.length === 0 ? (
                  <tr><td colSpan={7} className="p-12 text-center text-sm text-zinc-500">No historical signals match your selected filters.</td></tr>
                ) : (
                  filteredAlerts.map((row) => {
                    const isWin = row.outcome === "WIN";
                    const isOpen = row.outcome === "OPEN";
                    return (
                      <motion.tr
                        key={row.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedAlert(row)}
                        className="border-b border-white/5 hover:bg-white/2 transition-colors cursor-pointer"
                      >
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs font-mono text-white">{row.symbol}</span>
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{row.market}</span>
                          </div>
                        </td>
                        <td className="p-3"><span className="text-[11px] text-zinc-400 flex items-center gap-1"><Zap className="w-3 h-3 text-emerald-400" />{row.strategy}</span></td>
                        <td className="p-3 text-xs font-mono text-zinc-300 text-right">{row.triggerPrice}</td>
                        <td className="p-3 text-xs font-mono text-emerald-400 text-right font-semibold">{row.peakPrice}</td>
                        <td className="p-3 text-xs font-mono text-center">
                          <span className={`inline-flex items-center gap-1 font-bold ${row.gainPercent >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                            {row.gainPercent >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {row.gainPercent > 0 ? "+" : ""}{row.gainPercent}%
                          </span>
                        </td>
                        <td className="p-3 text-center">
                          {isWin ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold"><CheckCircle2 className="w-3 h-3" /> WIN</span>
                            : isOpen ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-mono font-bold">● OPEN</span>
                            : <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-rose-400 text-[10px] font-mono font-bold"><XCircle className="w-3 h-3" /> LOSS</span>}
                        </td>
                        <td className="p-3 text-[11px] font-mono text-zinc-500 text-right">{row.date} • {row.time}</td>
                      </motion.tr>
                    );
                  })
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-Over Audit Drawer */}
      <AnimatePresence>
        {selectedAlert && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlert(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-[#080C0A] border-l border-white/10 p-6 z-50 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Signal Audit • {selectedAlert.id}</p>
                    <h2 className="text-xl font-bold text-white mt-1">{selectedAlert.symbol}</h2>
                  </div>
                  <button onClick={() => setSelectedAlert(null)} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Telemetry Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#050706] border border-white/5">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase mb-1">Trigger Price</p>
                    <p className="text-sm font-bold font-mono text-white">{selectedAlert.triggerPrice}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                    <p className="text-[10px] font-mono text-emerald-400/80 uppercase mb-1">Peak Reached</p>
                    <p className="text-sm font-bold font-mono text-emerald-400">{selectedAlert.peakPrice}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050706] border border-white/5">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase mb-1">RSI at Trigger</p>
                    <p className="text-sm font-bold font-mono text-white">{selectedAlert.rsiAtTrigger} <span className="text-[10px] text-zinc-500 font-normal">(14)</span></p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#050706] border border-white/5">
                    <p className="text-[10px] font-mono text-zinc-500 uppercase mb-1">Volume Spike</p>
                    <p className="text-sm font-bold font-mono text-white">{selectedAlert.volSpike}</p>
                  </div>
                </div>

                {/* Dispatch Timeline */}
                <div className="p-4 rounded-xl bg-[#050706] border border-white/5 space-y-3">
                  <h3 className="text-xs font-bold text-white flex items-center gap-2"><Radio className="w-3.5 h-3.5 text-emerald-400" /> Dispatch Telemetry</h3>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Strategy Rule:</span>
                    <span className="text-zinc-300">{selectedAlert.strategy}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Candle Timeframe:</span>
                    <span className="text-zinc-300">{selectedAlert.timeframe}</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-zinc-500">Telegram Latency:</span>
                    <span className="text-emerald-400 font-bold">{selectedAlert.latencyMs}ms (Delivered)</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono pt-2 border-t border-white/5">
                    <span className="text-zinc-500">Timestamp:</span>
                    <span className="text-zinc-300">{selectedAlert.date} • {selectedAlert.time}</span>
                  </div>
                </div>
              </div>

              <button onClick={() => setSelectedAlert(null)} className="w-full py-2.5 rounded-xl bg-white/6 hover:bg-white/1 border border-white/10 text-xs font-mono font-semibold text-white transition-colors">
                Close Audit Log
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
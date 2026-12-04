// src/pages/Dashboard/Scanner.tsx

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sliders,
  Search,
  Pause,
  Play,
  RotateCcw,
  Activity,
} from "lucide-react";

interface AssetRow {
  symbol: string;
  market: "NSE" | "CRYPTO";
  price: number;
  change: number;
  rsi: number;
  volumeSpike: number;
  timeframe: string;
  lastUpdated: string;
}

const initialAssets: AssetRow[] = [
  { symbol: "SOL/USDT", market: "CRYPTO", price: 194.2, change: 6.85, rsi: 74, volumeSpike: 3.9, timeframe: "15m", lastUpdated: "Just now" },
  { symbol: "TATAMOTORS", market: "NSE", price: 968.5, change: 3.42, rsi: 71, volumeSpike: 3.1, timeframe: "15m", lastUpdated: "2s ago" },
  { symbol: "ETH/USDT", market: "CRYPTO", price: 3580.0, change: 4.15, rsi: 69, volumeSpike: 2.8, timeframe: "15m", lastUpdated: "4s ago" },
  { symbol: "RELIANCE", market: "NSE", price: 3042.1, change: 1.85, rsi: 63, volumeSpike: 2.1, timeframe: "15m", lastUpdated: "5s ago" },
  { symbol: "BANKNIFTY", market: "NSE", price: 52640.0, change: 1.24, rsi: 66, volumeSpike: 2.5, timeframe: "5m", lastUpdated: "7s ago" },
  { symbol: "BTC/USDT", market: "CRYPTO", price: 96420.0, change: 2.1, rsi: 61, volumeSpike: 1.7, timeframe: "15m", lastUpdated: "9s ago" },
  { symbol: "INFY", market: "NSE", price: 1898.0, change: 3.1, rsi: 72, volumeSpike: 3.6, timeframe: "15m", lastUpdated: "11s ago" },
  { symbol: "SUI/USDT", market: "CRYPTO", price: 3.88, change: 8.4, rsi: 77, volumeSpike: 4.5, timeframe: "5m", lastUpdated: "12s ago" },
  { symbol: "HDFCBANK", market: "NSE", price: 1745.5, change: 0.95, rsi: 56, volumeSpike: 1.4, timeframe: "15m", lastUpdated: "14s ago" },
  { symbol: "INJ/USDT", market: "CRYPTO", price: 28.4, change: 5.2, rsi: 70, volumeSpike: 3.2, timeframe: "15m", lastUpdated: "15s ago" },
];

export default function Scanner() {
  const [assets, setAssets] = useState<AssetRow[]>(initialAssets);
  const [isRunning, setIsRunning] = useState(true);
  const [marketFilter, setMarketFilter] = useState<"ALL" | "NSE" | "CRYPTO">("ALL");
  const [minRsi, setMinRsi] = useState<number>(60);
  const [minVol, setMinVol] = useState<number>(2.0);
  const [onlyBreakouts, setOnlyBreakouts] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Live price updates
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setAssets((prev) =>
        prev.map((item) => {
          if (Math.random() > 0.45) return item;
          const delta = (Math.random() - 0.46) * 0.004;
          const newPrice = Number((item.price * (1 + delta)).toFixed(item.price < 10 ? 3 : 2));
          const newRsi = Math.min(82, Math.max(48, item.rsi + (Math.random() > 0.5 ? 1 : -1)));
          const newVol = Number(
            Math.min(5.5, Math.max(1.1, item.volumeSpike + (Math.random() - 0.45) * 0.2)).toFixed(1)
          );

          return {
            ...item,
            price: newPrice,
            rsi: newRsi,
            volumeSpike: newVol,
            lastUpdated: "Just now",
          };
        })
      );
    }, 2200);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Filtered assets
  const filteredAssets = useMemo(() => {
    return assets.filter((item) => {
      const isBreakout = item.rsi >= 70 && item.volumeSpike >= 3.0;
      if (marketFilter !== "ALL" && item.market !== marketFilter) return false;
      if (item.rsi < minRsi) return false;
      if (item.volumeSpike < minVol) return false;
      if (onlyBreakouts && !isBreakout) return false;
      if (searchQuery.trim() && !item.symbol.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [assets, marketFilter, minRsi, minVol, onlyBreakouts, searchQuery]);

  const resetFilters = () => {
    setMarketFilter("ALL");
    setMinRsi(60);
    setMinVol(2.0);
    setOnlyBreakouts(false);
    setSearchQuery("");
  };

  const breakoutCount = filteredAssets.filter(a => a.rsi >= 70 && a.volumeSpike >= 3.0).length;

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Live Market Scanner</h2>
          <p className="text-sm text-zinc-400 mt-1">
            Real-time breakout detection across 500+ NSE stocks and crypto pairs.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border ${
            isRunning 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
              : "bg-amber-500/10 text-amber-400 border-amber-500/30"
          }`}>
            <span className={`w-2 h-2 rounded-full ${isRunning ? "bg-emerald-400 animate-ping" : "bg-amber-400"}`} />
            {isRunning ? "LIVE" : "PAUSED"}
          </span>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/1 border border-white/10 text-xs font-semibold transition-colors"
          >
            {isRunning ? <><Pause className="w-3.5 h-3.5 text-amber-400" /> Pause</> : <><Play className="w-3.5 h-3.5 text-emerald-400" /> Resume</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT PANEL: Filters */}
        <div className="lg:col-span-3 p-5 rounded-2xl bg-[#0A0E0C] border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Sliders className="w-4 h-4 text-emerald-400" />
              <span>Filters</span>
            </div>
            <button onClick={resetFilters} className="text-xs font-mono text-zinc-400 hover:text-emerald-400 inline-flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Market Segment */}
          <div>
            <label className="text-[11px] font-mono text-zinc-400 block mb-2">MARKET</label>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#050706] border border-white/10">
              {(["ALL", "NSE", "CRYPTO"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMarketFilter(m)}
                  className={`py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${marketFilter === m ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* RSI Slider */}
          <div>
            <div className="flex justify-between text-[11px] font-mono mb-2">
              <span className="text-zinc-400">MIN RSI</span>
              <span className="text-emerald-400 font-bold">≥ {minRsi}</span>
            </div>
            <input type="range" min={50} max={78} value={minRsi} onChange={(e) => setMinRsi(Number(e.target.value))} className="w-full accent-emerald-500 cursor-pointer" />
          </div>

          {/* Volume Slider */}
          <div>
            <div className="flex justify-between text-[11px] font-mono mb-2">
              <span className="text-zinc-400">VOLUME SPIKE</span>
              <span className="text-emerald-400 font-bold">≥ {minVol.toFixed(1)}x</span>
            </div>
            <input type="range" min={1.0} max={4.5} step={0.1} value={minVol} onChange={(e) => setMinVol(Number(e.target.value))} className="w-full accent-emerald-500 cursor-pointer" />
          </div>

          {/* Breakouts Only */}
          <div className="flex items-center justify-between pt-3 border-t border-white/5">
            <span className="text-xs font-mono text-zinc-300">Breakouts Only</span>
            <button
              onClick={() => setOnlyBreakouts(!onlyBreakouts)}
              className={`w-10 h-5 rounded-full transition-colors relative ${onlyBreakouts ? "bg-emerald-500" : "bg-zinc-700"}`}
            >
              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${onlyBreakouts ? "left-5" : "left-0.5"}`} />
            </button>
          </div>

          {/* Match Count */}
          <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 text-center">
            <p className="text-[10px] font-mono text-zinc-400 uppercase">Matching Signals</p>
            <p className="text-xl font-bold font-mono text-emerald-400">{filteredAssets.length}</p>
            <p className="text-[10px] font-mono text-zinc-500">{breakoutCount} breakouts</p>
          </div>
        </div>

        {/* CENTER PANEL: Live Table */}
        <div className="lg:col-span-9 rounded-2xl bg-[#0A0E0C] border border-white/10 flex flex-col">
          
          {/* Table Header */}
          <div className="p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <h3 className="font-bold text-sm">Live Screener Feed</h3>
            </div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search symbol..."
                className="bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-lg pl-8 pr-3 py-1.5 text-xs font-mono text-white placeholder:text-zinc-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B0F0D] border-b border-white/10">
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Symbol</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Price</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">RSI (14)</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Vol Spike</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">TF</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredAssets.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-sm text-zinc-500">
                        No assets match your filters. Try lowering RSI/Volume thresholds.
                      </td>
                    </tr>
                  ) : (
                    filteredAssets.map((row) => {
                      const isBreakout = row.rsi >= 70 && row.volumeSpike >= 3.0;
                      return (
                        <motion.tr
                          key={row.symbol}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={`border-b border-white/5 hover:bg-white/2 transition-colors ${isBreakout ? "bg-emerald-500/3" : ""}`}
                        >
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-xs font-mono text-white">{row.symbol}</span>
                              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{row.market}</span>
                            </div>
                          </td>
                          <td className="p-3 text-xs font-mono text-zinc-300 text-right">
                            {row.market === "NSE" ? "₹" : "$"}{row.price.toLocaleString()}
                          </td>
                          <td className="p-3 text-xs font-mono text-center">
                            <span className={row.rsi >= 70 ? "text-emerald-400 font-bold" : "text-zinc-400"}>{row.rsi}</span>
                          </td>
                          <td className="p-3 text-xs font-mono text-center">
                            <span className={row.volumeSpike >= 3.0 ? "text-emerald-400 font-bold" : "text-zinc-400"}>{row.volumeSpike.toFixed(1)}x</span>
                          </td>
                          <td className="p-3 text-xs font-mono text-center text-zinc-400">{row.timeframe}</td>
                          <td className="p-3 text-right">
                            {isBreakout ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[9px] font-mono font-bold animate-pulse">
                                🚨 BREAKOUT
                              </span>
                            ) : (
                              <span className="text-[9px] font-mono text-zinc-500">Normal</span>
                            )}
                          </td>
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
    </div>
  );
}
// src/pages/Dashboard/Scanner.tsx

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  BellPlus,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sliders,
  Star,
 
} from "lucide-react";

interface ScannerAsset {
  symbol: string;
  market: "NSE" | "CRYPTO";
  price: number;
  prevPrice: number;
  change24h: number;
  rsi: number;
  volumeSpike: number;
  timeframe: "5m" | "15m" | "1h";
  starred: boolean;
}

const initialScannerData: ScannerAsset[] = [
  { symbol: "SOL/USDT", market: "CRYPTO", price: 194.44, prevPrice: 194.44, change24h: 6.85, rsi: 73, volumeSpike: 4.0, timeframe: "15m", starred: true },
  { symbol: "TATAMOTORS", market: "NSE", price: 965.1, prevPrice: 965.1, change24h: 3.42, rsi: 71, volumeSpike: 3.2, timeframe: "15m", starred: true },
  { symbol: "ETH/USDT", market: "CRYPTO", price: 3578.71, prevPrice: 3578.71, change24h: 4.15, rsi: 70, volumeSpike: 2.8, timeframe: "15m", starred: false },
  { symbol: "RELIANCE", market: "NSE", price: 3042.23, prevPrice: 3042.23, change24h: 1.85, rsi: 63, volumeSpike: 2.0, timeframe: "15m", starred: false },
  { symbol: "BANKNIFTY", market: "NSE", price: 52608.48, prevPrice: 52608.48, change24h: 1.24, rsi: 65, volumeSpike: 2.5, timeframe: "5m", starred: true },
  { symbol: "INFY", market: "NSE", price: 1897.95, prevPrice: 1897.95, change24h: 3.1, rsi: 71, volumeSpike: 3.6, timeframe: "15m", starred: false },
  { symbol: "SUI/USDT", market: "CRYPTO", price: 3.89, prevPrice: 3.89, change24h: 8.4, rsi: 76, volumeSpike: 4.4, timeframe: "5m", starred: false },
  { symbol: "HDFCBANK", market: "NSE", price: 1746.2, prevPrice: 1746.2, change24h: 1.12, rsi: 61, volumeSpike: 1.8, timeframe: "1h", starred: false },
  { symbol: "BTC/USDT", market: "CRYPTO", price: 96450.0, prevPrice: 96450.0, change24h: 2.1, rsi: 64, volumeSpike: 2.1, timeframe: "1h", starred: true },
];

export default function Scanner() {
  const [assets, setAssets] = useState<ScannerAsset[]>(initialScannerData);
  const [isLive, setIsLive] = useState(true);
  const [market, setMarket] = useState<"ALL" | "NSE" | "CRYPTO">("ALL");
  const [timeframe, setTimeframe] = useState<"ALL" | "5m" | "15m" | "1h">("ALL");
  const [minRsi, setMinRsi] = useState<number>(60);
  const [minVol, setMinVol] = useState<number>(2.0);
  const [breakoutsOnly, setBreakoutsOnly] = useState<boolean>(false);
  const [watchlistOnly, setWatchlistOnly] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [ruleSavedToast, setRuleSavedToast] = useState<boolean>(false);

  // Real-time simulated price ticks
  useEffect(() => {
    if (!isLive) return;
    const timer = setInterval(() => {
      setAssets((prev) =>
        prev.map((item) => {
          if (Math.random() > 0.45) return { ...item, prevPrice: item.price };
          const move = (Math.random() - 0.46) * 0.0035;
          const updatedPrice = Number((item.price * (1 + move)).toFixed(item.price < 10 ? 3 : 2));
          const updatedRsi = Math.min(82, Math.max(50, item.rsi + (Math.random() > 0.5 ? 1 : -1)));
          const updatedVol = Number(Math.min(5.2, Math.max(1.2, item.volumeSpike + (Math.random() - 0.45) * 0.15)).toFixed(1));
          return { ...item, prevPrice: item.price, price: updatedPrice, rsi: updatedRsi, volumeSpike: updatedVol };
        })
      );
    }, 2000);
    return () => clearInterval(timer);
  }, [isLive]);

  const toggleStar = (symbol: string) => {
    setAssets((prev) => prev.map((a) => (a.symbol === symbol ? { ...a, starred: !a.starred } : a)));
  };

  const applyPreset = (preset: "MOMENTUM" | "SCALP" | "SWING") => {
    if (preset === "MOMENTUM") { setMinRsi(70); setMinVol(3.0); setTimeframe("15m"); setBreakoutsOnly(true); }
    else if (preset === "SCALP") { setMinRsi(65); setMinVol(2.5); setTimeframe("5m"); setBreakoutsOnly(false); }
    else { setMinRsi(60); setMinVol(1.8); setTimeframe("1h"); setBreakoutsOnly(false); }
  };

  const handleSaveTelegramRule = () => {
    setRuleSavedToast(true);
    setTimeout(() => setRuleSavedToast(false), 3000);
  };

  const resetAll = () => {
    setMarket("ALL"); setTimeframe("ALL"); setMinRsi(60); setMinVol(2.0);
    setBreakoutsOnly(false); setWatchlistOnly(false); setSearch("");
  };

  const filteredList = useMemo(() => {
    return assets.filter((item) => {
      const isBreakout = item.rsi >= 70 && item.volumeSpike >= 3.0;
      if (market !== "ALL" && item.market !== market) return false;
      if (timeframe !== "ALL" && item.timeframe !== timeframe) return false;
      if (item.rsi < minRsi) return false;
      if (item.volumeSpike < minVol) return false;
      if (breakoutsOnly && !isBreakout) return false;
      if (watchlistOnly && !item.starred) return false;
      if (search && !item.symbol.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [assets, market, timeframe, minRsi, minVol, breakoutsOnly, watchlistOnly, search]);

  const breakoutCount = useMemo(() => filteredList.filter((a) => a.rsi >= 70 && a.volumeSpike >= 3.0).length, [filteredList]);

  return (
    <div className="space-y-5 text-white relative">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {ruleSavedToast && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="fixed top-20 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0B1410] border border-emerald-500/50 text-emerald-400 text-xs font-mono shadow-2xl"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Rule Saved! Telegram alerts active for RSI ≥{minRsi} & Vol ≥{minVol}x</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header & Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold tracking-tight">Live Market Scanner</h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">PRO ENGINE</span>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">Real-time breakout detection across 500+ NSE stocks and crypto pairs.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button onClick={() => applyPreset("MOMENTUM")} className="px-3 py-1.5 rounded-lg bg-white/4 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/30 text-[11px] font-mono text-zinc-300 hover:text-emerald-300 transition-all">
            ⚡ High-Momentum
          </button>
          <button onClick={() => applyPreset("SCALP")} className="px-3 py-1.5 rounded-lg bg-white/4 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/30 text-[11px] font-mono text-zinc-300 hover:text-emerald-300 transition-all">
            5m Scalp Surge
          </button>
          <button onClick={() => applyPreset("SWING")} className="px-3 py-1.5 rounded-lg bg-white/4 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/30 text-[11px] font-mono text-zinc-300 hover:text-emerald-300 transition-all">
            1h Swing Trend
          </button>
          <button onClick={() => setIsLive(!isLive)} className={`ml-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border text-xs font-mono font-semibold transition-all ${isLive ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400" : "bg-amber-500/15 border-amber-500/40 text-amber-400"}`}>
            <span className={`w-2 h-2 rounded-full ${isLive ? "bg-emerald-400 animate-ping" : "bg-amber-400"}`} />
            <span>{isLive ? "LIVE" : "PAUSED"}</span>
            {isLive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* LEFT FILTER PANEL (3 cols) */}
        <div className="lg:col-span-3 p-5 rounded-2xl bg-[#090D0B] border border-white/10 space-y-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold"><Sliders className="w-4 h-4 text-emerald-400" /><span>Scanner Filters</span></div>
            <button onClick={resetAll} className="text-xs font-mono text-zinc-400 hover:text-emerald-400 inline-flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Reset</button>
          </div>

          <div>
            <label className="text-[11px] font-mono text-zinc-400 block mb-2">MARKET</label>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#050706] border border-white/10">
              {(["ALL", "NSE", "CRYPTO"] as const).map((m) => (
                <button key={m} onClick={() => setMarket(m)} className={`py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${market === m ? "bg-emerald-500 text-black" : "text-zinc-400 hover:text-white"}`}>{m}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-mono text-zinc-400 block mb-2">CANDLE TIMEFRAME</label>
            <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#050706] border border-white/10">
              {(["ALL", "5m", "15m", "1h"] as const).map((tf) => (
                <button key={tf} onClick={() => setTimeframe(tf)} className={`py-1 rounded-lg text-[11px] font-mono font-semibold transition-all ${timeframe === tf ? "bg-white/15 text-emerald-400" : "text-zinc-400 hover:text-white"}`}>{tf}</button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono mb-2"><span className="text-zinc-400">MIN RSI (14)</span><span className="text-emerald-400 font-bold">≥ {minRsi}</span></div>
            <input type="range" min={50} max={78} value={minRsi} onChange={(e) => setMinRsi(Number(e.target.value))} className="w-full accent-emerald-500 cursor-pointer" />
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono mb-2"><span className="text-zinc-400">VOLUME SPIKE</span><span className="text-emerald-400 font-bold">≥ {minVol.toFixed(1)}x</span></div>
            <input type="range" min={1.0} max={4.5} step={0.1} value={minVol} onChange={(e) => setMinVol(Number(e.target.value))} className="w-full accent-emerald-500 cursor-pointer" />
          </div>

          <div className="space-y-2 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-300">Breakouts Only</span>
              <button onClick={() => setBreakoutsOnly(!breakoutsOnly)} className={`w-10 h-5 rounded-full transition-colors relative ${breakoutsOnly ? "bg-emerald-500" : "bg-zinc-700"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${breakoutsOnly ? "left-5" : "left-0.5"}`} /></button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-zinc-300">Watchlist Only</span>
              <button onClick={() => setWatchlistOnly(!watchlistOnly)} className={`w-10 h-5 rounded-full transition-colors relative ${watchlistOnly ? "bg-emerald-500" : "bg-zinc-700"}`}><span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${watchlistOnly ? "left-5" : "left-0.5"}`} /></button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/15 text-center">
            <p className="text-[10px] font-mono text-zinc-400 uppercase">Matching Signals</p>
            <p className="text-xl font-bold font-mono text-emerald-400">{filteredList.length}</p>
            <p className="text-[10px] font-mono text-zinc-500">{breakoutCount} active breakouts</p>
          </div>

          <button onClick={handleSaveTelegramRule} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs transition-colors shadow-lg shadow-emerald-500/20">
            <BellPlus className="w-3.5 h-3.5" /> Save as Telegram Alert
          </button>
        </div>

        {/* RIGHT SCREENER TABLE (9 cols) */}
        <div className="lg:col-span-9 rounded-2xl bg-[#090D0B] border border-white/10 flex flex-col">
          <div className="p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2"><Activity className="w-4 h-4 text-emerald-400" /><h3 className="font-bold text-sm">Live Screener Feed</h3><span className="text-[10px] text-zinc-500">(Click ★ to pin to Watchlist)</span></div>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search symbol..." className="bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-lg pl-8 pr-3 py-1.5 text-xs font-mono text-white placeholder:text-zinc-600 focus:outline-none" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B0F0D] border-b border-white/10">
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Pin</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase">Symbol</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Last Price</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">24h %</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">RSI (14)</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">Vol Spike</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-center">TF</th>
                  <th className="p-3 text-[10px] font-mono text-zinc-400 uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredList.length === 0 ? (
                    <tr><td colSpan={8} className="p-12 text-center text-sm text-zinc-500">No symbols match your current filter thresholds. Try lowering RSI or Volume.</td></tr>
                  ) : (
                    filteredList.map((row) => {
                      const isBreakout = row.rsi >= 70 && row.volumeSpike >= 3.0;
                      const priceUp = row.price > row.prevPrice;
                      const priceDown = row.price < row.prevPrice;
                      return (
                        <motion.tr key={row.symbol} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`border-b border-white/5 hover:bg-white/2 transition-colors ${isBreakout ? "bg-emerald-500/3" : ""}`}>
                          <td className="p-3"><button onClick={() => toggleStar(row.symbol)} className={`transition-colors ${row.starred ? "text-emerald-400" : "text-zinc-600 hover:text-emerald-400"}`}><Star className={`w-4 h-4 ${row.starred ? "fill-emerald-400" : ""}`} /></button></td>
                          <td className="p-3"><div className="flex items-center gap-2"><span className="font-bold text-xs font-mono text-white">{row.symbol}</span><span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{row.market}</span></div></td>
                          <td className={`p-3 text-xs font-mono text-right font-semibold transition-colors ${priceUp ? "text-emerald-400" : priceDown ? "text-rose-400" : "text-zinc-300"}`}>{row.market === "NSE" ? "₹" : "$"}{row.price.toLocaleString()}</td>
                          <td className="p-3 text-xs font-mono text-emerald-400 text-right">+{row.change24h.toFixed(2)}%</td>
                          <td className="p-3 text-xs font-mono text-center"><span className={row.rsi >= 70 ? "text-emerald-400 font-bold" : "text-zinc-400"}>{row.rsi}</span></td>
                          <td className="p-3 text-xs font-mono text-center"><span className={row.volumeSpike >= 3.0 ? "text-emerald-400 font-bold" : "text-zinc-400"}>{row.volumeSpike.toFixed(1)}x</span></td>
                          <td className="p-3 text-xs font-mono text-center text-zinc-400">{row.timeframe}</td>
                          <td className="p-3 text-right">{isBreakout ? <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[9px] font-mono font-bold animate-pulse">🚨 BREAKOUT</span> : <span className="text-[9px] font-mono text-zinc-500">Normal</span>}</td>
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
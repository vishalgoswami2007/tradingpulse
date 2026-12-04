// src/pages/Dashboard/Watchlist.tsx

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Plus,
  X,
  Search,
  TrendingUp,
  TrendingDown,
  Bell,
} from "lucide-react";
import { Sparkline } from "./components/Sparkline";

interface WatchlistAsset {
  id: string;
  symbol: string;
  market: "NSE" | "CRYPTO";
  price: string;
  change: string;
  isPositive: boolean;
  rsi: number;
  volumeSpike: string;
  sparkline: string;
  alertsEnabled: boolean;
}

const initialWatchlist: WatchlistAsset[] = [
  { id: "1", symbol: "SOL/USDT", market: "CRYPTO", price: "$194.20", change: "+6.85%", isPositive: true, rsi: 74, volumeSpike: "3.9x", sparkline: "M0,28 L15,26 L30,27 L45,22 L60,18 L75,12 L90,8 L100,4", alertsEnabled: true },
  { id: "2", symbol: "TATAMOTORS", market: "NSE", price: "₹968.50", change: "+3.42%", isPositive: true, rsi: 71, volumeSpike: "3.1x", sparkline: "M0,26 L15,24 L30,25 L45,20 L60,16 L75,14 L90,9 L100,6", alertsEnabled: true },
  { id: "3", symbol: "ETH/USDT", market: "CRYPTO", price: "$3,580.00", change: "+4.15%", isPositive: true, rsi: 69, volumeSpike: "2.8x", sparkline: "M0,24 L15,26 L30,22 L45,18 L60,15 L75,10 L90,6 L100,5", alertsEnabled: true },
  { id: "4", symbol: "RELIANCE", market: "NSE", price: "₹3,042.10", change: "+1.85%", isPositive: true, rsi: 63, volumeSpike: "2.1x", sparkline: "M0,27 L15,26 L30,25 L45,23 L60,20 L75,17 L90,13 L100,10", alertsEnabled: false },
  { id: "5", symbol: "BANKNIFTY", market: "NSE", price: "₹52,640.00", change: "+1.24%", isPositive: true, rsi: 66, volumeSpike: "2.5x", sparkline: "M0,26 L15,25 L30,23 L45,22 L60,19 L75,16 L90,14 L100,11", alertsEnabled: true },
  { id: "6", symbol: "HDFCBANK", market: "NSE", price: "₹1,745.50", change: "-0.95%", isPositive: false, rsi: 56, volumeSpike: "1.4x", sparkline: "M0,10 L15,12 L30,11 L45,15 L60,18 L75,20 L90,22 L100,26", alertsEnabled: false },
];

const availableAssets = [
  { symbol: "NIFTY50", market: "NSE" as const },
  { symbol: "INFY", market: "NSE" as const },
  { symbol: "TCS", market: "NSE" as const },
  { symbol: "BTC/USDT", market: "CRYPTO" as const },
  { symbol: "SUI/USDT", market: "CRYPTO" as const },
  { symbol: "INJ/USDT", market: "CRYPTO" as const },
  { symbol: "AVAX/USDT", market: "CRYPTO" as const },
  { symbol: "HINDUNILVR", market: "NSE" as const },
];

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistAsset[]>(initialWatchlist);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAvailable = availableAssets.filter(
    (a) =>
      !watchlist.some((w) => w.symbol === a.symbol) &&
      a.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleAlerts = (id: string) => {
    setWatchlist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, alertsEnabled: !item.alertsEnabled } : item))
    );
  };

  const removeAsset = (id: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== id));
  };

  const addAsset = (symbol: string, market: "NSE" | "CRYPTO") => {
    const newAsset: WatchlistAsset = {
      id: Date.now().toString(),
      symbol,
      market,
      price: market === "NSE" ? `₹${(Math.random() * 5000).toFixed(2)}` : `$${(Math.random() * 100).toFixed(2)}`,
      change: `+${(Math.random() * 5).toFixed(2)}%`,
      isPositive: true,
      rsi: Math.floor(Math.random() * 20) + 60,
      volumeSpike: `${(Math.random() * 3 + 1.5).toFixed(1)}x`,
      sparkline: "M0,28 L15,26 L30,24 L45,20 L60,16 L75,12 L90,8 L100,5",
      alertsEnabled: true,
    };
    setWatchlist((prev) => [newAsset, ...prev]);
    setShowAddModal(false);
    setSearchQuery("");
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">My Watchlist</h2>
          <p className="text-sm text-zinc-400 mt-1">Manage the assets you want your scanner to track.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors shadow-lg shadow-emerald-500/20"
        >
          <Plus className="w-4 h-4" /> Add Asset
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Assets", value: watchlist.length.toString() },
          { label: "Alerts Active", value: watchlist.filter(w => w.alertsEnabled).length.toString() },
          { label: "NSE Stocks", value: watchlist.filter(w => w.market === "NSE").length.toString() },
          { label: "Crypto Pairs", value: watchlist.filter(w => w.market === "CRYPTO").length.toString() },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-xl bg-[#0A0E0C] border border-white/10">
            <p className="text-[10px] font-mono text-zinc-400 mb-1 uppercase">{stat.label}</p>
            <p className="text-2xl font-bold font-mono text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Watchlist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {watchlist.map((asset) => (
            <motion.div
              key={asset.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="p-5 rounded-2xl bg-[#0A0E0C] border border-white/10 hover:border-emerald-500/30 transition-colors group"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-emerald-400 fill-emerald-400" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm font-mono text-white">{asset.symbol}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{asset.market}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => removeAsset(asset.id)}
                  className="text-zinc-600 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Price + Change */}
              <div className="flex items-end justify-between mb-3">
                <span className="text-lg font-bold font-mono text-white">{asset.price}</span>
                <span className={`text-xs font-mono font-bold flex items-center gap-1 ${asset.isPositive ? "text-emerald-400" : "text-rose-400"}`}>
                  {asset.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {asset.change}
                </span>
              </div>

              {/* Sparkline */}
              <div className="h-10 mb-4">
                <Sparkline data={asset.sparkline} isPositive={asset.isPositive} />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <div className="flex items-center gap-3 text-[10px] font-mono text-zinc-500">
                  <span>RSI: <span className="text-emerald-400">{asset.rsi}</span></span>
                  <span>Vol: <span className="text-emerald-400">{asset.volumeSpike}</span></span>
                </div>
                <button
                  onClick={() => toggleAlerts(asset.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-mono font-semibold border transition-colors ${
                    asset.alertsEnabled
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-white/5 text-zinc-500 border-white/10"
                  }`}
                >
                  <Bell className="w-3 h-3" />
                  {asset.alertsEnabled ? "ON" : "OFF"}
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {watchlist.length === 0 && (
        <div className="p-12 rounded-2xl bg-[#0A0E0C] border border-white/10 text-center">
          <Star className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white mb-2">Your watchlist is empty</h3>
          <p className="text-sm text-zinc-400 mb-4">Add your first asset to start tracking breakouts.</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-black font-semibold text-sm"
          >
            <Plus className="w-4 h-4" /> Add Asset
          </button>
        </div>
      )}

      {/* Add Asset Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0A0E0C] border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Add to Watchlist</h3>
                <button onClick={() => setShowAddModal(false)} className="text-zinc-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative mb-4">
                <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stocks or crypto..."
                  className="w-full bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
                  autoFocus
                />
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {filteredAvailable.length === 0 ? (
                  <p className="text-center text-sm text-zinc-500 py-6">
                    {searchQuery ? "No matching assets found." : "All available assets are already in your watchlist."}
                  </p>
                ) : (
                  filteredAvailable.map((asset) => (
                    <button
                      key={asset.symbol}
                      onClick={() => addAsset(asset.symbol, asset.market)}
                      className="w-full flex items-center justify-between p-3 rounded-xl bg-[#050706] border border-white/10 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-colors text-left"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm font-mono text-white">{asset.symbol}</span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">{asset.market}</span>
                      </div>
                      <Plus className="w-4 h-4 text-emerald-400" />
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
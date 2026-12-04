// src/pages/Dashboard/components/AlertCard.tsx

import { TrendingUp, TrendingDown, Zap } from "lucide-react";

interface AlertCardProps {
  symbol: string;
  market: string;
  strategy: string;
  price: string;
  change: string;
  time: string;
  isBreakout: boolean;
  rsi: number;
  volumeSpike: string;
}

export function AlertCard({ symbol, market, strategy, price, change, time, isBreakout, rsi, volumeSpike }: AlertCardProps) {
  const isPositive = change.startsWith("+");

  return (
    <div className={`relative rounded-xl border p-4 transition-colors ${
      isBreakout 
        ? "bg-emerald-500/4 border-emerald-500/30" 
        : "bg-[#0A0E0C] border-white/10"
    }`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm font-mono text-white">{symbol}</span>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400">
              {market}
            </span>
            {isBreakout && (
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold animate-pulse">
                🚨 BREAKOUT
              </span>
            )}
          </div>
          <p className="text-[11px] text-zinc-400 mt-1 flex items-center gap-1">
            <Zap className="w-3 h-3 text-emerald-400" />
            {strategy}
          </p>
        </div>
        <span className={`text-xs font-mono font-bold px-2 py-1 rounded-lg flex items-center gap-1 ${
          isPositive 
            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
            : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
        }`}>
          {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {change}
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex items-center gap-4 text-[11px] font-mono text-zinc-500">
          <span>Price: <span className="text-white">{price}</span></span>
          <span>RSI: <span className="text-emerald-400">{rsi}</span></span>
          <span>Vol: <span className="text-emerald-400">{volumeSpike}</span></span>
        </div>
        <span className="text-[10px] font-mono text-zinc-600">{time}</span>
      </div>
    </div>
  );
}
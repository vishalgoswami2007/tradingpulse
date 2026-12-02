// src/components/landing/FeatureVisuals.tsx

import { useEffect, useState } from "react";
import { Bitcoin, CircleDollarSign, Landmark } from "lucide-react"; // Icons ke liye

// --- 1. Radar Scanning Animation (Upgraded) ---
export function ScanVisual() {
  return (
    <div className="relative w-full h-full min-h-55 bg-[#0A0F0D] rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
      
      {/* Inner Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,230,118,0.1)_0%,transparent_70%)]" />

      {/* Radar Circles */}
      <div className="absolute w-55 h-55 rounded-full border border-accent/10" />
      <div className="absolute w-37.5 h-37.5 rounded-full border border-accent/20" />
      <div className="absolute w-20 h-20 rounded-full border border-accent/30" />
      
      {/* Rotating Radar Sweep (Conic Gradient) */}
      <div 
        className="absolute w-55 h-55 rounded-full animate-radar-sweep"
        style={{
          background: "conic-gradient(from 0deg, transparent 70%, rgba(0, 230, 118, 0.4) 100%)",
          borderRadius: "50%"
        }}
      />

      {/* Blips (Stocks) */}
      <div className="absolute top-[30%] left-[40%] flex flex-col items-center animate-pulse">
        <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_#00E676]" />
        <span className="text-[8px] text-accent font-bold mt-1">BTC</span>
      </div>
      <div className="absolute top-[65%] left-[60%] flex flex-col items-center animate-pulse" style={{ animationDelay: '1s' }}>
        <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_#00E676]" />
        <span className="text-[8px] text-accent font-bold mt-1">NIFTY</span>
      </div>
      <div className="absolute top-[45%] left-[25%] flex flex-col items-center animate-pulse" style={{ animationDelay: '2s' }}>
        <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_#00E676]" />
        <span className="text-[8px] text-accent font-bold mt-1">ETH</span>
      </div>

      {/* Center Dot */}
      <div className="relative z-10 w-3 h-3 bg-accent rounded-full shadow-[0_0_20px_#00E676]" />
    </div>
  );
}

// --- 2. Telegram Alert Animation (Upgraded) ---
export function TelegramVisual() {
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full min-h-55 bg-[#0A0F0D] rounded-2xl border border-white/10 overflow-hidden flex flex-col">
      
      {/* Chat Header (No Overlap) */}
      <div className="w-full p-4 border-b border-white/5 bg-[#111315] flex items-center justify-between z-20 relative">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-[#229ED9]/20 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#229ED9] fill-current"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.36-.48.99-.73 3.88-1.69 6.46-2.8 7.74-3.34 3.69-1.53 4.45-1.8 4.95-1.8.11 0 .35.03.51.15.13.1.17.24.18.35.01.11.02.23.01.35z"/></svg>
          </div>
          <div>
            <span className="text-xs font-bold text-foreground block">TradingPulse Bot</span>
            <span className="text-[10px] text-accent flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" /> online
            </span>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 flex flex-col justify-end gap-3 relative overflow-hidden">
        {/* Old Message */}
        <div className="bg-[#111315] border border-white/5 p-3 rounded-xl rounded-tl-none text-xs text-muted w-[80%] opacity-50 transform -translate-y-2">
          Scanning NIFTY50... Volume Normal.
        </div>

        {/* New Alert Message (Spring Popup) */}
        <div 
          className={`bg-accent/10 border border-accent/30 p-3.5 rounded-xl rounded-tl-none text-xs w-[90%] transition-all duration-500 ease-out transform ${
            showAlert ? "translate-y-0 opacity-100 scale-100" : "translate-y-8 opacity-0 scale-95"
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-accent font-bold">🚨 BREAKOUT</span>
            <span className="bg-accent text-black text-[9px] font-bold px-1.5 rounded-sm">+1</span>
          </div>
          <span className="text-foreground font-mono block">ETH/USDT at $3,450.00</span>
          <span className="text-accent font-mono block mt-1">+4.5% | Vol: 3.2x</span>
        </div>
      </div>
    </div>
  );
}

// --- 3. Smart Filters Animation (Upgraded) ---
export function FilterVisual() {
  return (
    <div className="relative w-full h-full min-h-55 bg-[#0A0F0D] rounded-2xl border border-white/10 p-6 flex flex-col justify-center gap-6">
      
      {/* Slider 1 */}
      <div>
        <div className="flex justify-between text-[10px] text-muted mb-2 uppercase tracking-wider">
          <span>RSI Threshold</span>
          <span className="text-accent font-bold animate-pulse">70</span>
        </div>
        <div className="h-2 w-full bg-[#111315] rounded-full overflow-hidden border border-white/5 relative">
          <div className="h-full bg-accent w-[70%] rounded-full absolute animate-slider-1">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-accent" />
          </div>
        </div>
      </div>

      {/* Slider 2 */}
      <div>
        <div className="flex justify-between text-[10px] text-muted mb-2 uppercase tracking-wider">
          <span>Volume Multiplier</span>
          <span className="text-accent font-bold">3.0x</span>
        </div>
        <div className="h-2 w-full bg-[#111315] rounded-full overflow-hidden border border-white/5 relative">
          <div className="h-full bg-accent w-[40%] rounded-full absolute animate-slider-2">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] border-2 border-accent" />
          </div>
        </div>
      </div>

      {/* Flash Result Tag */}
      <div className="absolute bottom-4 right-4 bg-accent text-background text-[10px] font-bold px-2 py-1 rounded-md animate-bounce">
        12 Matches Found
      </div>
    </div>
  );
}

// --- 4. Multi-Asset Ticker Animation (Upgraded) ---
export function TickerVisual() {
  const assets = [
    { name: "NIFTY50", price: "22,450.20", change: "+0.85%", isUp: true, icon: Landmark },
    { name: "BTC/USDT", price: "67,432.10", change: "+2.10%", isUp: true, icon: Bitcoin },
    { name: "ETH/USDT", price: "3,450.00", change: "-1.20%", isUp: false, icon: CircleDollarSign },
    { name: "BANKNIFTY", price: "47,890.50", change: "+1.15%", isUp: true, icon: Landmark },
    { name: "SOL/USDT", price: "145.20", change: "+5.40%", isUp: true, icon: CircleDollarSign },
  ];

  return (
    <div className="relative w-full h-full min-h-55 bg-[#0A0F0D] rounded-2xl border border-white/10 overflow-hidden">
      {/* Ticker Header */}
      <div className="absolute top-0 w-full bg-[#111315] border-b border-white/5 px-4 py-3 flex justify-between text-[10px] font-bold text-muted uppercase tracking-wider z-10">
        <span className="w-1/3">Asset</span>
        <span className="w-1/3 text-right">Price</span>
        <span className="w-1/3 text-right">Change</span>
      </div>

      {/* Scrolling List */}
      <div className="pt-11 h-full overflow-hidden relative">
        <div className="animate-ticker flex flex-col">
          {[...assets, ...assets].map((asset, i) => (
            <div key={i} className="flex justify-between items-center px-4 py-3 border-b border-white/5 text-xs font-mono">
              <div className="w-1/3 flex items-center gap-2">
                <asset.icon size={14} className="text-muted" />
                <span className="text-foreground font-semibold">{asset.name}</span>
              </div>
              <span className="w-1/3 text-right text-muted">{asset.price}</span>
              <span className={`w-1/3 text-right font-bold ${asset.isUp ? "text-accent" : "text-danger"}`}>
                {asset.change}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
// src/components/animations/LiveTerminal.tsx

import { useEffect, useRef, useState } from "react";
import { Terminal, Activity, ShieldCheck } from "lucide-react";

// --- Mini Candlestick Chart Component ---
function MiniChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let candles: { open: number; close: number; high: number; low: number }[] = [];
    let currentPrice = 100;
    const candleCount = 25;

    // Initial data generate karo
    for (let i = 0; i < candleCount; i++) {
      const open = currentPrice;
      const close = open + (Math.random() - 0.5) * 20;
      const high = Math.max(open, close) + Math.random() * 10;
      const low = Math.min(open, close) - Math.random() * 10;
      candles.push({ open, close, high, low });
      currentPrice = close;
    }

    let animationFrameId: number;
    let lastUpdate = 0;

    const render = (time: number) => {
      if (time - lastUpdate > 500) {
        // 500ms me naya candle update
        candles.shift();
        const lastClose = candles[candles.length - 1].close;
        const newOpen = lastClose;
        const newClose = newOpen + (Math.random() - 0.5) * 20;
        candles.push({
          open: newOpen,
          close: newClose,
          high: Math.max(newOpen, newClose) + Math.random() * 10,
          low: Math.min(newOpen, newClose) - Math.random() * 10,
        });
        lastUpdate = time;
      }

      ctx.clearRect(0, 0, width, height);

      // Min/Max calculate karo scaling ke liye
      const allHighs = candles.map(c => c.high);
      const allLows = candles.map(c => c.low);
      const max = Math.max(...allHighs);
      const min = Math.min(...allLows);
      const range = max - min || 1;

      const getY = (val: number) => height - ((val - min) / range) * height;
      const candleWidth = (width / candleCount) * 0.6;
      const gap = (width / candleCount) * 0.4;

      candles.forEach((c, i) => {
        const x = i * (candleWidth + gap) + gap / 2;
        const isUp = c.close >= c.open;
        
        // Wick (Line)
        ctx.strokeStyle = isUp ? "#00E676" : "#FF3B5C";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + candleWidth / 2, getY(c.high));
        ctx.lineTo(x + candleWidth / 2, getY(c.low));
        ctx.stroke();

        // Body
        const bodyY = Math.min(getY(c.open), getY(c.close));
        const bodyHeight = Math.max(Math.abs(getY(c.close) - getY(c.open)), 2);
        ctx.fillStyle = isUp ? "#00E676" : "#FF3B5C";
        ctx.fillRect(x, bodyY, candleWidth, bodyHeight);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}

export function LiveTerminal() {
  const [logs, setLogs] = useState<{ text: string; type: "info" | "alert" }[]>([]);
  const [scanCount, setScanCount] = useState(4500);

  useEffect(() => {
    const stocks = ["NIFTY50", "BTC/USDT", "ETH/USDT", "BANKNIFTY", "SOL/USDT", "RELIANCE", "TSLA", "AAPL"];
    const interval = setInterval(() => {
      setScanCount((prev) => prev + 1);
      
      const stock = stocks[Math.floor(Math.random() * stocks.length)];
      const isBreakout = Math.random() > 0.8; // 20% chance of breakout

      setLogs((prev) => [
        {
          text: isBreakout 
            ? `🚨 BREAKOUT DETECTED: ${stock} | Vol: 3.2x | RSI: 72` 
            : `Scanning ${stock}... Volume Normal`,
          type: isBreakout ? "alert" : "info"
        },
        ...prev.slice(0, 4) // Keep last 5 logs
      ]);
    }, 1500); // Every 1.5s

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-[#090B10] border border-[#1E2532] rounded-2xl overflow-hidden shadow-2xl relative font-mono text-sm">
      
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E2532] bg-[#11151E]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF3B5C]" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-[#00E676]" />
          <span className="ml-4 text-xs text-muted flex items-center gap-1">
            <Terminal size={14} /> Trading_PULSE_v2.0
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-[#00E676] bg-[#00E676]/10 px-2 py-0.5 rounded flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" /> LIVE
          </span>
          <span className="text-[10px] text-muted uppercase">Latency: 42ms</span>
        </div>
      </div>

      {/* Top Stats Bar */}
      <div className="grid grid-cols-3 border-b border-[#1E2532] bg-[#0A0C12]">
        <div className="p-3 border-r border-[#1E2532]">
          <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Assets Scanned</p>
          <p className="text-[#F8FAFC] font-bold text-lg">{scanCount.toLocaleString()}</p>
        </div>
        <div className="p-3 border-r border-[#1E2532]">
          <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Active Signals</p>
          <p className="text-[#00E676] font-bold text-lg">3</p>
        </div>
        <div className="p-3">
          <p className="text-[10px] text-muted uppercase tracking-wider mb-1">Win Rate</p>
          <p className="text-[#F8FAFC] font-bold text-lg">68%</p>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-35 border-b border-[#1E2532] bg-[#0A0C12] relative">
        <div className="absolute top-2 left-3 z-10 flex gap-2 text-[10px]">
          <span className="text-[#00E676] bg-[#00E676]/10 px-2 py-0.5 rounded border border-[#00E676]/20">NIFTY50</span>
          <span className="text-[#F8FAFC]">22,450.20</span>
          <span className="text-[#00E676]">+1.2%</span>
        </div>
        <MiniChart />
      </div>

      {/* Logs Area */}
      <div className="p-4 h-45 flex flex-col justify-end overflow-hidden bg-[#090B10]">
        <div className="space-y-2">
          {logs.map((log, i) => (
            <div 
              key={i} 
              className={`flex items-start gap-3 animate-fade-in ${
                log.type === "alert" 
                  ? "text-[#00E676] font-bold" 
                  : "text-[#94A3B8]"
              }`}
              style={{ opacity: 1 - i * 0.15 }}
            >
              {log.type === "alert" ? <ShieldCheck size={14} className="mt-0.5 shrink-0" /> : <Activity size={14} className="mt-0.5 shrink-0" />}
              <span>{log.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
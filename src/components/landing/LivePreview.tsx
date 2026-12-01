// src/components/landing/LivePreview.tsx

import { ArrowRight, Terminal } from "lucide-react";
import { Link } from "react-router-dom";

export function LivePreview() {
  return (
    <section className="py-24 border-t border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Side */}
          <div>
            <div className="inline-flex items-center gap-2 text-accent text-xs font-bold tracking-widest uppercase mb-4">
              <Terminal size={16} /> Live Terminal Preview
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              See the Engine <br />
              <span className="text-accent">in Action.</span>
            </h2>
            <p className="text-muted text-base leading-relaxed mb-8">
              Don't just take our word for it. Take a look at our live terminal to see how we scan, filter, and deliver alerts in real-time. No signup required.
            </p>
            <Link 
              to="/live-terminal" 
              className="inline-flex items-center gap-2 text-sm font-bold text-foreground border-b border-foreground pb-1 hover:text-accent hover:border-accent transition-colors"
            >
              Open Full Terminal <ArrowRight size={16} />
            </Link>
          </div>

          {/* Visual Side */}
          <div className="bg-background border border-border rounded-2xl p-4 shadow-2xl relative overflow-hidden">
            {/* Mac-style Header */}
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border">
              <div className="w-3 h-3 rounded-full bg-danger/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-accent/80" />
              <span className="text-xs text-muted ml-2 font-mono">alerts.log</span>
            </div>
            
            {/* Code/Log Content */}
            <div className="font-mono text-xs md:text-sm space-y-4">
              <div className="flex gap-4 text-muted">
                <span className="text-accent">10:45:01</span>
                <span className="text-foreground">SCANNER_INIT</span>
                <span>Top 500 Assets Loaded.</span>
              </div>
              <div className="flex gap-4 text-muted">
                <span className="text-accent">10:45:03</span>
                <span className="text-foreground">BTC/USDT</span>
                <span>RSI: 52 | Vol: 1.1x | Status: NORMAL</span>
              </div>
              <div className="flex gap-4 text-muted">
                <span className="text-accent">10:45:05</span>
                <span className="text-foreground">NIFTY50</span>
                <span>RSI: 48 | Vol: 0.9x | Status: NORMAL</span>
              </div>
              <div className="flex gap-4 p-2 bg-accent/10 border border-accent/20 rounded">
                <span className="text-accent">10:45:12</span>
                <span className="text-accent font-bold">ETH/USDT</span>
                <span className="text-accent font-bold">🚨 BREAKOUT | RSI: 72 | Vol: 3.4x</span>
              </div>
              <div className="flex gap-4 text-muted">
                <span className="text-accent">10:45:15</span>
                <span className="text-foreground">RELIANCE</span>
                <span>RSI: 62 | Vol: 2.1x | Status: WATCHING</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
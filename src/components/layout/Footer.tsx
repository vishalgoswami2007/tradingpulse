// src/components/layout/Footer.tsx

import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Zap className="text-accent" size={24} />
              <span className="font-bold text-xl tracking-tight">TradingPulse</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-sm mb-6">
              The ultimate 24/7 market scanner for stocks and crypto. Built to give you an edge with instant, rule-based Telegram alerts.
            </p>
            <p className="text-xs text-muted">
              <span className="text-accent font-bold">A Product by Vishal Capitals</span>
            </p>
          </div>

          {/* Links: Product */}
          <div>
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li><Link to="/platform" className="hover:text-accent transition-colors">Platform Features</Link></li>
              <li><Link to="/pricing" className="hover:text-accent transition-colors">Plans & Access</Link></li>
              <li><Link to="/live-terminal" className="hover:text-accent transition-colors">Live Terminal</Link></li>
              <li><Link to="/wall-of-wins" className="hover:text-accent transition-colors">Wall of Wins</Link></li>
            </ul>
          </div>

          {/* Links: Company & Legal */}
          <div>
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Support</Link></li>
              <li><Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
              <li><Link to="/status" className="hover:text-accent transition-colors flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" /> System Status
              </Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} TradingPulse. All rights reserved.
          </p>
          <p className="text-xs text-muted text-center max-w-2xl">
            <strong className="text-foreground">Disclaimer:</strong> TradingPulse is an analytical tool. We are not SEBI registered advisors. Trading involves risk. All signals are for educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
// src/components/layout/Navbar.tsx

import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-border bg-background/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-2 md:gap-3 group">
          <div className="relative">
            <Zap className="text-accent group-hover:scale-110 transition-transform" size={24} />
            <div className="absolute inset-0 bg-accent/20 blur-md rounded-full -z-10" />
          </div>
          <span className="font-bold text-lg md:text-xl tracking-tight">TradingPulse</span>
          <span className="hidden sm:inline-block text-[10px] font-bold bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded-sm uppercase tracking-wider">
            PRO
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-muted">
          <Link to="/platform" className="hover:text-foreground transition-colors">Platform</Link>
          <Link to="/pricing" className="hover:text-foreground transition-colors">Plans & Access</Link>
          <Link to="/wall-of-wins" className="hover:text-foreground transition-colors">Wall of Wins</Link>
          <Link to="/market-intelligence" className="hover:text-foreground transition-colors">Market Intelligence</Link>
          <Link to="/live-terminal" className="hover:text-foreground transition-colors flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Live Terminal
          </Link>
        </div>

        {/* CTA Button & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Link 
            to="/login" 
            className="hidden md:block text-sm font-medium text-muted hover:text-foreground transition-colors"
          >
            Log In
          </Link>
          <Link 
            to="/signup" 
            className="bg-accent text-background px-4 md:px-6 py-2 rounded-lg font-bold text-xs md:text-sm hover:bg-foreground transition-colors duration-300 shadow-[0_0_15px_rgba(0,230,118,0.3)]"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </nav>
  );
}
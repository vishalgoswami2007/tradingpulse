// src/components/layout/Navbar.tsx

import { Link } from "react-router-dom";
import logoImage from "../../assets/logo.png"; 

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-border bg-background/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <Link to="/" className="flex items-center h-full py-2">
            <img 
                src={logoImage} 
                alt="TradingPulse" 
                className="h-10 md:h-14 w-auto object-contain" 
            />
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

        {/* CTA Buttons */}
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
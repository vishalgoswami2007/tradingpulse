import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full border-b border-border bg-background/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Zap className="text-accent" size={24} />
          <span className="font-bold text-xl tracking-tight">TradingPulse</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm text-muted">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
        </div>
        <Link to="/dashboard" className="bg-accent text-background px-6 py-2 rounded-lg font-bold text-sm hover:bg-white transition-colors">
          Get Access
        </Link>
      </div>
    </nav>
  );
}
// src/pages/Dashboard/DashboardLayout.tsx

import { Outlet, Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Radar,
  History,
  Star,
  Settings,
  CreditCard,
  LogOut,
  ChevronLeft,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import logo from "../../assets/logo.png";

const menuItems = [
  { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { name: "Live Scanner", path: "/dashboard/scanner", icon: Radar },
  { name: "Alert History", path: "/dashboard/history", icon: History },
  { name: "Watchlist", path: "/dashboard/watchlist", icon: Star },
  { name: "Settings", path: "/dashboard/settings", icon: Settings },
  { name: "Billing", path: "/dashboard/billing", icon: CreditCard },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#050706] text-white flex">
      
      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside 
        className={`
          fixed lg:static top-0 left-0 h-screen z-50 bg-[#080B09] border-r border-white/10 flex flex-col transition-all duration-300
          ${sidebarOpen ? "w-64" : "w-20"}
          ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Sidebar Header (Logo) */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10 shrink-0">
          <Link to="/" className={`flex items-center gap-2 overflow-hidden ${!sidebarOpen && "justify-center w-full"}`}>
            <img src={logo} alt="TradingPulse" className="h-7 w-auto object-contain shrink-0" />
            {sidebarOpen && (
              <span className="text-base font-bold tracking-tight whitespace-nowrap">
                Trading<span className="text-emerald-400">Pulse</span>
              </span>
            )}
          </Link>
          
          {/* Mobile Close Button */}
          <button onClick={() => setMobileMenuOpen(false)} className="lg:hidden text-zinc-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${isActive 
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"}
                  ${!sidebarOpen && "justify-center"}
                `}
                title={!sidebarOpen ? item.name : undefined}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {sidebarOpen && <span className="whitespace-nowrap">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout / Bottom Area */}
        <div className="p-3 border-t border-white/10 shrink-0">
          <Link to="/" className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:bg-rose-500/10 hover:text-rose-400 transition-colors ${!sidebarOpen && "justify-center"}`}>
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </Link>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* TOPBAR */}
        <header className="h-16 bg-[#080B09] border-b border-white/10 flex items-center justify-between px-4 md:px-6 sticky top-0 z-30 shrink-0">
          
          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle */}
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden text-zinc-400 hover:text-white">
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Desktop Sidebar Collapse Toggle */}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden lg:block text-zinc-400 hover:text-white transition-transform">
              <ChevronLeft className={`w-5 h-5 transition-transform duration-300 ${!sidebarOpen && "rotate-180"}`} />
            </button>

            <h1 className="text-sm md:text-base font-semibold text-white">Dashboard</h1>
          </div>

          {/* Right Side: User Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-white leading-tight">Vishal Goswami</p>
              <p className="text-[10px] text-emerald-400 font-mono">PRO MEMBER</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm">
              VG
            </div>
          </div>
        </header>

        {/* PAGE CONTENT (This is where child routes render) */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
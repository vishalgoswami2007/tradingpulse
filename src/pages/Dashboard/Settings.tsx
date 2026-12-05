// src/pages/Dashboard/Settings.tsx

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  Send,
  Bell,
  Shield,
  ShieldAlert,
  CheckCircle2,
  Copy,
  Zap,
  Save,
  Eye,
  EyeOff,
  AlertCircle,
  FileText,
  Download,
  ExternalLink,
  Trash2,
} from "lucide-react";

type Tab = "profile" | "telegram" | "notifications" | "security" | "privacy_legal";

export default function Settings() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  
  // Profile State
  const [fullName, setFullName] = useState("Vishal Goswami");
  const [email, setEmail] = useState("vishal.goswami.dev@gmail.com");
  
  // Telegram State
  const [telegramHandle, setTelegramHandle] = useState("@vishal_trader");
  const [isTelegramConnected, setIsTelegramConnected] = useState(true);
  const [testAlertSent, setTestAlertSent] = useState(false);
  
  // Notifications State
  const [notifications, setNotifications] = useState({
    breakoutAlerts: true,
    volumeSpikes: true,
    weeklyReport: true,
    productUpdates: false,
    marketNews: false,
  });
  
  // Security State
  const [showPassword, setShowPassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleTestAlert = () => {
    setTestAlertSent(true);
    setTimeout(() => setTestAlertSent(false), 4000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleExportUserData = () => {
    const payload = {
      user: { fullName, email, plan: "Pro Member" },
      telegram: { handle: telegramHandle, connected: isTelegramConnected },
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tradingpulse_account_data.json";
    a.click();
  };

  const tabs = [
    { id: "profile" as Tab, label: "Profile", icon: User },
    { id: "telegram" as Tab, label: "Telegram Bot", icon: Send },
    { id: "notifications" as Tab, label: "Notifications", icon: Bell },
    { id: "security" as Tab, label: "Security", icon: Shield },
    { id: "privacy_legal" as Tab, label: "Privacy & Legal", icon: FileText },
  ];

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-sm text-zinc-400 mt-1">Manage your account, integrations, and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1 p-3 rounded-2xl bg-[#0A0E0C] border border-white/10 h-fit">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 p-6 rounded-2xl bg-[#0A0E0C] border border-white/10">
          
          {/* PROFILE TAB */}
          {activeTab === "profile" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Profile Information</h3>
                <p className="text-xs text-zinc-400">Update your personal details and account email.</p>
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xl">
                  VG
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Profile Photo</p>
                  <p className="text-[11px] text-zinc-500 mb-2">PNG, JPG up to 2MB</p>
                  <button className="text-xs font-semibold text-emerald-400 hover:text-emerald-300">Upload New</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-zinc-400 block mb-1.5">FULL NAME</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-mono text-zinc-400 block mb-1.5">EMAIL ADDRESS</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors"
              >
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </motion.div>
          )}

          {/* TELEGRAM TAB */}
          {activeTab === "telegram" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Telegram Integration</h3>
                <p className="text-xs text-zinc-400">Connect your Telegram bot to receive real-time breakout alerts.</p>
              </div>

              {/* Connection Status */}
              <div className={`p-4 rounded-xl border flex items-center justify-between ${
                isTelegramConnected 
                  ? "bg-emerald-500/5 border-emerald-500/30" 
                  : "bg-amber-500/5 border-amber-500/30"
              }`}>
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full ${isTelegramConnected ? "bg-emerald-400 animate-ping" : "bg-amber-400"}`} />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {isTelegramConnected ? "Bot Connected" : "Not Connected"}
                    </p>
                    <p className="text-[11px] text-zinc-400 font-mono">
                      {isTelegramConnected ? telegramHandle : "Connect to start receiving alerts"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsTelegramConnected(!isTelegramConnected)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    isTelegramConnected
                      ? "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20"
                      : "bg-emerald-500 text-black hover:bg-emerald-400"
                  }`}
                >
                  {isTelegramConnected ? "Disconnect" : "Connect"}
                </button>
              </div>

              {/* Telegram Username Input */}
              <div>
                <label className="text-[11px] font-mono text-zinc-400 block mb-1.5">TELEGRAM USERNAME</label>
                <div className="relative">
                  <Send className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={telegramHandle}
                    onChange={(e) => setTelegramHandle(e.target.value)}
                    className="w-full bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white font-mono focus:outline-none"
                  />
                </div>
              </div>

              {/* Bot Token */}
              <div>
                <label className="text-[11px] font-mono text-zinc-400 block mb-1.5">BOT TOKEN (AUTO-GENERATED)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value="7823456789:AAF3xY2zL9KqP1mV8nQ4rT6wS0uJ"
                    readOnly
                    className="flex-1 bg-[#050706] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-zinc-400 font-mono focus:outline-none"
                  />
                  <button
                    onClick={() => copyToClipboard("7823456789:AAF3xY2zL9KqP1mV8nQ4rT6wS0uJ")}
                    className="px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Test Alert */}
              <div className="pt-4 border-t border-white/10">
                <h4 className="text-sm font-semibold text-white mb-2">Test the Connection</h4>
                <p className="text-xs text-zinc-400 mb-3">Send a test breakout alert to your Telegram to verify setup.</p>
                <button
                  onClick={handleTestAlert}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-white transition-colors"
                >
                  <Zap className="w-4 h-4 text-emerald-400" /> Send Test Alert
                </button>
                
                {testAlertSent && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-2 text-xs text-emerald-400"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Test alert sent successfully! Check your Telegram.
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === "notifications" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Notification Preferences</h3>
                <p className="text-xs text-zinc-400">Choose what alerts and updates you want to receive.</p>
              </div>

              <div className="space-y-3">
                {[
                  { key: "breakoutAlerts" as const, label: "Breakout Alerts", desc: "Get notified when volume + RSI conditions are met." },
                  { key: "volumeSpikes" as const, label: "Unusual Volume Spikes", desc: "3x+ volume anomalies across your watchlist." },
                  { key: "weeklyReport" as const, label: "Weekly Performance Report", desc: "Summary of scanner accuracy and top breakouts." },
                  { key: "productUpdates" as const, label: "Product Updates", desc: "New features and scanner improvements." },
                  { key: "marketNews" as const, label: "Market News & Insights", desc: "Curated headlines and quant research notes." },
                ].map((item) => (
                  <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-[#050706] border border-white/10">
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                      className={`w-11 h-6 rounded-full transition-colors relative ${
                        notifications[item.key] ? "bg-emerald-500" : "bg-zinc-700"
                      }`}
                    >
                      <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${
                        notifications[item.key] ? "left-5.5" : "left-0.5"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors"
              >
                <Save className="w-4 h-4" /> Save Preferences
              </button>
            </motion.div>
          )}

          {/* SECURITY TAB */}
          {activeTab === "security" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Security & Privacy</h3>
                <p className="text-xs text-zinc-400">Manage your password and account security settings.</p>
              </div>

              {/* Change Password */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-white">Change Password</h4>
                <div>
                  <label className="text-[11px] font-mono text-zinc-400 block mb-1.5">CURRENT PASSWORD</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className="w-full bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
                    />
                    <button
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-[11px] font-mono text-zinc-400 block mb-1.5">NEW PASSWORD</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className="w-full bg-[#050706] border border-white/10 focus:border-emerald-500/50 rounded-xl pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none"
                    />
                  </div>
                </div>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-white transition-colors">
                  Update Password
                </button>
              </div>

              {/* 2FA */}
              <div className="pt-6 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                      Two-Factor Authentication <Shield className="w-4 h-4 text-emerald-400" />
                    </h4>
                    <p className="text-[11px] text-zinc-500 mt-1">Add an extra layer of security to your account.</p>
                  </div>
                  <button
                    onClick={() => setTwoFAEnabled(!twoFAEnabled)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      twoFAEnabled
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                        : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                    }`}
                  >
                    {twoFAEnabled ? "Enabled" : "Enable 2FA"}
                  </button>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="pt-6 border-t border-rose-500/20">
                <h4 className="text-sm font-semibold text-rose-400 flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4" /> Danger Zone
                </h4>
                <p className="text-[11px] text-zinc-500 mb-3">Permanently delete your account and all associated data.</p>
                <button className="px-4 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-sm font-semibold text-rose-400 transition-colors">
                  Delete Account
                </button>
              </div>
            </motion.div>
          )}

          {/* PRIVACY & LEGAL TAB (5th Tab - Naya) */}
          {activeTab === "privacy_legal" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              
              {/* Section A: Legal Agreements */}
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">Terms, Policies & Compliance</h3>
                    <p className="text-xs text-zinc-400 mt-0.5">Review the legal frameworks governing your account.</p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> ALL ACCEPTED
                  </span>
                </div>

                <div className="space-y-2">
                  {[
                    { title: "Terms of Service", meta: "Version 2.4 • Accepted on Dec 01, 2026", href: "/terms" },
                    { title: "Privacy Policy (DPDP Act & GDPR Aligned)", meta: "Zero-Broker Credential Guarantee • v2.4", href: "/privacy" },
                    { title: "SEBI / F&O & Crypto Risk Disclosure", meta: "Acknowledged • Non-Advisory Software Notice", href: "/risk-disclosure" },
                    { title: "Subscription Refund & Cancellation Policy", meta: "7-Day Free Trial & Billing Rules • v2.4", href: "/refund-policy" },
                    { title: "Cookie & Telemetry Preferences", meta: "Manage browser session & analytics storage", href: "/cookies" },
                  ].map((doc) => (
                    <Link key={doc.title} to={doc.href} className="flex items-center justify-between p-3.5 rounded-xl bg-[#050706] border border-white/10 hover:border-emerald-500/30 transition-colors group">
                      <div>
                        <p className="text-xs font-semibold text-white group-hover:text-emerald-300 transition-colors">{doc.title}</p>
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{doc.meta}</p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-600 group-hover:text-emerald-400 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Section B: Data & Privacy Controls */}
              <div className="pt-6 border-t border-white/10">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-400" /> Data & Privacy Controls</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Download a complete machine-readable copy of your account data.</p>
                </div>

                <button onClick={handleExportUserData} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition-colors">
                  <Download className="w-3.5 h-3.5 text-emerald-400" /> Download My Data (JSON)
                </button>
              </div>

              {/* Section C: Danger Zone */}
              <div className="pt-6 border-t border-rose-500/20">
                <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2"><ShieldAlert className="w-4 h-4" /> Danger Zone</h3>
                <p className="text-xs text-zinc-400 mt-1 mb-4">Permanently deletes your watchlists, scanner rules, and unlinks your Telegram ID immediately.</p>
                <button onClick={() => alert("Account deletion requires email confirmation.")} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/40 text-xs font-mono font-semibold text-rose-300 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete Account & Purge Data
                </button>
              </div>
            </motion.div>
          )}

          {/* Save Toast */}
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed bottom-6 right-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm font-semibold flex items-center gap-2 z-50 shadow-2xl"
            >
              <CheckCircle2 className="w-4 h-4" />
              Changes saved successfully!
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
}
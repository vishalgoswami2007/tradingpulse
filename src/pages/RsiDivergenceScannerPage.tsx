import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  Activity,
  TrendingUp,
  TrendingDown,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  AlertCircle,
  BarChart2,
} from "lucide-react";

// Types
interface RsiAsset {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isUp: boolean;
  rsi: number;
  divergenceType: "bullish" | "bearish" | "hidden-bullish" | "hidden-bearish";
  timeframe: string;
  signal: string;
}

const INITIAL_ASSETS: RsiAsset[] = [
  { symbol: "TATAMOTORS", name: "Tata Motors", price: "968.50", change: "+1.2%", isUp: true, rsi: 42.5, divergenceType: "bullish", timeframe: "15m", signal: "REVERSAL EXPECTED" },
  { symbol: "BTC/USDT", name: "Bitcoin", price: "67,842.10", change: "-0.8%", isUp: false, rsi: 78.4, divergenceType: "bearish", timeframe: "1h", signal: "EXHAUSTION" },
  { symbol: "RELIANCE", name: "Reliance Ind.", price: "2,987.45", change: "+2.1%", isUp: true, rsi: 55.2, divergenceType: "hidden-bullish", timeframe: "4h", signal: "CONTINUATION" },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: "1,456.00", change: "-1.5%", isUp: false, rsi: 65.8, divergenceType: "hidden-bearish", timeframe: "1D", signal: "CONTINUATION" },
  { symbol: "ETH/USDT", name: "Ethereum", price: "3,542.80", change: "+0.4%", isUp: true, rsi: 38.1, divergenceType: "bullish", timeframe: "15m", signal: "REVERSAL EXPECTED" },
];

export default function RsiDivergenceScannerPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [assets, setAssets] = useState<RsiAsset[]>(INITIAL_ASSETS);
  const [search, setSearch] = useState("");

  // Simulate live price ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets((prev) =>
        prev.map((asset) => {
          if (Math.random() > 0.6) return asset; 
          const priceNum = parseFloat(asset.price.replace(/,/g, ""));
          const changeNum = priceNum * (Math.random() * 0.002 - 0.001); 
          const newPrice = priceNum > 1000 ? (priceNum + changeNum).toFixed(2) : (priceNum + changeNum).toFixed(4);
          const isUp = changeNum > 0;
          
          return {
            ...asset,
            price: newPrice,
            isUp: isUp,
            change: `${isUp ? "+" : ""}${((changeNum / priceNum) * 100).toFixed(2)}%`,
            // Slightly fluctuate RSI to make it look alive
            rsi: Math.min(100, Math.max(0, asset.rsi + (Math.random() * 0.4 - 0.2)))
          };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const filteredAssets = assets.filter(
    (s) =>
      s.symbol.toLowerCase().includes(search.toLowerCase()) ||
      s.name.toLowerCase().includes(search.toLowerCase())
  );

  const getDivergenceBadge = (type: RsiAsset["divergenceType"], lang: string) => {
    switch (type) {
      case "bullish":
        return { label: lang === "en" ? "Bullish Div" : "बुलिश डाइवर्जेंस", color: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400", icon: TrendingUp };
      case "bearish":
        return { label: lang === "en" ? "Bearish Div" : "बेयरिश डाइवर्जेंस", color: "bg-rose-500/10 border-rose-500/30 text-rose-400", icon: TrendingDown };
      case "hidden-bullish":
        return { label: lang === "en" ? "Hidden Bull" : "हिडन बुलिश", color: "bg-blue-500/10 border-blue-500/30 text-blue-400", icon: Activity };
      case "hidden-bearish":
        return { label: lang === "en" ? "Hidden Bear" : "हिडन बेयरिश", color: "bg-purple-500/10 border-purple-500/30 text-purple-400", icon: AlertCircle };
    }
  };

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30 overflow-hidden">
        <Navbar/>
      {/* Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-200 h-150 bg-emerald-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Language Toggle */}
        <div className="absolute top-28 right-6 lg:right-12 z-50">
          <div className="flex bg-[#090D0B]/80 backdrop-blur-md border border-white/10 rounded-lg p-1 w-max shadow-xl">
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                lang === "en" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang("hi")}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                lang === "hi" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-16 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {lang === "en" ? "RSI Divergence Engine • Spot Reversals" : "RSI डाइवर्जेंस इंजन • रिवर्सल पहचानें"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                Catch Reversals <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Before They Happen.</span>
              </>
            ) : (
              <>
                रिवर्सल को पहले ही <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">पकड़ें।</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-10"
          >
            {lang === "en" 
              ? "While others chase breakouts, smart money looks for exhaustion. Our engine scans 500+ assets to find precise Bullish and Bearish RSI Divergences in real-time."
              : "जबकि अन्य लोग ब्रेकआउट का पीछा करते हैं, स्मार्ट मनी थकान की तलाश करती है। हमारा इंजन रीयल-टाइम में सटीक बुलिश और बेयरिश RSI डाइवर्जेंस खोजने के लिए 500+ संपत्तियों को स्कैन करता है।"}
          </motion.p>
        </div>

        {/* Live Scanner Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-[#090D0B] overflow-hidden shadow-2xl mb-24"
        >
          {/* Scanner Header */}
          <div className="flex flex-col md:flex-row items-center justify-between p-4 md:p-6 border-b border-white/5 bg-[#070A09] gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <BarChart2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">RSI Divergence Radar</h3>
                <p className="text-[10px] text-emerald-400 font-mono">Multi-Timeframe Active</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search assets..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-[#040605] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50"
                />
              </div>
              <button className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white hover:bg-white/10 transition-colors">
                <SlidersHorizontal className="w-4 h-4" />
                <span className="hidden md:inline">Filters</span>
              </button>
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/5 bg-[#050706] text-[10px] font-mono uppercase tracking-wider text-zinc-500">
            <div className="col-span-4 md:col-span-3">Asset</div>
            <div className="col-span-3 md:col-span-2 text-right">Price</div>
            <div className="col-span-2 text-right">RSI</div>
            <div className="hidden md:block md:col-span-2 text-center">Divergence</div>
            <div className="col-span-3 md:col-span-3 text-right">Signal</div>
          </div>

          {/* Table Body (Live Ticking) */}
          <div className="divide-y divide-white/5">
            <AnimatePresence>
              {filteredAssets.map((asset) => {
                const badge = getDivergenceBadge(asset.divergenceType, lang);
                const BadgeIcon = badge.icon;

                return (
                  <motion.div
                    key={asset.symbol}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/2 transition-colors group cursor-pointer"
                  >
                    {/* Asset */}
                    <div className="col-span-4 md:col-span-3">
                      <div className="font-semibold text-white text-sm">{asset.symbol}</div>
                      <div className="text-[11px] text-zinc-500 truncate flex items-center gap-1.5">
                        {asset.name} • <span className="text-emerald-500/70">{asset.timeframe}</span>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="col-span-3 md:col-span-2 text-right font-mono">
                      <div className={`text-sm font-medium ${asset.isUp ? "text-emerald-400" : "text-rose-400"}`}>
                        ₹{asset.price}
                      </div>
                      <div className={`text-[11px] ${asset.isUp ? "text-emerald-500/80" : "text-rose-500/80"}`}>
                        {asset.change}
                      </div>
                    </div>

                    {/* RSI */}
                    <div className="col-span-2 text-right font-mono text-sm">
                      <span className={`px-2 py-1 rounded ${
                        asset.rsi > 70 ? "bg-rose-500/10 text-rose-400" : 
                        asset.rsi < 30 ? "bg-emerald-500/10 text-emerald-400" : 
                        "text-zinc-300"
                      }`}>
                        {asset.rsi.toFixed(1)}
                      </span>
                    </div>

                    {/* Divergence Badge */}
                    <div className="hidden md:flex md:col-span-2 justify-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[10px] font-mono uppercase tracking-wide ${badge.color}`}>
                        <BadgeIcon className="w-3 h-3" />
                        {badge.label}
                      </span>
                    </div>

                    {/* Signal Text */}
                    <div className="col-span-3 md:col-span-3 flex justify-end">
                      <span className="text-[10px] font-mono text-zinc-400 text-right leading-tight">
                        {asset.signal}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
          
          <div className="p-4 bg-[#050706] text-center border-t border-white/5">
            <Link to="/live-terminal" className="text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1">
              Open RSI Charting in Live Terminal <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-24">
          {[
            { icon: TrendingUp, titleEn: "Bullish Reversals", titleHi: "बुलिश रिवर्सल", descEn: "Price makes a lower low, but RSI makes a higher low. Signals potential bottoming.", descHi: "कीमत लोअर लो बनाती है, लेकिन RSI हायर लो बनाता है। संभावित बॉटमिंग का संकेत देता है।" },
            { icon: TrendingDown, titleEn: "Bearish Exhaustion", titleHi: "बेयरिश थकान", descEn: "Price makes a higher high, but RSI makes a lower high. Signals fading momentum.", descHi: "कीमत हायर हाई बनाती है, लेकिन RSI लोअर हाई बनाता है। कमजोर होती गति का संकेत देता है।" },
            { icon: Activity, titleEn: "Hidden Divergences", titleHi: "हिडन डाइवर्जेंस", descEn: "Continuation signals. Catch the trend on pullbacks before the next leg up/down.", descHi: "निरंतरता संकेत। अगले लेग अप/डाउन से पहले पुलबैक पर ट्रेंड पकड़ें।" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-[#090D0B] border border-white/10"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{lang === "en" ? f.titleEn : f.titleHi}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{lang === "en" ? f.descEn : f.descHi}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto rounded-3xl bg-linear-to-br from-[#090D0B] to-[#040605] border border-white/10 p-10 md:p-14 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none" />
          <ShieldCheck className="w-12 h-12 text-emerald-400 mx-auto mb-6 relative z-10" />
          <h2 className="text-3xl font-bold mb-4 relative z-10">
            {lang === "en" ? "Trade the Divergence." : "डाइवर्जेंस को ट्रेड करें।"}
          </h2>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto relative z-10">
            {lang === "en" 
              ? "Start your 7-day free trial. No credit card required. Get real-time RSI divergence alerts on Telegram." 
              : "अपना 7-दिन का निःशुल्क परीक्षण शुरू करें। क्रेडिट कार्ड की आवश्यकता नहीं है। टेलीग्राम पर रीयल-टाइम RSI डाइवर्जेंस अलर्ट प्राप्त करें।"}
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-teal-300 px-8 py-3.5 text-sm font-bold text-[#040605] transition hover:opacity-90 relative z-10"
          >
            {lang === "en" ? "Start Free Trial" : "मुफ़्त परीक्षण शुरू करें"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

      </div>
      <Footer/>
    </div>
  );
}
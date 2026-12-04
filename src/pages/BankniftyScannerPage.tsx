import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  Activity,
  Zap,
  TrendingUp,
  Search,
  SlidersHorizontal,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Flame,
} from "lucide-react";

// Types
interface BankNiftyAsset {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isUp: boolean;
  rsi: number;
  volSpike: string;
  signal: string;
  signalType: "momentum" | "breakout" | "oi-buildup";
  time: string;
}

const INITIAL_ASSETS: BankNiftyAsset[] = [
  { symbol: "BANKNIFTY", name: "Nifty Bank Index", price: "48,540.20", change: "+1.4%", isUp: true, rsi: 68.5, volSpike: "2.8x", signal: "BULL MOMENTUM", signalType: "momentum", time: "Just now" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", price: "1,456.00", change: "+2.1%", isUp: true, rsi: 72.4, volSpike: "3.5x", signal: "OI BUILDUP", signalType: "oi-buildup", time: "1m ago" },
  { symbol: "ICICIBANK", name: "ICICI Bank", price: "1,125.60", change: "+0.8%", isUp: true, rsi: 59.2, volSpike: "1.9x", signal: "BREAKOUT", signalType: "breakout", time: "4m ago" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra", price: "1,780.10", change: "-0.5%", isUp: false, rsi: 44.1, volSpike: "1.5x", signal: "BEAR MOMENTUM", signalType: "momentum", time: "8m ago" },
  { symbol: "AXISBANK", name: "Axis Bank", price: "1,145.30", change: "+1.2%", isUp: true, rsi: 65.8, volSpike: "2.2x", signal: "BREAKOUT", signalType: "breakout", time: "12m ago" },
  { symbol: "SBIN", name: "State Bank of India", price: "842.15", change: "+1.8%", isUp: true, rsi: 71.0, volSpike: "2.9x", signal: "OI BUILDUP", signalType: "oi-buildup", time: "15m ago" },
];

export default function BankniftyScannerPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [assets, setAssets] = useState<BankNiftyAsset[]>(INITIAL_ASSETS);
  const [search, setSearch] = useState("");

  // Simulate live price ticking for BankNifty assets
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets((prev) =>
        prev.map((asset) => {
          if (Math.random() > 0.6) return asset; // Randomly update some
          const priceNum = parseFloat(asset.price.replace(/,/g, ""));
          // BankNifty moves faster, simulate higher volatility
          const changeNum = priceNum * (Math.random() * 0.004 - 0.002); 
          const newPrice = (priceNum + changeNum).toFixed(2);
          const isUp = changeNum > 0;
          return {
            ...asset,
            price: newPrice,
            isUp: isUp,
            change: `${isUp ? "+" : ""}${((changeNum / priceNum) * 100).toFixed(2)}%`,
          };
        })
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const filteredAssets = assets.filter(
    (s) =>
      s.symbol.toLowerCase().includes(search.toLowerCase()) ||
      s.name.toLowerCase().includes(search.toLowerCase())
  );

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
            {lang === "en" ? "Live BANKNIFTY Scanner • Expiry Momentum" : "लाइव BANKNIFTY स्कैनर • एक्सपायरी मोमेंटम"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                BANKNIFTY <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Momentum Engine.</span>
              </>
            ) : (
              <>
                BANKNIFTY <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">मोमेंटम इंजन।</span>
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
              ? "Track heavyweight bank stocks and index futures in real-time. Catch aggressive intraday momentum and F&O OI buildups instantly."
              : "हेवीवेट बैंक स्टॉक्स और इंडेक्स फ्यूचर्स को रीयल-टाइम में ट्रैक करें। तत्काल इंट्राडे मोमेंटम और F&O OI बिल्डअप को पकड़ें।"}
          </motion.p>

          <div className="flex items-center justify-center gap-4">
            <Link
              to="/live-terminal"
              className="flex items-center gap-2 rounded-lg bg-linear-to-r from-emerald-400 to-teal-300 px-6 py-3 text-sm font-semibold text-[#040605] transition hover:opacity-90 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              {lang === "en" ? "Launch Live Terminal" : "लाइव टर्मिनल लॉन्च करें"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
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
                <Flame className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">BankNifty Momentum & OI</h3>
                <p className="text-[10px] text-emerald-400 font-mono">Live F&O Feed Active</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search bank stocks..."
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
            <div className="col-span-3 md:col-span-2 text-right">LTP</div>
            <div className="col-span-2 text-right">RSI</div>
            <div className="hidden md:block md:col-span-2 text-right">Vol / OI</div>
            <div className="col-span-3 md:col-span-3 text-right">Signal</div>
          </div>

          {/* Table Body (Live Ticking) */}
          <div className="divide-y divide-white/5">
            <AnimatePresence>
              {filteredAssets.map((asset) => (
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
                    <div className="text-[11px] text-zinc-500 truncate">{asset.name}</div>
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
                  <div className="col-span-2 text-right font-mono text-sm text-zinc-300">
                    {asset.rsi.toFixed(1)}
                  </div>

                  {/* Vol Spike */}
                  <div className="hidden md:block md:col-span-2 text-right font-mono text-sm text-amber-400">
                    {asset.volSpike}
                  </div>

                  {/* Signal Badge */}
                  <div className="col-span-3 md:col-span-3 flex justify-end">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[10px] font-mono uppercase tracking-wide ${
                      asset.signalType === 'momentum' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                      asset.signalType === 'oi-buildup' ? 'bg-purple-500/10 border-purple-500/30 text-purple-400' :
                      'bg-amber-500/10 border-amber-500/30 text-amber-400'
                    }`}>
                      {asset.signalType === 'momentum' ? <Zap className="w-3 h-3" /> : 
                       asset.signalType === 'oi-buildup' ? <Activity className="w-3 h-3" /> : 
                       <TrendingUp className="w-3 h-3" />}
                      {asset.signal}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <div className="p-4 bg-[#050706] text-center border-t border-white/5">
            <Link to="/live-terminal" className="text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1">
              View all F&O assets in Live Terminal <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-24">
          {[
            { icon: Zap, titleEn: "Expiry Day Scalping", titleHi: "एक्सपायरी डे स्कैल्पिंग", descEn: "Aggressive tick-based momentum alerts tailored for BankNifty expiry volatility.", descHi: "BankNifty एक्सपायरी अस्थिरता के लिए तैयार किए गए आक्रामक टिक-आधारित मोमेंटम अलर्ट।" },
            { icon: Activity, titleEn: "OI Buildup Detection", titleHi: "OI बिल्डअप डिटेक्शन", descEn: "Spot when massive open interest is added at specific strikes before the move.", descHi: "मूव से पहले विशिष्ट स्ट्राइक पर भारी ओपन इंटरेस्ट जुड़ने पर नज़र रखें।" },
            { icon: TrendingUp, titleEn: "Heavyweight Sync", titleHi: "हेवीवेट सिंक", descEn: "Aggregated momentum from HDFC, ICICI, and SBI to predict Index direction.", descHi: "इंडेक्स की दिशा का अनुमान लगाने के लिए HDFC, ICICI और SBI से एकत्रित मोमेंटम।" },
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
            {lang === "en" ? "Trade the BankNifty Momentum." : "BankNifty मोमेंटम को ट्रेड करें।"}
          </h2>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto relative z-10">
            {lang === "en" 
              ? "Start your 7-day free trial. No credit card required. Get real-time F&O signals directly on Telegram." 
              : "अपना 7-दिन का निःशुल्क परीक्षण शुरू करें। क्रेडिट कार्ड की आवश्यकता नहीं है। सीधे टेलीग्राम पर रीयल-टाइम F&O सिग्नल प्राप्त करें।"}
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
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  Activity,
  Zap,
  Search,
  SlidersHorizontal,
  ArrowRight,
  BellRing,
  ShieldCheck,
  ChevronRight,
  TrendingDown,
} from "lucide-react";

// Types
interface NseStock {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isUp: boolean;
  rsi: number;
  volSpike: string;
  signal: string;
  signalType: "breakout" | "rsi-dip" | "vol-spike";
  time: string;
}

const INITIAL_STOCKS: NseStock[] = [
  { symbol: "TATAMOTORS", name: "Tata Motors", price: "968.50", change: "+3.1%", isUp: true, rsi: 71.2, volSpike: "3.4x", signal: "BREAKOUT", signalType: "breakout", time: "Just now" },
  { symbol: "RELIANCE", name: "Reliance Ind.", price: "2,987.45", change: "+1.2%", isUp: true, rsi: 62.8, volSpike: "2.1x", signal: "MOMENTUM", signalType: "vol-spike", time: "2m ago" },
  { symbol: "HDFCBANK", name: "HDFC Bank", price: "1,456.00", change: "-0.5%", isUp: false, rsi: 41.7, volSpike: "1.8x", signal: "RSI DIP", signalType: "rsi-dip", time: "5m ago" },
  { symbol: "INFY", name: "Infosys", price: "1,625.30", change: "+0.8%", isUp: true, rsi: 58.4, volSpike: "2.5x", signal: "BREAKOUT", signalType: "breakout", time: "12m ago" },
  { symbol: "SBIN", name: "State Bank", price: "642.10", change: "+1.5%", isUp: true, rsi: 68.9, volSpike: "3.1x", signal: "VOL SPIKE", signalType: "vol-spike", time: "15m ago" },
];

export default function NseScannerPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [stocks, setStocks] = useState<NseStock[]>(INITIAL_STOCKS);
  const [search, setSearch] = useState("");

  // Simulate live price ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks((prev) =>
        prev.map((stock) => {
          if (Math.random() > 0.5) return stock; // Randomly update some stocks
          const priceNum = parseFloat(stock.price.replace(/,/g, ""));
          const changeNum = priceNum * (Math.random() * 0.002 - 0.001); // +/- 0.1%
          const newPrice = (priceNum + changeNum).toFixed(2);
          const isUp = changeNum > 0;
          return {
            ...stock,
            price: newPrice,
            isUp: isUp,
            change: `${isUp ? "+" : ""}${((changeNum / priceNum) * 100).toFixed(2)}%`,
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredStocks = stocks.filter(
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
            {lang === "en" ? "Live NSE Scanner • Sub-50ms Latency" : "लाइव NSE स्कैनर • 50ms से कम लेटेंसी"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                NIFTY 50 & <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">NSE Stock Scanners.</span>
              </>
            ) : (
              <>
                NIFTY 50 और <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">NSE स्टॉक स्कैनर।</span>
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
              ? "Scan the entire Indian equity market for real-time breakouts, unusual volume spikes, and RSI divergences. Zero screen-watching required."
              : "रीयल-टाइम ब्रेकआउट, असामान्य वॉल्यूम स्पाइक और RSI डाइवर्जेंस के लिए पूरे भारतीय इक्विटी बाजार को स्कैन करें। स्क्रीन देखने की आवश्यकता नहीं।"}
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
                <Activity className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">NSE Breakout Engine</h3>
                <p className="text-[10px] text-emerald-400 font-mono">Live Feed Active</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder="Search symbols..."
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
            <div className="hidden md:block md:col-span-2 text-right">Vol Spike</div>
            <div className="col-span-3 md:col-span-3 text-right">Signal</div>
          </div>

          {/* Table Body (Live Ticking) */}
          <div className="divide-y divide-white/5">
            <AnimatePresence>
              {filteredStocks.map((stock) => (
                <motion.div
                  key={stock.symbol}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/2 transition-colors group cursor-pointer"
                >
                  {/* Asset */}
                  <div className="col-span-4 md:col-span-3">
                    <div className="font-semibold text-white text-sm">{stock.symbol}</div>
                    <div className="text-[11px] text-zinc-500 truncate">{stock.name}</div>
                  </div>

                  {/* Price */}
                  <div className="col-span-3 md:col-span-2 text-right font-mono">
                    <div className={`text-sm font-medium ${stock.isUp ? "text-emerald-400" : "text-rose-400"}`}>
                      ₹{stock.price}
                    </div>
                    <div className={`text-[11px] ${stock.isUp ? "text-emerald-500/80" : "text-rose-500/80"}`}>
                      {stock.change}
                    </div>
                  </div>

                  {/* RSI */}
                  <div className="col-span-2 text-right font-mono text-sm text-zinc-300">
                    {stock.rsi.toFixed(1)}
                  </div>

                  {/* Vol Spike */}
                  <div className="hidden md:block md:col-span-2 text-right font-mono text-sm text-amber-400">
                    {stock.volSpike}
                  </div>

                  {/* Signal Badge */}
                  <div className="col-span-3 md:col-span-3 flex justify-end">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[10px] font-mono uppercase tracking-wide ${
                      stock.signalType === 'breakout' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' :
                      stock.signalType === 'vol-spike' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' :
                      'bg-blue-500/10 border-blue-500/30 text-blue-400'
                    }`}>
                      {stock.signalType === 'breakout' ? <Zap className="w-3 h-3" /> : 
                       stock.signalType === 'vol-spike' ? <Activity className="w-3 h-3" /> : 
                       <TrendingDown className="w-3 h-3" />}
                      {stock.signal}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          <div className="p-4 bg-[#050706] text-center border-t border-white/5">
            <Link to="/live-terminal" className="text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors inline-flex items-center gap-1">
              View all 500+ NSE Assets in Live Terminal <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-24">
          {[
            { icon: Zap, titleEn: "Instant Volume Breakouts", titleHi: "तत्काल वॉल्यूम ब्रेकआउट", descEn: "Detects when a stock breaks key resistance with >3x average volume.", descHi: "पता लगाता है जब कोई स्टॉक औसत वॉल्यूम के >3x के साथ प्रमुख प्रतिरोध को तोड़ता है।" },
            { icon: TrendingDown, titleEn: "RSI Divergence Scanner", titleHi: "RSI डाइवर्जेंस स्कैनर", descEn: "Catches potential trend reversals before they hit the mainstream charts.", descHi: "मुख्यधारा के चार्ट पर पहुंचने से पहले संभावित ट्रेंड रिवर्सल को पकड़ता है।" },
            { icon: BellRing, titleEn: "Telegram Auto-Dispatch", titleHi: "टेलीग्राम ऑटो-डिस्पैच", descEn: "Get pinged on your phone the second a setup triggers. No app required.", descHi: "सेटअप ट्रिगर होते ही अपने फोन पर पिंग प्राप्त करें। किसी ऐप की आवश्यकता नहीं।" },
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
            {lang === "en" ? "Ready to scan the NSE?" : "क्या आप NSE को स्कैन करने के लिए तैयार हैं?"}
          </h2>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto relative z-10">
            {lang === "en" 
              ? "Start your 7-day free trial. No credit card required. Experience the power of institutional scanning." 
              : "अपना 7-दिन का निःशुल्क परीक्षण शुरू करें। क्रेडिट कार्ड की आवश्यकता नहीं है। संस्थागत स्कैनिंग की शक्ति का अनुभव करें।"}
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
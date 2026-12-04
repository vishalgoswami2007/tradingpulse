import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  BookOpen,
  Search,
  Target,
  ShieldAlert,
  Play,
  X,
  ArrowRight,
  Clock,
  Zap,
  CheckCircle2,
  BarChart2,
} from "lucide-react";

// Types
type CategoryType = "all" | "breakout" | "momentum" | "reversal";

interface PlaybookType {
  id: string;
  titleEn: string;
  titleHi: string;
  category: CategoryType;
  categoryNameEn: string;
  categoryNameHi: string;
  timeframe: string;
  winRate: string;
  rr: string;
  risk: "Low" | "Medium" | "High";
  descEn: string;
  descHi: string;
  entryEn: string[];
  entryHi: string[];
  slEn: string;
  slHi: string;
  targetEn: string;
  targetHi: string;
}

const PLAYBOOKS: PlaybookType[] = [
  {
    id: "vwap-bounce",
    titleEn: "The VWAP Bounce",
    titleHi: "VWAP बाउंस रणनीति",
    category: "reversal",
    categoryNameEn: "Mean Reversion",
    categoryNameHi: "मीन रिवर्जन",
    timeframe: "15m",
    winRate: "68%",
    rr: "1:2.5",
    risk: "Medium",
    descEn: "A classic intraday setup where the price retraces to the Volume Weighted Average Price (VWAP) during a strong trend and bounces off it.",
    descHi: "एक क्लासिक इंट्राडे सेटअप जहां एक मजबूत ट्रेंड के दौरान कीमत वॉल्यूम वेटेड एवरेज प्राइस (VWAP) पर वापस आती है और उछाल लेती है।",
    entryEn: ["Price touches or dips slightly below VWAP", "RSI is above 50 (in an uptrend)", "Volume is dropping during the pullback"],
    entryHi: ["कीमत VWAP को छूती है या थोड़ी नीचे जाती है", "RSI 50 से ऊपर है (अपट्रेंड में)", "पुलबैक के दौरान वॉल्यूम गिर रहा है"],
    slEn: "Strictly below the swing low of the pullback candle.",
    slHi: "सख्ती से पुलबैक कैंडल के स्विंग लो के नीचे।",
    targetEn: "Previous day high or a 1:2 risk-reward ratio.",
    targetHi: "पिछले दिन का उच्च या 1:2 जोखिम-इनाम अनुपात।",
  },
  {
    id: "volume-ignition",
    titleEn: "Volume Ignition Breakout",
    titleHi: "वॉल्यूम इग्निशन ब्रेकआउट",
    category: "breakout",
    categoryNameEn: "Breakout",
    categoryNameHi: "ब्रेकआउट",
    timeframe: "1h / 4h",
    winRate: "72%",
    rr: "1:3",
    risk: "High",
    descEn: "When a stock consolidates for hours and suddenly breaks out with massive volume, it often signals institutional entry.",
    descHi: "जब कोई स्टॉक घंटों तक समेकित होता है और अचानक भारी वॉल्यूम के साथ ब्रेकआउट करता है, तो यह अक्सर संस्थागत प्रवेश का संकेत देता है।",
    entryEn: ["Price breaks a key resistance level", "Volume spike > 3.5x of 20-period average", "RSI crosses above 65"],
    entryHi: ["कीमत एक प्रमुख प्रतिरोध स्तर को तोड़ती है", "वॉल्यूम स्पाइक 20-अवधि औसत के > 3.5x", "RSI 65 से ऊपर क्रॉस करता है"],
    slEn: "Below the breakout candle's low.",
    slHi: "ब्रेकआउट कैंडल के लो के नीचे।",
    targetEn: "Measured move (height of the consolidation box) or swing highs.",
    targetHi: "मापा गया मूव (समेकन बॉक्स की ऊंचाई) या स्विंग हाई।",
  },
  {
    id: "rsi-divergence-fade",
    titleEn: "RSI Divergence Fade",
    titleHi: "RSI डाइवर्जेंस फेड",
    category: "reversal",
    categoryNameEn: "Trend Reversal",
    categoryNameHi: "ट्रेंड रिवर्सल",
    timeframe: "1h",
    winRate: "61%",
    rr: "1:2",
    risk: "High",
    descEn: "Catching a falling knife safely. We look for price making a lower low, but RSI making a higher low, indicating fading bearish momentum.",
    descHi: "सुरक्षित रूप से गिरती हुई कीमत को पकड़ना। हम ऐसी कीमत की तलाश करते हैं जो लोअर लो बना रही है, लेकिन RSI हायर लो बना रहा है, जो कमजोर होती मंदी की गति को दर्शाता है।",
    entryEn: ["Price makes a Lower Low (LL)", "RSI makes a Higher Low (HL)", "Volume confirms the divergence with a spike"],
    entryHi: ["कीमत लोअर लो (LL) बनाती है", "RSI हायर लो (HL) बनाता है", "वॉल्यूम स्पाइक के साथ डाइवर्जेंस की पुष्टि करता है"],
    slEn: "Just below the recent Lower Low.",
    slHi: "हाल के लोअर लो के ठीक नीचे।",
    targetEn: "The previous swing high or the 50 EMA.",
    targetHi: "पिछला स्विंग हाई या 50 EMA।",
  },
  {
    id: "crypto-momentum",
    titleEn: "Crypto Momentum Continuation",
    titleHi: "क्रिप्टो मोमेंटम कंटीन्यूएशन",
    category: "momentum",
    categoryNameEn: "Momentum",
    categoryNameHi: "मोमेंटम",
    timeframe: "4h",
    winRate: "65%",
    rr: "1:4",
    risk: "Medium",
    descEn: "Crypto markets trend hard. This playbook jumps in on the first pullback after a massive breakout on high timeframes.",
    descHi: "क्रिप्टो बाजार कड़ी मेहनत करते हैं। यह प्लेबुक उच्च समय-सीमा पर भारी ब्रेकआउट के बाद पहले पुलबैक पर कूदता है।",
    entryEn: ["Massive daily/weekly breakout", "Wait for a 3-5% pullback", "Bullish engulfing candle on 4H chart"],
    entryHi: ["भारी दैनिक/साप्ताहिक ब्रेकआउट", "3-5% पुलबैक की प्रतीक्षा करें", "4H चार्ट पर बुलिश एनगल्फिंग कैंडल"],
    slEn: "Below the 4H engulfing candle.",
    slHi: "4H एनगल्फिंग कैंडल के नीचे।",
    targetEn: "Next psychological round number (e.g., $70k for BTC).",
    targetHi: "अगला मनोवैज्ञानिक राउंड नंबर (जैसे BTC के लिए $70k)।",
  },
];

export default function TradingPlaybooksPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [activeFilter, setActiveFilter] = useState<CategoryType>("all");
  const [selectedPlaybook, setSelectedPlaybook] = useState<PlaybookType | null>(null);
  const [search, setSearch] = useState("");

  // Filter Logic
  const filteredPlaybooks = PLAYBOOKS.filter((p) => {
    const matchesCategory = activeFilter === "all" || p.category === activeFilter;
    const matchesSearch = p.titleEn.toLowerCase().includes(search.toLowerCase()) || p.titleHi.includes(search);
    return matchesCategory && matchesSearch;
  });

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
            <BookOpen className="w-3.5 h-3.5" />
            {lang === "en" ? "Quant Strategies & Setups" : "क्वांट रणनीतियां और सेटअप"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                Rule-Based <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Trading Playbooks.</span>
              </>
            ) : (
              <>
                नियम-आधारित <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">ट्रेडिंग प्लेबुक्स।</span>
              </>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-400 leading-relaxed max-w-2xl mx-auto"
          >
            {lang === "en" 
              ? "Stop guessing. Explore battle-tested setups designed by our quant desk. Configure these exact parameters in your Live Terminal scanner."
              : "अनुमान लगाना बंद करें। हमारे क्वांट डेस्क द्वारा डिज़ाइन किए गए युद्ध-परीक्षणित सेटअप का अन्वेषण करें। इन सटीक मापदंडों को अपने लाइव टर्मिनल स्कैनर में कॉन्फ़िगर करें।"}
          </motion.p>
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 max-w-5xl mx-auto">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", labelEn: "All Setups", labelHi: "सभी सेटअप" },
              { id: "breakout", labelEn: "Breakout", labelHi: "ब्रेकआउट" },
              { id: "momentum", labelEn: "Momentum", labelHi: "मोमेंटम" },
              { id: "reversal", labelEn: "Reversal", labelHi: "रिवर्सल" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id as CategoryType)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFilter === f.id
                    ? "bg-emerald-500 text-[#040605] shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    : "bg-[#090D0B] text-zinc-400 border border-white/10 hover:border-white/20 hover:text-white"
                }`}
              >
                {lang === "en" ? f.labelEn : f.labelHi}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder={lang === "en" ? "Search playbooks..." : "प्लेबुक खोजें..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#090D0B] border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50"
            />
          </div>
        </div>

        {/* Playbooks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence>
            {filteredPlaybooks.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedPlaybook(p)}
                className="group relative p-6 md:p-8 rounded-3xl bg-[#090D0B] border border-white/10 hover:border-emerald-500/40 cursor-pointer transition-all duration-300 flex flex-col justify-between h-full overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full group-hover:bg-emerald-500/10 transition-all pointer-events-none" />
                
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                      {lang === "en" ? p.categoryNameEn : p.categoryNameHi}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-1 rounded-md border ${
                      p.risk === 'High' ? 'text-rose-400 border-rose-500/20 bg-rose-500/10' : 
                      p.risk === 'Medium' ? 'text-amber-400 border-amber-500/20 bg-amber-500/10' : 
                      'text-emerald-400 border-emerald-500/20 bg-emerald-500/10'
                    }`}>
                      {p.risk} RISK
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                    {lang === "en" ? p.titleEn : p.titleHi}
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-2 leading-relaxed mb-6">
                    {lang === "en" ? p.descEn : p.descHi}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-4 text-xs font-mono text-zinc-500">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {p.timeframe}</span>
                    <span className="flex items-center gap-1.5"><Target className="w-3.5 h-3.5" /> {p.winRate} Win</span>
                    <span className="flex items-center gap-1.5"><BarChart2 className="w-3.5 h-3.5" /> {p.rr} R:R</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-[#040605] transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredPlaybooks.length === 0 && (
          <div className="text-center py-20">
            <p className="text-zinc-500">No playbooks found matching your criteria.</p>
          </div>
        )}

      </div>

      {/* Detailed Playbook Modal */}
      <AnimatePresence>
        {selectedPlaybook && (
          <div className="fixed inset-0 z-100 flex items-center justify-center px-4 py-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlaybook(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#090D0B] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-emerald-500 to-teal-500" />
              <button
                onClick={() => setSelectedPlaybook(null)}
                className="absolute top-5 right-5 text-zinc-500 hover:text-white transition-colors z-20 bg-black/20 p-1 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 md:p-10 max-h-[85vh] overflow-y-auto custom-scrollbar">
                {/* Header */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                      {lang === "en" ? selectedPlaybook.categoryNameEn : selectedPlaybook.categoryNameHi}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">Timeframe: {selectedPlaybook.timeframe}</span>
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {lang === "en" ? selectedPlaybook.titleEn : selectedPlaybook.titleHi}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {lang === "en" ? selectedPlaybook.descEn : selectedPlaybook.descHi}
                  </p>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="p-4 rounded-xl bg-[#040605] border border-white/5 text-center">
                    <div className="text-xs text-zinc-500 mb-1">Win Rate</div>
                    <div className="text-lg font-mono font-bold text-emerald-400">{selectedPlaybook.winRate}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#040605] border border-white/5 text-center">
                    <div className="text-xs text-zinc-500 mb-1">Risk / Reward</div>
                    <div className="text-lg font-mono font-bold text-white">{selectedPlaybook.rr}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#040605] border border-white/5 text-center">
                    <div className="text-xs text-zinc-500 mb-1">Risk Level</div>
                    <div className="text-lg font-mono font-bold text-amber-400">{selectedPlaybook.risk}</div>
                  </div>
                </div>

                {/* Rules Section */}
                <div className="space-y-6">
                  {/* Entry */}
                  <div className="p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-emerald-400 mb-3">
                      <Zap className="w-4 h-4" /> Entry Conditions
                    </h4>
                    <ul className="space-y-2">
                      {(lang === "en" ? selectedPlaybook.entryEn : selectedPlaybook.entryHi).map((rule, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SL & Target */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-rose-400 mb-2">
                        <ShieldAlert className="w-4 h-4" /> Stop Loss
                      </h4>
                      <p className="text-sm text-zinc-300">
                        {lang === "en" ? selectedPlaybook.slEn : selectedPlaybook.slHi}
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-blue-500/5 border border-blue-500/20">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-blue-400 mb-2">
                        <Target className="w-4 h-4" /> Target
                      </h4>
                      <p className="text-sm text-zinc-300">
                        {lang === "en" ? selectedPlaybook.targetEn : selectedPlaybook.targetHi}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <Link
                    to="/live-terminal"
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-teal-300 py-3.5 text-sm font-bold text-[#040605] transition hover:opacity-90"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    {lang === "en" ? "Configure in Live Scanner" : "लाइव स्कैनर में कॉन्फ़िगर करें"}
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <Footer/>
    </div>
  );
}
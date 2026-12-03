import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldAlert, ChevronRight, FileText, Info } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const SECTIONS = [
  {
    id: "market-risk",
    titleEn: "01. Inherent Market & Leverage Risk",
    titleHi: "01. अंतर्निहित बाजार और उत्तोलन (Leverage) जोखिम",
    contentEn: "Trading in NSE Equities, Index Derivatives (NIFTY/BANKNIFTY F&O), and Cryptocurrencies involves substantial risk of capital loss. Leveraged products like Futures & Options can wipe out your entire capital rapidly. You should carefully consider whether such trading is suitable for you in light of your financial condition.",
    contentHi: "NSE इक्विटी, इंडेक्स डेरिवेटिव (NIFTY/BANKNIFTY F&O) और क्रिप्टोकरेंसी में ट्रेडिंग करने में पूंजी हानि का पर्याप्त जोखिम होता है। फ्यूचर्स और ऑप्शंस जैसे उत्तोलित उत्पाद आपकी पूरी पूंजी को तेजी से खत्म कर सकते हैं। आपको अपनी वित्तीय स्थिति को ध्यान में रखते हुए सावधानीपूर्वक विचार करना चाहिए कि क्या ऐसी ट्रेडिंग आपके लिए उपयुक्त है।",
  },
  {
    id: "signals-not-guarantees",
    titleEn: "02. Technical Signals Are Not Guarantees",
    titleHi: "02. तकनीकी सिग्नल गारंटी नहीं हैं",
    contentEn: "Past performance shown on our 'Wall of Wins' or historical RSI/Volume breakouts do not guarantee future results. False breakouts, gap-ups, circuit limits, and liquidity issues occur frequently in live markets. TradingPulse alerts indicate technical momentum, not confirmed buy/sell orders.",
    contentHi: "हमारे 'Wall of Wins' पर दिखाया गया पिछला प्रदर्शन या ऐतिहासिक RSI/वॉल्यूम ब्रेकआउट भविष्य के परिणामों की गारंटी नहीं देते हैं। लाइव बाजारों में झूठे ब्रेकआउट, गैप-अप, सर्किट सीमा और तरलता की समस्याएं अक्सर होती हैं। TradingPulse अलर्ट तकनीकी गति का संकेत देते हैं, पुष्टि किए गए खरीद/बिक्री आदेश नहीं।",
  },
  {
    id: "user-responsibility",
    titleEn: "03. User Responsibility & Execution",
    titleHi: "03. उपयोगकर्ता की जिम्मेदारी और निष्पादन",
    contentEn: "Every trade executed based on a TradingPulse alert is solely your independent financial decision. You are responsible for setting stop-losses, managing position sizes, and adhering to SEBI (for Indian markets) or local regulatory guidelines. We are strictly a read-only alerting tool and do not place trades on your behalf.",
    contentHi: "TradingPulse अलर्ट के आधार पर निष्पादित प्रत्येक ट्रेड पूरी तरह से आपका स्वतंत्र वित्तीय निर्णय है। स्टॉप-लॉस सेट करना, पोजीशन साइज प्रबंधित करना और SEBI (भारतीय बाजारों के लिए) या स्थानीय नियामक दिशानिर्देशों का पालन करना आपकी जिम्मेदारी है। हम सख्ती से एक रीड-ओनली अलर्टिंग टूल हैं और आपकी ओर से ट्रेड नहीं करते हैं।",
  },
];

export default function RiskDisclosurePage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [activeSection, setActiveSection] = useState("market-risk");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#040605] text-white pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <Navbar/>
        {/* LEFT SIDEBAR */}
        <div className="lg:col-span-3">
          <div className="sticky top-24 space-y-8">
            <div>
              
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#090D0B] px-3 py-1 font-mono text-[10px] text-white/50">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Last Updated: Dec 2026 • v2.4
              </div>
            </div>

            <div className="flex bg-[#090D0B] border border-white/10 rounded-lg p-1 w-max">
              <button onClick={() => setLang("en")} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${lang === "en" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}>English</button>
              <button onClick={() => setLang("hi")} className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${lang === "hi" ? "bg-white/10 text-white" : "text-white/40 hover:text-white"}`}>हिंदी</button>
            </div>

            <nav className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" /> Table of Contents
              </div>
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setActiveSection(s.id)}
                  className={`flex items-center justify-between py-2 text-sm transition-colors border-l-2 pl-3 -ml-0.5 ${
                    activeSection === s.id
                      ? "border-amber-500 text-amber-400 font-medium"
                      : "border-transparent text-white/50 hover:text-white hover:border-white/20"
                  }`}
                >
                  {lang === "en" ? s.titleEn : s.titleHi}
                </a>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/10 space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-3">
                Other Legal Docs
              </div>
              <Link to="/terms" className="flex items-center justify-between text-xs text-white/50 hover:text-emerald-400 py-1.5 transition-colors">
                Terms of Service <ChevronRight className="w-3 h-3" />
              </Link>
              <Link to="/privacy" className="flex items-center justify-between text-xs text-white/50 hover:text-emerald-400 py-1.5 transition-colors">
                Privacy Policy <ChevronRight className="w-3 h-3" />
              </Link>
              <Link to="/refund-policy" className="flex items-center justify-between text-xs text-white/50 hover:text-emerald-400 py-1.5 transition-colors">
                Refund Policy <ChevronRight className="w-3 h-3" />
              </Link>
              <Link to="/cookies" className="flex items-center justify-between text-xs text-white/50 hover:text-emerald-400 py-1.5 transition-colors">
                Cookie Preferences <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-9 max-w-3xl">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-500/10 rounded-lg border border-amber-500/20">
                <AlertTriangle className="w-6 h-6 text-amber-400" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                {lang === "en" ? "Risk Disclosure" : "जोखिम प्रकटीकरण"}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/50">
              <span className="flex items-center gap-1.5"><Info className="w-3.5 h-3.5" /> Jurisdiction: India / SEBI Guidelines</span>
              <span>Effective: Dec 01, 2026</span>
            </div>
          </div>

          <div className="mb-10 p-5 rounded-xl border border-amber-500/40 bg-amber-500/10 shadow-[0_0_30px_-10px_rgba(245,158,11,0.2)]">
            <div className="flex gap-4">
              <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-amber-300 mb-1 uppercase tracking-wide">
                  {lang === "en" ? "Mandatory Risk Warning" : "अनिवार्य जोखिम चेतावनी"}
                </h3>
                <p className="text-sm text-amber-200/80 leading-relaxed font-medium">
                  {lang === "en" 
                    ? "9 out of 10 individual traders in the equity Futures & Options segment incurred net losses. Trading in derivatives and crypto involves high risk. Past performance is not indicative of future returns. Please trade responsibly."
                    : "इक्विटी फ्यूचर्स और ऑप्शंस सेगमेंट में 10 में से 9 व्यक्तिगत ट्रेडर्स को शुद्ध नुकसान हुआ है। डेरिवेटिव और क्रिप्टो में ट्रेडिंग में उच्च जोखिम होता है। पिछला प्रदर्शन भविष्य के रिटर्न का संकेत नहीं है। कृपया जिम्मेदारी से ट्रेड करें।"}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12 p-5 rounded-xl border border-white/10 bg-[#090D0B]">
            <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              {lang === "en" ? "Plain-English Summary (TL;DR)" : "सरल भाषा में सारांश (TL;DR)"}
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              {lang === "en"
                ? "Trading F&O and Crypto is risky. Our signals are technical indicators, not guaranteed profit calls. A breakout can fail. You are solely responsible for your trades, stop-losses, and capital."
                : "F&O और क्रिप्टो में ट्रेडिंग जोखिम भरा है। हमारे सिग्नल तकनीकी संकेतक हैं, गारंटीकृत लाभ कॉल नहीं। एक ब्रेकआउट विफल हो सकता है। आप अपने ट्रेडों, स्टॉप-लॉस और पूंजी के लिए पूरी तरह से जिम्मेदार हैं।"}
            </p>
          </div>

          <div className="space-y-12">
            {SECTIONS.map((s) => (
              <motion.section
                key={s.id}
                id={s.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="scroll-mt-24"
              >
                <h2 className="text-xl font-semibold text-white mb-4 border-b border-white/10 pb-2">
                  {lang === "en" ? s.titleEn : s.titleHi}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {lang === "en" ? s.contentEn : s.contentHi}
                </p>
              </motion.section>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-white/10 text-xs text-white/40 font-mono">
            {lang === "en" 
              ? "By using TradingPulse, you acknowledge that you have read, understood, and accepted this Risk Disclosure." 
              : "TradingPulse का उपयोग करके, आप स्वीकार करते हैं कि आपने इस जोखिम प्रकटीकरण को पढ़, समझ और स्वीकार कर लिया है।"}
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  );
}
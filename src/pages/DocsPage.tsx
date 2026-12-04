import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  BookOpen,
  Search,
  ChevronRight,
  ExternalLink,
  Code2,
  ShieldCheck,
  Terminal,
  Activity,
} from "lucide-react";

// TypeScript Interface for Docs
interface DocSection {
  id: string;
  titleEn: string;
  titleHi: string;
  icon: React.ElementType;
  contentEn: React.ReactNode;
  contentHi: React.ReactNode;
}

export default function DocsPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [activeSection, setActiveSection] = useState("introduction");
  const [searchQuery, setSearchQuery] = useState("");

  // Scroll progress bar logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Scrollspy logic
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      const sections = DOCS.map((s) => document.getElementById(s.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(DOCS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const DOCS: DocSection[] = [
    {
      id: "introduction",
      titleEn: "01. Introduction to TradingPulse",
      titleHi: "01. TradingPulse का परिचय",
      icon: BookOpen,
      contentEn: (
        <>
          <p className="lead text-lg text-zinc-300 mb-6">
            TradingPulse is an institutional-grade, automated market scanner and real-time breakout alert engine designed for the modern trader. 
          </p>
          <p className="mb-4">
            Unlike traditional charting platforms like <a href="https://www.tradingview.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-1">TradingView <ExternalLink className="w-3 h-3" /></a> where you manually draw lines and stare at screens for hours, TradingPulse operates entirely in the background. Our cloud-based quant engines scan over 500+ assets across the <a href="https://www.nseindia.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-1">NSE (India) <ExternalLink className="w-3 h-3" /></a> and global Crypto markets 24/7.
          </p>
          <p className="mb-6">
            When specific mathematical conditions are met (such as a sudden volume spike combined with an RSI breakout), our system dispatches a low-latency alert directly to your <a href="https://telegram.org" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-1">Telegram <ExternalLink className="w-3 h-3" /></a> or via our Webhook API. We do not hold your funds, and we do not execute trades. We are purely a read-only market intelligence tool.
          </p>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-100/80 mb-6">
            <strong>Note:</strong> TradingPulse is NOT a SEBI-registered investment advisor. All signals are algorithmic and for educational purposes only. Always do your own research before executing a trade on platforms like <a href="https://zerodha.com" target="_blank" rel="noreferrer" className="text-white font-semibold underline decoration-emerald-500/50">Zerodha</a>, Upstox, or Binance.
          </div>
        </>
      ),
      contentHi: (
        <>
          <p className="lead text-lg text-zinc-300 mb-6">
            TradingPulse एक संस्थागत-स्तर का, स्वचालित मार्केट स्कैनर और रीयल-टाइम ब्रेकआउट अलर्ट इंजन है जिसे आधुनिक व्यापारी के लिए डिज़ाइन किया गया है।
          </p>
          <p className="mb-4">
            पारंपरिक चार्टिंग प्लेटफार्मों जैसे <a href="https://www.tradingview.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-1">TradingView <ExternalLink className="w-3 h-3" /></a> के विपरीत, जहाँ आप मैन्युअल रूप से लाइनें खींचते हैं और घंटों स्क्रीन देखते हैं, TradingPulse पूरी तरह से बैकग्राउंड में काम करता है। हमारे क्लाउड-आधारित क्वांट इंजन <a href="https://www.nseindia.com" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-1">NSE (भारत) <ExternalLink className="w-3 h-3" /></a> और वैश्विक क्रिप्टो बाजारों में 500+ से अधिक संपत्तियों को 24/7 स्कैन करते हैं।
          </p>
          <p className="mb-6">
            जब विशिष्ट गणितीय स्थितियां पूरी होती हैं (जैसे अचानक वॉल्यूम स्पाइक और RSI ब्रेकआउट), तो हमारा सिस्टम सीधे आपके <a href="https://telegram.org" target="_blank" rel="noreferrer" className="text-emerald-400 hover:underline inline-flex items-center gap-1">Telegram <ExternalLink className="w-3 h-3" /></a> या हमारे Webhook API के माध्यम से कम-लेटेंसी अलर्ट भेजता है। हम आपके फंड नहीं रखते हैं, और हम ट्रेड निष्पादित नहीं करते हैं। हम विशुद्ध रूप से एक रीड-ओनली मार्केट इंटेलिजेंस टूल हैं।
          </p>
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-100/80 mb-6">
            <strong>ध्यान दें:</strong> TradingPulse SEBI-पंजीकृत निवेश सलाहकार नहीं है। सभी सिग्नल एल्गोरिदमिक हैं और केवल शैक्षिक उद्देश्यों के लिए हैं। <a href="https://zerodha.com" target="_blank" rel="noreferrer" className="text-white font-semibold underline decoration-emerald-500/50">Zerodha</a>, Upstox, या Binance जैसे प्लेटफॉर्म पर ट्रेड करने से पहले हमेशा अपना खुद का शोध करें।
          </div>
        </>
      ),
    },
    {
      id: "scanner-parameters",
      titleEn: "02. Understanding Scanner Parameters",
      titleHi: "02. स्कैनर मापदंडों को समझना",
      icon: Activity,
      contentEn: (
        <>
          <p className="mb-4">
            Our scanners use a combination of technical indicators to filter out market noise. The two most critical metrics in our engine are RSI (Relative Strength Index) and Volume Velocity.
          </p>
          <h4 className="text-white font-semibold mt-6 mb-2">RSI (Relative Strength Index)</h4>
          <p className="mb-4">
            RSI is a momentum oscillator that measures the speed and change of price movements. Traditionally, an RSI above 70 indicates an overbought condition, while below 30 is oversold. However, in a strong trend, TradingPulse looks for "RSI Dips" in an uptrend rather than pure overbought signals.
          </p>
          <h4 className="text-white font-semibold mt-6 mb-2">Volume Multiplier</h4>
          <p className="mb-4">
            Price movement is meaningless without volume. If a stock on the NSE moves up by 2% but the volume is extremely low, it's a fake breakout. TradingPulse calculates the average 20-period volume and triggers an alert only when the current volume is at least <strong>2.5x to 3x higher</strong> than the average.
          </p>
          <div className="my-8 p-6 rounded-xl bg-[#040605] border border-white/10 font-mono text-sm overflow-x-auto">
            <div className="text-zinc-500 mb-2">// Example Alert Payload</div>
            <div className="text-emerald-400">{"{"}</div>
            <div className="pl-4 text-zinc-300">"asset": <span className="text-amber-300">"BANKNIFTY"</span>,</div>
            <div className="pl-4 text-zinc-300">"rsi_14": <span className="text-amber-300">72.4</span>,</div>
            <div className="pl-4 text-zinc-300">"volume_multiplier": <span className="text-amber-300">3.4</span>,</div>
            <div className="pl-4 text-zinc-300">"trigger": <span className="text-amber-300">"BREAKOUT"</span></div>
            <div className="text-emerald-400">{"}"}</div>
          </div>
        </>
      ),
      contentHi: (
        <>
          <p className="mb-4">
            हमारे स्कैनर बाजार के शोर को फ़िल्टर करने के लिए तकनीकी संकेतकों के संयोजन का उपयोग करते हैं। हमारे इंजन में दो सबसे महत्वपूर्ण मेट्रिक्स RSI (सापेक्ष शक्ति सूचकांक) और वॉल्यूम वेलोसिटी हैं।
          </p>
          <h4 className="text-white font-semibold mt-6 mb-2">RSI (सापेक्ष शक्ति सूचकांक)</h4>
          <p className="mb-4">
            RSI एक गति थरथरानवाला है जो मूल्य आंदोलनों की गति और परिवर्तन को मापता है। पारंपरिक रूप से, 70 से ऊपर का RSI ओवरबॉट स्थिति को इंगित करता है, जबकि 30 से नीचे ओवरसोल्ड होता है। हालांकि, एक मजबूत प्रवृत्ति में, TradingPulse शुद्ध ओवरबॉट सिग्नल के बजाय अपट्रेंड में "RSI डिप्स" की तलाश करता है।
          </p>
          <h4 className="text-white font-semibold mt-6 mb-2">वॉल्यूम मल्टीप्लायर</h4>
          <p className="mb-4">
            वॉल्यूम के बिना मूल्य आंदोलन अर्थहीन है। यदि NSE पर कोई स्टॉक 2% ऊपर जाता है, लेकिन वॉल्यूम बहुत कम है, तो यह एक नकली ब्रेकआउट है। TradingPulse औसत 20-अवधि के वॉल्यूम की गणना करता है और केवल तब अलर्ट ट्रिगर करता है जब वर्तमान वॉल्यूम औसत से कम से कम <strong>2.5x से 3x अधिक</strong> हो।
          </p>
          <div className="my-8 p-6 rounded-xl bg-[#040605] border border-white/10 font-mono text-sm overflow-x-auto">
            <div className="text-zinc-500 mb-2">// उदाहरण अलर्ट पेलोड</div>
            <div className="text-emerald-400">{"{"}</div>
            <div className="pl-4 text-zinc-300">"asset": <span className="text-amber-300">"BANKNIFTY"</span>,</div>
            <div className="pl-4 text-zinc-300">"rsi_14": <span className="text-amber-300">72.4</span>,</div>
            <div className="pl-4 text-zinc-300">"volume_multiplier": <span className="text-amber-300">3.4</span>,</div>
            <div className="pl-4 text-zinc-300">"trigger": <span className="text-amber-300">"BREAKOUT"</span></div>
            <div className="text-emerald-400">{"}"}</div>
          </div>
        </>
      ),
    },
    {
      id: "webhook-setup",
      titleEn: "03. Webhook & API Integration",
      titleHi: "03. वेबहुक और API एकीकरण",
      icon: Code2,
      contentEn: (
        <>
          <p className="mb-4">
            For algorithmic traders and developers, TradingPulse offers an enterprise-grade Webhook API. Instead of just sending alerts to Telegram, you can pipe our JSON payloads directly into your own Python scripts, Node.js servers, or platforms like <a href="https://discord.com" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline inline-flex items-center gap-1">Discord <ExternalLink className="w-3 h-3" /></a> and <a href="https://slack.com" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline inline-flex items-center gap-1">Slack <ExternalLink className="w-3 h-3" /></a>.
          </p>
          <p className="mb-4">
            All webhook requests are sent via HTTP POST with an <code>application/json</code> content type. To ensure security, every request includes an <code>X-TP-Signature</code> header using HMAC-SHA256. This prevents malicious actors from spoofing TradingPulse alerts to your server.
          </p>
          <div className="mt-6">
            <Link to="/api-docs" className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-medium">
              View Full API Documentation <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </>
      ),
      contentHi: (
        <>
          <p className="mb-4">
            एल्गोरिथमिक व्यापारियों और डेवलपर्स के लिए, TradingPulse एक एंटरप्राइज़-ग्रेड Webhook API प्रदान करता है। केवल Telegram पर अलर्ट भेजने के बजाय, आप हमारे JSON पेलोड को सीधे अपनी खुद की Python स्क्रिप्ट, Node.js सर्वर, या <a href="https://discord.com" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline inline-flex items-center gap-1">Discord <ExternalLink className="w-3 h-3" /></a> और <a href="https://slack.com" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline inline-flex items-center gap-1">Slack <ExternalLink className="w-3 h-3" /></a> जैसे प्लेटफॉर्म में भेज सकते हैं।
          </p>
          <p className="mb-4">
            सभी वेबहुक अनुरोध <code>application/json</code> सामग्री प्रकार के साथ HTTP POST के माध्यम से भेजे जाते हैं। सुरक्षा सुनिश्चित करने के लिए, प्रत्येक अनुरोध में HMAC-SHA256 का उपयोग करते हुए <code>X-TP-Signature</code> हेडर शामिल होता है। यह दुर्भावनापूर्ण अभिनेताओं को आपके सर्वर पर TradingPulse अलर्ट को स्पूफ करने से रोकता है।
          </p>
          <div className="mt-6">
            <Link to="/webhook-api" className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-medium">
              पूर्ण API दस्तावेज़ीकरण देखें <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </>
      ),
    },
  ];

  // Filter docs based on search
  const filteredDocs = DOCS.filter((doc) => 
    doc.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
    doc.titleHi.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30">
        <Navbar/>
      {/* Top Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-linear-to-r from-emerald-400 to-teal-300 transform origin-left z-50"
        style={{ scaleX }}
      />

      <div className="max-w-350 mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Header */}
        <div className="max-w-4xl mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-[#090D0B] border border-white/10 rounded-2xl mb-6 shadow-2xl">
            <BookOpen className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {lang === "en" ? (
              <>Platform <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Documentation</span></>
            ) : (
              <>प्लेटफॉर्म <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">दस्तावेज़ीकरण</span></>
            )}
          </h1>
          <p className="text-lg text-zinc-400">
            {lang === "en" ? "Everything you need to master the TradingPulse scanner, from basic indicators to advanced API setups." : "बुनियादी संकेतकों से लेकर उन्नत API सेटअप तक, TradingPulse स्कैनर में महारत हासिल करने के लिए आपको जो कुछ भी चाहिए।"}
          </p>
        </div>

        {/* Main Layout: Sidebar + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT Sidebar (Nav & Search) */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-32 space-y-6">
              
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                <input
                  type="text"
                  placeholder={lang === "en" ? "Search docs..." : "दस्तावेज़ खोजें..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#090D0B] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 shadow-lg"
                />
              </div>

              {/* Language Toggle */}
              <div className="flex bg-[#090D0B] border border-white/10 rounded-lg p-1 w-max">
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

              {/* Table of Contents */}
              <nav className="space-y-1 relative border-l border-white/5">
                {filteredDocs.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSection(s.id)}
                    className={`flex items-center gap-3 py-3 pl-6 -ml-px border-l-2 text-sm transition-all duration-200 ${
                      activeSection === s.id
                        ? "border-emerald-500 text-white font-medium bg-linear-to-r from-emerald-500/10 to-transparent"
                        : "border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
                    }`}
                  >
                    <s.icon className="w-4 h-4 opacity-70" />
                    {lang === "en" ? s.titleEn : s.titleHi}
                  </a>
                ))}
              </nav>

              {/* Quick Links */}
              <div className="pt-6 border-t border-white/5">
                <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4">Helpful Links</p>
                <div className="space-y-3">
                  <Link to="/webhook-api" className="flex items-center justify-between text-sm text-zinc-500 hover:text-emerald-400 transition-colors group">
                    API Reference <Terminal className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                  <Link to="/security" className="flex items-center justify-between text-sm text-zinc-500 hover:text-emerald-400 transition-colors group">
                    Security Architecture <ShieldCheck className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                  <Link to="/contact" className="flex items-center justify-between text-sm text-zinc-500 hover:text-emerald-400 transition-colors group">
                    Need Help? Contact Us <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                  </Link>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT Content Area */}
          <div className="lg:col-span-8 max-w-4xl">
            <div className="space-y-20">
              {filteredDocs.length > 0 ? (
                filteredDocs.map((doc) => (
                  <motion.section
                    key={doc.id}
                    id={doc.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="scroll-mt-32"
                  >
                    <h2 className="text-3xl font-semibold text-white mb-6 pb-4 border-b border-white/10 flex items-center gap-3">
                      <doc.icon className="w-6 h-6 text-emerald-400" />
                      {lang === "en" ? doc.titleEn : doc.titleHi}
                    </h2>
                    <div className="text-zinc-400 leading-relaxed text-[15px] space-y-4">
                      {lang === "en" ? doc.contentEn : doc.contentHi}
                    </div>
                  </motion.section>
                ))
              ) : (
                <div className="text-center py-20">
                  <p className="text-zinc-500">No documentation found for "{searchQuery}".</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
      <Footer/>
    </div>
  );
}
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Cookie,
  ShieldCheck,
  BarChart2,
  Sliders,
  Megaphone,
  ChevronRight,
  Info,
  ArrowUp,
  Check,
  Lock,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// Interface for Policy Sections
interface SectionType {
  id: string;
  num: string;
  titleEn: string;
  titleHi: string;
  icon: React.ElementType;
  contentEn: string;
  contentHi: string;
}

const SECTIONS: SectionType[] = [
  {
    id: "what-are-cookies",
    num: "01",
    titleEn: "What are Cookies?",
    titleHi: "कुकीज़ क्या हैं?",
    icon: Info,
    contentEn: "Cookies are small text files stored on your browser that help us remember your preferences, keep you securely logged in, and understand how our scanner performs. TradingPulse uses only first-party cookies (set by our domain), not third-party tracking cookies for ads.",
    contentHi: "कुकीज़ आपके ब्राउज़र में संग्रहीत छोटी टेक्स्ट फाइलें होती हैं जो हमें आपकी प्राथमिकताओं को याद रखने, आपको सुरक्षित रूप से लॉग इन रखने और हमारे स्कैनर के प्रदर्शन को समझने में मदद करती हैं। TradingPulse केवल फर्स्ट-पार्टी कुकीज़ (हमारे डोमेन द्वारा सेट) का उपयोग करता है, विज्ञापनों के लिए थर्ड-पार्टी ट्रैकिंग कुकीज़ का नहीं।",
  },
  {
    id: "withdraw-consent",
    num: "02",
    titleEn: "How to withdraw consent?",
    titleHi: "सहमति कैसे वापस लें?",
    icon: Sliders,
    contentEn: "You can change your cookie preferences at any time using the toggle panel above. You can also clear all cookies from your browser settings, which will log you out of TradingPulse and reset your UI preferences to defaults.",
    contentHi: "आप ऊपर दिए गए टॉगल पैनल का उपयोग करके किसी भी समय अपनी कुकी प्राथमिकताओं को बदल सकते हैं। आप अपनी ब्राउज़र सेटिंग्स से सभी कुकीज़ को भी साफ़ कर सकते हैं, जिससे आप TradingPulse से लॉग आउट हो जाएंगे और आपकी UI प्राथमिकताएं डिफ़ॉल्ट पर रीसेट हो जाएंगी।",
  },
  {
    id: "third-party",
    num: "03",
    titleEn: "Third-Party Cookies",
    titleHi: "तृतीय-पक्ष कुकीज़",
    icon: ShieldCheck,
    contentEn: "We do not use third-party advertising cookies. We use trusted infrastructure providers (like Stripe for payments and Telegram for messaging) that may set essential cookies strictly necessary for their secure operation. We have no control over their specific cookie policies.",
    contentHi: "हम तृतीय-पक्ष विज्ञापन कुकीज़ का उपयोग नहीं करते हैं। हम विश्वसनीय बुनियादी ढांचा प्रदाताओं (जैसे भुगतान के लिए Stripe और मैसेजिंग के लिए Telegram) का उपयोग करते हैं जो उनके सुरक्षित संचालन के लिए सख्ती से आवश्यक आवश्यक कुकीज़ सेट कर सकते हैं। उनकी विशिष्ट कुकी नीतियों पर हमारा कोई नियंत्रण नहीं है।",
  },
];

export default function CookiePreferencesPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [saved, setSaved] = useState(false);
  const [activeSection, setActiveSection] = useState("what-are-cookies");

  // Toggle States
  const [cookies, setCookies] = useState({
    necessary: true, // Locked
    performance: true,
    preference: true,
    marketing: false,
  });

  const handleToggle = (key: keyof typeof cookies) => {
    if (key === "necessary") return; // Can't disable necessary cookies
    setCookies((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    // Here you would typically save to localStorage or backend
    setTimeout(() => setSaved(false), 3000);
  };

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Scrollspy
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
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

  const cookieTypes = [
    {
      id: "necessary",
      icon: ShieldCheck,
      titleEn: "Strictly Necessary Cookies",
      titleHi: "अत्यंत आवश्यक कुकीज़",
      descEn: "Essential for the platform to function. Handles auth sessions, CSRF tokens, and live terminal state. Cannot be disabled.",
      descHi: "प्लेटफ़ॉर्म के कार्य करने के लिए आवश्यक। प्रमाणीकरण सत्र, CSRF टोकन और लाइव टर्मिनल स्थिति को संभालता है। इन्हें बंद नहीं किया जा सकता।",
    },
    {
      id: "performance",
      icon: BarChart2,
      titleEn: "Performance & Telemetry",
      titleHi: "प्रदर्शन और टेलीमेट्री",
      descEn: "Helps us monitor scanner latency and track anonymous error reports to optimize performance.",
      descHi: "स्कैनर लेटेंसी की निगरानी और प्रदर्शन को अनुकूलित करने के लिए अनाम त्रुटि रिपोर्ट को ट्रैक करने में हमारी सहायता करता है।",
    },
    {
      id: "preference",
      icon: Sliders,
      titleEn: "Preference & UI Cookies",
      titleHi: "प्राथमिकता और UI कुकीज़",
      descEn: "Remembers your dark theme choice, last selected market (NSE/Crypto), and custom RSI slider defaults.",
      descHi: "आपके डार्क थीम विकल्प, अंतिम चयनित बाजार (NSE/क्रिप्टो) और कस्टम RSI स्लाइडर डिफ़ॉल्ट को याद रखता है।",
    },
    {
      id: "marketing",
      icon: Megaphone,
      titleEn: "Marketing & Attribution",
      titleHi: "मार्केटिंग और एट्रिब्यूशन",
      descEn: "Used to track the effectiveness of our ad campaigns (Google/Twitter). Turned off by default.",
      descHi: "हमारे विज्ञापन अभियानों (Google/Twitter) की प्रभावशीलता को ट्रैक करने के लिए उपयोग किया जाता है। डिफ़ॉल्ट रूप से बंद।",
    },
  ];

  return (
    <div className="min-h-screen bg-[#040605] text-white selection:bg-emerald-500/30">
        <Navbar/>
      {/* Top Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-linear-to-r from-emerald-400 to-teal-300 transform origin-left z-50"
        style={{ scaleX }}
      />

      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-125 h-125 bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-350 mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-[#090D0B] border border-white/10 rounded-2xl mb-6 shadow-2xl">
            <Cookie className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {lang === "en" ? (
              <>Cookie <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Preferences</span></>
            ) : (
              <>कुकी <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">प्राथमिकताएं</span></>
            )}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-mono text-zinc-400">
            <span className="flex items-center gap-2"><Lock className="w-4 h-4 text-emerald-500" /> Manage Consent</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>Effective: Dec 01, 2026</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>Version 2.4.0</span>
          </div>
        </div>

        {/* INTERACTIVE CONSENT PANEL */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-24 rounded-3xl border border-white/10 bg-[#090D0B] overflow-hidden shadow-2xl relative"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-emerald-500/50 to-teal-500/50" />
          
          <div className="p-8 md:p-10 border-b border-white/5 bg-[#070A09]">
            <h2 className="text-2xl font-semibold text-white mb-2">{lang === "en" ? "Consent Control Panel" : "सहमति नियंत्रण कक्ष"}</h2>
            <p className="text-zinc-400">{lang === "en" ? "Manage how TradingPulse uses cookies on this device." : "TradingPulse इस डिवाइस पर कुकीज़ का उपयोग कैसे करता है, यह प्रबंधित करें।"}</p>
          </div>

          <div className="divide-y divide-white/5">
            {cookieTypes.map((type) => {
              const isChecked = cookies[type.id as keyof typeof cookies];
              const isNecessary = type.id === "necessary";
              
              return (
                <div key={type.id} className="p-6 md:p-8 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center hover:bg-white/2 transition-colors">
                  <div className="flex gap-5">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <type.icon className={`w-5 h-5 ${isNecessary ? "text-zinc-400" : "text-emerald-400"}`} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold text-white">{lang === "en" ? type.titleEn : type.titleHi}</h3>
                        {isNecessary && (
                          <span className="text-[10px] font-mono bg-white/10 text-zinc-300 px-2 py-0.5 rounded border border-white/10">REQUIRED</span>
                        )}
                      </div>
                      <p className="text-sm text-zinc-500 leading-relaxed max-w-xl">{lang === "en" ? type.descEn : type.descHi}</p>
                    </div>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => handleToggle(type.id as keyof typeof cookies)}
                    disabled={isNecessary}
                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none ${
                      isChecked ? "bg-emerald-500" : "bg-zinc-700"
                    } ${isNecessary ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:ring-2 hover:ring-emerald-500/50 hover:ring-offset-2 hover:ring-offset-[#090D0B]"}`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-lg transition-transform duration-200 ease-in-out ${
                        isChecked ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-6 md:p-8 bg-[#070A09] border-t border-white/5 flex items-center justify-between">
            <span className="text-sm text-emerald-400 font-mono transition-opacity duration-300" style={{ opacity: saved ? 1 : 0 }}>
              {lang === "en" ? "Preferences saved." : "प्राथमिकताएं सहेजी गईं।"}
            </span>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-[#040605] hover:bg-emerald-400 transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              {saved ? <Check className="w-4 h-4" /> : null}
              {lang === "en" ? "Save Preferences" : "प्राथमिकताएं सहेजें"}
            </button>
          </div>
        </motion.div>

        {/* Main Grid: Sidebar + Policy Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Sticky Sidebar */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="sticky top-32">
              <div className="mb-8">
                
                
                {/* Language Toggle */}
                <div className="flex bg-[#090D0B] border border-white/10 rounded-lg p-1 w-max mb-6">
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

              <nav className="space-y-1 relative border-l border-white/5">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={() => setActiveSection(s.id)}
                    className={`flex items-center gap-4 py-3 pl-6 -ml-px border-l-2 text-sm transition-all duration-200 ${
                      activeSection === s.id
                        ? "border-emerald-500 text-white font-medium bg-linear-to-r from-emerald-500/10 to-transparent"
                        : "border-transparent text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
                    }`}
                  >
                    <span className="font-mono text-xs opacity-50">{s.num}</span>
                    {lang === "en" ? s.titleEn : s.titleHi}
                  </a>
                ))}
              </nav>

              <div className="mt-12 pt-8 border-t border-white/5">
                <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4">Other Documents</p>
                <div className="space-y-3">
                  {[
                    { name: "Terms of Service", path: "/terms" },
                    { name: "Privacy Policy", path: "/privacy" },
                    { name: "Risk Disclosure", path: "/risk-disclosure" },
                    { name: "Refund Policy", path: "/refund-policy" },
                  ].map((link) => (
                    <Link key={link.name} to={link.path} className="flex items-center justify-between text-sm text-zinc-500 hover:text-emerald-400 transition-colors group">
                      {link.name}
                      <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Policy Document Content */}
          <div className="lg:col-span-8 max-w-3xl">
            <div className="space-y-16">
              {SECTIONS.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.section
                    key={s.id}
                    id={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="scroll-mt-32"
                  >
                    <div className="flex items-start gap-5 mb-6">
                      <div className="mt-1 w-12 h-12 rounded-xl bg-[#090D0B] border border-white/10 flex items-center justify-center shrink-0 shadow-lg">
                        <Icon className="w-5 h-5 text-zinc-400" />
                      </div>
                      <div>
                        <div className="font-mono text-sm text-zinc-500 mb-1">Section {s.num}</div>
                        <h2 className="text-2xl font-semibold text-white">{lang === "en" ? s.titleEn : s.titleHi}</h2>
                      </div>
                    </div>
                    <div className="pl-0 md:pl-17">
                      <p className="text-zinc-400 leading-relaxed text-[15px]">
                        {lang === "en" ? s.contentEn : s.contentHi}
                      </p>
                    </div>
                  </motion.section>
                );
              })}
            </div>

            {/* Bottom Footer Note */}
            <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-sm text-zinc-500">
                {lang === "en" ? "Questions about our cookie usage? Contact " : "हमारे कुकी उपयोग के बारे में प्रश्न? संपर्क करें "}
                <a href="mailto:privacy@tradingpulse.in" className="text-emerald-400 hover:underline">
                  privacy@tradingpulse.in
                </a>
              </p>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" /> {lang === "en" ? "Back to top" : "ऊपर जाएं"}
              </button>
            </div>
          </div>

        </div>
      </div>
      <Footer/>
    </div>
  );
}
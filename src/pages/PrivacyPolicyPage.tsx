import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import {
  ShieldCheck,
  Info,
  ChevronRight,
  Lock,
  ArrowUp,
  Database,
  UserCheck,
  FileKey2,
  ShieldAlert,
} from "lucide-react";

// TypeScript Interface for Bilingual Content
interface SectionType {
  id: string;
  num: string;
  titleEn: string;
  titleHi: string;
  icon: React.ElementType;
  contentEn: string;
  contentHi: string;
  isCritical?: boolean;
}

const SECTIONS: SectionType[] = [
  {
    id: "zero-broker",
    num: "01",
    titleEn: "Zero Broker Credential Policy",
    titleHi: "जीरो ब्रोकर क्रेडेंशियल नीति",
    icon: ShieldCheck,
    isCritical: true,
    contentEn:
      "TradingPulse operates on a 100% read-only market data architecture. We NEVER collect, ask for, or store broker passwords, Demat PINs, or exchange trade-execution API keys. You do not need to link your Zerodha, Upstox, or Binance account to use our scanner. Your actual trading capital and broker accounts remain 100% secure and untouched.",
    contentHi:
      "TradingPulse 100% रीड-ओनली मार्केट डेटा आर्किटेक्चर पर काम करता है। हम कभी भी ब्रोकर पासवर्ड, डीमैट पिन या एक्सचेंज ट्रेड-एक्सीक्यूशन API की नहीं मांगते, एकत्र नहीं करते और न ही संग्रहीत करते हैं। हमारे स्कैनर का उपयोग करने के लिए आपको अपने Zerodha, Upstox या Binance खाते को लिंक करने की आवश्यकता नहीं है। आपकी वास्तविक ट्रेडिंग पूंजी और ब्रोकर खाते 100% सुरक्षित और अछूते रहते हैं।",
  },
  {
    id: "data-collect",
    num: "02",
    titleEn: "Data We Collect",
    titleHi: "हम कौन सा डेटा एकत्र करते हैं",
    icon: Database,
    contentEn:
      "We only collect what is strictly necessary to run the platform: Account details (Name, Email), Telegram Chat ID/Username (strictly for alert delivery), custom scanner parameters (your RSI/Volume rules), and anonymized telemetry (device type, app latency). We do not track your personal trading portfolios or financial holdings.",
    contentHi:
      "हम केवल वही एकत्र करते हैं जो सख्ती से आवश्यक है: खाता विवरण (नाम, ईमेल), टेलीग्राम चैट आईडी/उपयोगकर्ता नाम (केवल अलर्ट वितरण के लिए), कस्टम स्कैनर पैरामीटर (आपके RSI/वॉल्यूम नियम), और अनाम टेलीमेट्री (डिवाइस प्रकार, ऐप लेटेंसी)। हम आपके व्यक्तिगत ट्रेडिंग पोर्टफोलियो या वित्तीय होल्डिंग्स को ट्रैक नहीं करते हैं।",
  },
  {
    id: "protect",
    num: "03",
    titleEn: "How We Use & Protect Data",
    titleHi: "हम डेटा का उपयोग और सुरक्षा कैसे करते हैं",
    icon: Lock,
    contentEn:
      "All data is encrypted in transit using 256-bit TLS and at rest using AES-256. Passwords are hashed using Argon2. We have a strict zero-selling policy—we never sell your watchlists, trading preferences, or email addresses to third-party brokers, prop desks, or marketing agencies.",
    contentHi:
      "सभी डेटा ट्रांजिट में 256-बिट TLS और रेस्ट में AES-256 का उपयोग करके एन्क्रिप्ट किए जाते हैं। पासवर्ड Argon2 का उपयोग करके हैश किए जाते हैं। हमारी सख्त जीरो-सेलिंग नीति है—हम आपकी वॉचलिस्ट, ट्रेडिंग प्राथमिकताओं या ईमेल पतों को तीसरे पक्ष के ब्रोकर, प्रोप डेस्क या मार्केटिंग एजेंसियों को कभी नहीं बेचते हैं।",
  },
  {
    id: "rights",
    num: "04",
    titleEn: "User Rights & Data Deletion",
    titleHi: "उपयोगकर्ता अधिकार और डेटा विलोपन",
    icon: UserCheck,
    contentEn:
      "In compliance with India's DPDP Act and GDPR standards, you have the right to access, export, or permanently delete your data. You can unlink your Telegram account with one click from settings. Upon account deletion, all personal data is wiped from our active servers within 30 days, and backups within 90 days.",
    contentHi:
      "भारत के DPDP अधिनियम और GDPR मानकों का पालन करते हुए, आपके पास अपने डेटा को एक्सेस करने, निर्यात करने या स्थायी रूप से हटाने का अधिकार है। आप सेटिंग्स से एक क्लिक में अपना टेलीग्राम खाता अनलिंक कर सकते हैं। खाता हटाने पर, सभी व्यक्तिगत डेटा 30 दिनों के भीतर हमारे सक्रिय सर्वर से और 90 दिनों के भीतर बैकअप से मिटा दिए जाते हैं।",
  },
  {
    id: "third-party",
    num: "05",
    titleEn: "Third-Party Infrastructure",
    titleHi: "तृतीय-पक्ष अवसंरचना",
    icon: FileKey2,
    contentEn:
      "We use industry-standard infrastructure providers (such as AWS for cloud hosting, Razorpay/Stripe for payments, and Telegram for messaging) to deliver our service. These providers only receive the minimum data necessary to perform their specific functions and are bound by strict data processing agreements.",
    contentHi:
      "हम अपनी सेवा प्रदान करने के लिए उद्योग-मानक बुनियादी ढांचा प्रदाताओं (जैसे क्लाउड होस्टिंग के लिए AWS, भुगतान के लिए Razorpay/Stripe, और मैसेजिंग के लिए Telegram) का उपयोग करते हैं। ये प्रदाता केवल अपने विशिष्ट कार्यों को पूरा करने के लिए आवश्यक न्यूनतम डेटा प्राप्त करते हैं और सख्त डेटा प्रोसेसिंग समझौतों से बाध्य हैं।",
  },
];

export default function PrivacyPolicyPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [activeSection, setActiveSection] = useState("zero-broker");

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
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center justify-center p-3 bg-[#090D0B] border border-white/10 rounded-2xl mb-6 shadow-2xl">
            <ShieldAlert className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {lang === "en" ? (
              <>Privacy <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Policy</span></>
            ) : (
              <>गोपनीयता <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">नीति</span></>
            )}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-mono text-zinc-400">
            <span className="flex items-center gap-2"><Info className="w-4 h-4 text-emerald-500" /> Jurisdiction: India (DPDP Act)</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>Effective: Dec 01, 2026</span>
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            <span>Version 2.4.0</span>
          </div>
        </div>

        {/* Premium TL;DR Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-24 relative group"
        >
          <div className="absolute -inset-0.5 bg-linear-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
          <div className="relative p-8 md:p-10 rounded-3xl bg-[#090D0B]/90 backdrop-blur-xl border border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-semibold text-white">
                {lang === "en" ? "Zero Broker Credentials. Period." : "जीरो ब्रोकर क्रेडेंशियल्स। बस।"}
              </h2>
            </div>
            <p className="text-zinc-300 leading-relaxed text-lg font-light">
              {lang === "en" 
                ? "We will never ask for your broker password, Demat PIN, or trading API keys. Your actual trading capital and broker accounts remain 100% secure and untouched. We only collect the bare minimum data required to send you real-time breakout alerts."
                : "हम कभी भी आपका ब्रोकर पासवर्ड, डीमैट पिन या ट्रेडिंग API की नहीं मांगेंगे। आपकी वास्तविक ट्रेडिंग पूंजी और ब्रोकर खाते 100% सुरक्षित और अछूते रहते हैं। हम केवल वह न्यूनतम डेटा एकत्र करते हैं जो आपको रीयल-टाइम ब्रेकआउट अलर्ट भेजने के लिए आवश्यक है।"}
            </p>
          </div>
        </motion.div>

        {/* Main Grid: Sidebar + Content */}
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

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 bg-[#090D0B] border border-white/5 px-3 py-1.5 rounded-full w-max">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Legal Document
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
                    { name: "Risk Disclosure", path: "/risk-disclosure" },
                    { name: "Refund Policy", path: "/refund-policy" },
                    { name: "Cookies", path: "/cookies" },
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

          {/* Document Content */}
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
                        <Icon className={`w-5 h-5 ${s.isCritical ? "text-emerald-400" : "text-zinc-400"}`} />
                      </div>
                      <div>
                        <div className="font-mono text-sm text-zinc-500 mb-1">Section {s.num}</div>
                        <h2 className="text-2xl font-semibold text-white">{lang === "en" ? s.titleEn : s.titleHi}</h2>
                      </div>
                    </div>

                    {/* Critical Clause Highlight (Emerald style for Privacy) */}
                    {s.isCritical ? (
                      <div className="p-6 md:p-8 rounded-2xl bg-linear-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500" />
                        <p className="text-emerald-50/90 leading-relaxed text-[15px] relative z-10">
                          {lang === "en" ? s.contentEn : s.contentHi}
                        </p>
                      </div>
                    ) : (
                      <div className="pl-0 md:pl-17">
                        <p className="text-zinc-400 leading-relaxed text-[15px]">
                          {lang === "en" ? s.contentEn : s.contentHi}
                        </p>
                      </div>
                    )}
                  </motion.section>
                );
              })}
            </div>

            {/* Bottom Footer Note */}
            <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
              <p className="text-sm text-zinc-500">
                {lang === "en" ? "For privacy concerns or data deletion requests, contact us at " : "गोपनीयता संबंधी चिंताओं या डेटा विलोपन अनुरोधों के लिए, हमसे संपर्क करें: "}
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
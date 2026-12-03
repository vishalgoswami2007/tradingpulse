import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  Receipt,
  Info,
  ChevronRight,
  ArrowUp,
  RefreshCcw,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  FileText,
} from "lucide-react";

// TypeScript Interface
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
    id: "trial",
    num: "01",
    titleEn: "7-Day Risk-Free Trial Philosophy",
    titleHi: "7-दिवसीय जोखिम-मुक्त परीक्षण दर्शन",
    icon: ShieldCheck,
    contentEn:
      "We want you to experience the full power of TradingPulse before paying. That's why we offer a 7-day free trial with full Pro access, no credit card required. Use this time to test scanner speed, Telegram alerts, and features. Because you have ample time to evaluate, we generally do not offer refunds after a paid subscription starts.",
    contentHi:
      "हम चाहते हैं कि आप भुगतान करने से पहले TradingPulse की पूरी शक्ति का अनुभव करें। इसलिए हम पूर्ण प्रो एक्सेस के साथ 7-दिन का नि:शुल्क परीक्षण प्रदान करते हैं, जिसके लिए क्रेडिट कार्ड की आवश्यकता नहीं है। स्कैनर की गति, टेलीग्राम अलर्ट और सुविधाओं का परीक्षण करने के लिए इस समय का उपयोग करें। चूंकि आपके पास मूल्यांकन करने का पर्याप्त समय है, इसलिए सशुल्क सदस्यता शुरू होने के बाद हम आम तौर पर रिफंड प्रदान नहीं करते हैं।",
  },
  {
    id: "cancellation",
    num: "02",
    titleEn: "Subscription Cancellation",
    titleHi: "सदस्यता रद्द करना",
    icon: CheckCircle2,
    isCritical: true, // Highlighting this as it's a key user-friendly feature
    contentEn:
      "You can cancel your subscription at any time with 1-click from your account dashboard. Upon cancellation, you will not be charged again. However, you will continue to have access to your paid features until the end of your current billing cycle. We do not provide prorated refunds for partial months.",
    contentHi:
      "आप अपने खाता डैशबोर्ड से 1-क्लिक में कभी भी अपनी सदस्यता रद्द कर सकते हैं। रद्द करने पर, आपसे दोबारा शुल्क नहीं लिया जाएगा। हालाँकि, आप अपने वर्तमान बिलिंग चक्र के अंत तक अपनी सशुल्क सुविधाओं तक पहुँच बनाए रखेंगे। हम आंशिक महीनों के लिए आनुपातिक रिफंड प्रदान नहीं करते हैं।",
  },
  {
    id: "eligibility",
    num: "03",
    titleEn: "Refund Eligibility Window",
    titleHi: "रिफंड पात्रता विंडो",
    icon: RefreshCcw,
    contentEn:
      "We understand accidental renewals happen. A full refund may be granted if requested within 48 hours of an accidental annual auto-renewal, provided no substantial scanner or API usage occurred after the renewal. Refunds are processed back to the original payment method via Razorpay/Stripe.",
    contentHi:
      "हम समझते हैं कि गलती से नवीनीकरण हो सकता है। गलती से वार्षिक ऑटो-नवीनीकरण के 48 घंटे के भीतर अनुरोध किए जाने पर पूर्ण रिफंड दिया जा सकता है, बशर्ते नवीनीकरण के बाद कोई महत्वपूर्ण स्कैनर या API उपयोग न हुआ हो। रिफंड Razorpay/Stripe के माध्यम से मूल भुगतान विधि में वापस कर दिए जाते हैं।",
  },
  {
    id: "failures",
    num: "04",
    titleEn: "Payment Failures & Chargebacks",
    titleHi: "भुगतान विफलता और चार्जबैक",
    icon: CreditCard,
    contentEn:
      "If you are charged twice due to a technical glitch, the duplicate amount is automatically refunded within 5–7 business days. Initiating a bank chargeback without contacting our support first may result in immediate account suspension while the dispute is resolved.",
    contentHi:
      "यदि किसी तकनीकी गड़बड़ी के कारण आपसे दो बार शुल्क लिया जाता है, तो डुप्लिकेट राशि 5-7 कार्यदिवसों के भीतर स्वचालित रूप से वापस कर दी जाती है। पहले हमारे सहायता से संपर्क किए बिना बैंक चार्जबैक शुरू करने पर विवाद के समाधान तक खाता तुरंत निलंबित हो सकता है।",
  },
];

export default function RefundPolicyPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [activeSection, setActiveSection] = useState("trial");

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
        <div className="absolute top-0 left-1/4 w-150 h-125 bg-emerald-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-350 mx-auto px-6 pt-32 pb-24 relative z-10">
        
        {/* Header Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center justify-center p-3 bg-[#090D0B] border border-white/10 rounded-2xl mb-6 shadow-2xl">
            <Receipt className="w-8 h-8 text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {lang === "en" ? (
              <>Refund & <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Cancellation</span></>
            ) : (
              <>रिफंड और <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">रद्दीकरण</span></>
            )}
          </h1>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-mono text-zinc-400">
            <span className="flex items-center gap-2"><Info className="w-4 h-4 text-emerald-500" /> Transparent SaaS Billing</span>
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
              <FileText className="w-6 h-6 text-emerald-400" />
              <h2 className="text-xl font-semibold text-white">
                {lang === "en" ? "Plain-English Summary (TL;DR)" : "सरल भाषा में सारांश (TL;DR)"}
              </h2>
            </div>
            <p className="text-zinc-300 leading-relaxed text-lg font-light">
              {lang === "en" 
                ? "Try us for 7 days free before paying. Cancel anytime with one click. We don't do prorated refunds, but if you get accidentally charged on an annual plan, tell us within 48 hours for a full refund."
                : "भुगतान करने से पहले हमें 7 दिनों तक मुफ्त में आज़माएं। किसी भी समय एक क्लिक में रद्द करें। हम आनुपातिक रिफंड नहीं देते हैं, लेकिन अगर आपसे गलती से वार्षिक प्लान पर शुल्क लिया जाता है, तो पूर्ण रिफंड के लिए 48 घंटे के भीतर हमें बताएं।"}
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
                    { name: "Privacy Policy", path: "/privacy" },
                    { name: "Risk Disclosure", path: "/risk-disclosure" },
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

                    {/* Critical Clause Highlight (Emerald style) */}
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
                {lang === "en" ? "For billing support, contact us at " : "बिलिंग सहायता के लिए, हमसे संपर्क करें: "}
                <a href="mailto:billing@tradingpulse.in" className="text-emerald-400 hover:underline">
                  billing@tradingpulse.in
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
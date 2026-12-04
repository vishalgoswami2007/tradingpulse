import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  X,
  CheckCircle2,
  Loader2,
  Code2,
  LineChart,
  Zap,
  Globe,
  Terminal,
  Coffee,
  ChevronDown,
  ChevronUp,
  UploadCloud,
  Link as LinkIcon,
  FileText,
} from "lucide-react";

// Types
interface RoleType {
  id: string;
  titleEn: string;
  titleHi: string;
  deptEn: string;
  deptHi: string;
  location: string;
  type: string;
  experience: string;
  descEn: string;
  descHi: string;
  skills: string[];
  icon: React.ElementType;
}

const OPEN_ROLES: RoleType[] = [
  {
    id: "junior-quant",
    titleEn: "Junior Quantitative Analyst",
    titleHi: "जूनियर क्वांटिटेटिव एनालिस्ट",
    deptEn: "Quant & Research",
    deptHi: "क्वांट और रिसर्च",
    location: "Remote (India)",
    type: "Full-Time",
    experience: "1 - 3 Years",
    descEn: "Assist in backtesting breakout strategies, clean market data, and monitor daily scanner performance across NSE & Crypto.",
    descHi: "ब्रेकआउट रणनीतियों के बैकटेस्टिंग में सहायता करें, मार्केट डेटा साफ करें, और NSE और क्रिप्टो में दैनिक स्कैनर प्रदर्शन की निगरानी करें।",
    skills: ["Python", "Pandas", "Time-Series", "Basic Statistics"],
    icon: LineChart,
  },
  {
    id: "senior-quant-dev",
    titleEn: "Senior Quantitative Developer",
    titleHi: "सीनियर क्वांटिटेटिव डेवलपर",
    deptEn: "Core Engineering",
    deptHi: "कोर इंजीनियरिंग",
    location: "Remote (India)",
    type: "Full-Time",
    experience: "5+ Years",
    descEn: "Architect ultra-low latency execution engines, optimize WebSocket streams, and scale our sub-50ms alert dispatch system.",
    descHi: "अल्ट्रा-लो लेटेंसी निष्पादन इंजन आर्किटेक्ट करें, WebSocket स्ट्रीम को अनुकूलित करें, और हमारे 50ms से कम अलर्ट प्रेषण प्रणाली को स्केल करें।",
    skills: ["C++ / Rust", "Node.js", "Kafka", "WebSockets"],
    icon: Code2,
  },
  {
    id: "algo-trader",
    titleEn: "Algorithmic Trader",
    titleHi: "अल्गोरिथमिक ट्रेडर",
    deptEn: "Trading Desk",
    deptHi: "ट्रेडिंग डेस्क",
    location: "Hybrid (Mumbai)",
    type: "Full-Time",
    experience: "3 - 5 Years",
    descEn: "Execute live F&O and Crypto strategies, manage risk parameters, and provide direct feedback to the quant engineering team.",
    descHi: "लाइव F&O और क्रिप्टो रणनीतियों को निष्पादित करें, जोखिम मापदंडों का प्रबंधन करें, और क्वांट इंजीनियरिंग टीम को सीधी प्रतिक्रिया प्रदान करें।",
    skills: ["NSE F&O", "Risk Management", "PineScript", "Broker APIs"],
    icon: ActivityIcon, // Custom icon function
  },
];

function ActivityIcon(props: any) {
  return <Zap {...props} />;
}

export default function CareersPage() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // Modal & Form State
  const [selectedRole, setSelectedRole] = useState<RoleType | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    link: "",
    coverLetter: "",
    resumeUploaded: false,
  });

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const closeModal = () => {
    setSelectedRole(null);
    setIsSuccess(false);
    setForm({ name: "", email: "", phone: "", link: "", coverLetter: "", resumeUploaded: false });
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

        {/* Hero */}
        <div className="max-w-4xl mx-auto text-center mb-20 mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-8"
          >
            <Briefcase className="w-3.5 h-3.5" />
            {lang === "en" ? "We Are Hiring • Remote-First India" : "हम भर्ती कर रहे हैं • रिमोट-फर्स्ट इंडिया"}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.15] mb-6"
          >
            {lang === "en" ? (
              <>
                Build Low-Latency <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">Market Infrastructure.</span>
              </>
            ) : (
              <>
                लो-लेटेंसी मार्केट <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300">इंफ्रास्ट्रक्चर बनाएं।</span>
              </>
            )}
          </motion.h1>
        </div>

        {/* Perks Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24 max-w-5xl mx-auto">
          {[
            { icon: Globe, titleEn: "100% Remote", titleHi: "100% रिमोट", descEn: "Async-first culture", descHi: "एसिंक-फर्स्ट संस्कृति" },
            { icon: Zap, titleEn: "High Ownership", titleHi: "उच्च स्वामित्व", descEn: "Revenue share & equity", descHi: "राजस्व हिस्सेदारी और इक्विटी" },
            { icon: LineChart, titleEn: "Pro Trading Stipend", titleHi: "प्रो ट्रेडिंग भत्ता", descEn: "For your own F&O setup", descHi: "आपके खुद के F&O सेटअप के लिए" },
            { icon: Coffee, titleEn: "Zero Bureaucracy", titleHi: "जीरो ब्यूरोक्रेसी", descEn: "Ship code daily", descHi: "रोजाना कोड शिप करें" },
          ].map((perk, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="p-5 rounded-2xl bg-[#090D0B] border border-white/10 text-center hover:border-emerald-500/30 transition-colors"
            >
              <perk.icon className="w-5 h-5 text-emerald-400 mx-auto mb-3" />
              <h3 className="text-sm font-semibold text-white mb-1">{lang === "en" ? perk.titleEn : perk.titleHi}</h3>
              <p className="text-[11px] text-zinc-500 font-mono">{lang === "en" ? perk.descEn : perk.descHi}</p>
            </motion.div>
          ))}
        </div>

        {/* Open Roles List */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
            <Terminal className="w-5 h-5 text-emerald-400" />
            {lang === "en" ? "Open Positions" : "खुली स्थितियां"}
          </h2>
          
          <div className="space-y-4">
            {OPEN_ROLES.map((role, i) => {
              const isExpanded = expandedId === role.id;
              return (
                <motion.div
                  key={role.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group rounded-3xl bg-[#090D0B] border border-white/10 hover:border-emerald-500/30 transition-all overflow-hidden relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[50px] rounded-full group-hover:bg-emerald-500/10 transition-all pointer-events-none" />
                  
                  {/* Card Header */}
                  <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10 cursor-pointer" onClick={() => setExpandedId(isExpanded ? null : role.id)}>
                    <div className="flex gap-5">
                      <div className="w-12 h-12 rounded-xl bg-[#040605] border border-white/10 flex items-center justify-center shrink-0">
                        <role.icon className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-white group-hover:text-emerald-400 transition-colors flex items-center gap-3">
                          {lang === "en" ? role.titleEn : role.titleHi}
                          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/20">
                            {role.experience}
                          </span>
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-mono text-zinc-500">
                          <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" /> {lang === "en" ? role.deptEn : role.deptHi}</span>
                          <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> {role.location}</span>
                          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {role.type}</span>
                        </div>
                      </div>
                    </div>

                    <button className="shrink-0 flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-all w-full md:w-auto mt-2 md:mt-0">
                      {isExpanded ? (lang === "en" ? "Read Less" : "कम पढ़ें") : (lang === "en" ? "Read More" : "और पढ़ें")}
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Expandable Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="relative z-10"
                      >
                        <div className="px-6 md:px-8 pb-8 pt-2 border-t border-white/5 mt-2">
                          <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-2xl mt-4">
                            {lang === "en" ? role.descEn : role.descHi}
                          </p>
                          
                          <div className="mb-8">
                            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                              {lang === "en" ? "Required Skills" : "आवश्यक कौशल"}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {role.skills.map((skill, idx) => (
                                <span key={idx} className="text-xs font-medium bg-white/5 border border-white/10 text-zinc-300 px-3 py-1.5 rounded-lg flex items-center gap-2">
                                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-4 mt-6">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedRole(role);
                              }}
                              className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-teal-300 px-8 py-3 text-sm font-bold text-[#040605] transition hover:opacity-90 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                            >
                              {lang === "en" ? "Apply for this Role" : "इस भूमिका के लिए आवेदन करें"}
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Advanced Professional Apply Modal */}
      <AnimatePresence>
        {selectedRole && (
          <div className="fixed inset-0 z-100 flex items-center justify-center px-4 py-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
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
                onClick={closeModal}
                className="absolute top-5 right-5 text-zinc-500 hover:text-white transition-colors z-20 bg-black/20 p-1 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {!isSuccess ? (
                <div className="p-6 md:p-10 max-h-[85vh] overflow-y-auto custom-scrollbar">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {lang === "en" ? "Apply for" : "आवेदन करें:"} <span className="text-emerald-400">{lang === "en" ? selectedRole.titleEn : selectedRole.titleHi}</span>
                    </h3>
                    <p className="text-sm text-zinc-400">Please fill out the professional application form below.</p>
                  </div>

                  <form onSubmit={handleApplySubmit} className="space-y-6">
                    {/* Personal Info */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 border-b border-white/10 pb-2">1. Personal Details</h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1.5">Full Name *</label>
                          <input
                            type="text" required value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1.5">Email Address *</label>
                          <input
                            type="email" required value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                          />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-zinc-400 mb-1.5">Phone Number</label>
                          <input
                            type="tel" value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            placeholder="+91"
                            className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                          />
                        </div>
                        <div>
                          <label className=" text-xs text-zinc-400 mb-1.5 flex items-center gap-1.5"><LinkIcon className="w-3.5 h-3.5" /> LinkedIn / GitHub / Portfolio</label>
                          <input
                            type="url" value={form.link}
                            onChange={(e) => setForm({ ...form, link: e.target.value })}
                            placeholder="https://"
                            className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500/50"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Resume Upload */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 border-b border-white/10 pb-2">2. Resume / CV</h4>
                      <div 
                        onClick={() => setForm({ ...form, resumeUploaded: true })}
                        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
                          form.resumeUploaded ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/10 hover:border-white/20 bg-[#040605]"
                        }`}
                      >
                        {form.resumeUploaded ? (
                          <div className="flex items-center justify-center gap-2 text-emerald-400 font-medium text-sm">
                            <FileText className="w-5 h-5" /> Resume_Attached.pdf
                            <CheckCircle2 className="w-4 h-4 ml-2" />
                          </div>
                        ) : (
                          <>
                            <UploadCloud className="w-8 h-8 text-zinc-500 mx-auto mb-2" />
                            <p className="text-sm text-zinc-300">Click to upload or drag & drop</p>
                            <p className="text-xs text-zinc-500 mt-1">PDF, DOCX up to 5MB</p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Cover Letter */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 border-b border-white/10 pb-2">3. Additional Info</h4>
                      <div>
                        <label className="block text-xs text-zinc-400 mb-1.5">Why are you a good fit for this role?</label>
                        <textarea
                          required rows={4} value={form.coverLetter}
                          onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                          placeholder="Briefly describe your relevant experience..."
                          className="w-full bg-[#040605] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/50 resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit" disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-400 to-teal-300 py-3.5 text-sm font-bold text-[#040605] transition hover:opacity-90 mt-2"
                    >
                      {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                      {isSubmitting ? (lang === "en" ? "Submitting Application..." : "आवेदन जमा हो रहा है...") : (lang === "en" ? "Submit Application" : "आवेदन जमा करें")}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="p-10 text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{lang === "en" ? "Application Submitted!" : "आवेदन जमा हो गया!"}</h3>
                  <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed">
                    {lang === "en" 
                      ? "Thank you for applying. Our engineering team will review your profile and resume, and get back to you within 48 hours."
                      : "आवेदन करने के लिए धन्यवाद। हमारी इंजीनियरिंग टीम आपकी प्रोफ़ाइल और रेज़्यूमे की समीक्षा करेगी, और 48 घंटे के भीतर आपसे संपर्क करेगी।"}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
     <Footer/>
    </div>
  );
}
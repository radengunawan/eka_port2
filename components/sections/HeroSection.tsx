"use client";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, ArrowDown } from "lucide-react";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";

const CHIPS_EN = ["Embedded Linux", "GPON / FTTx", "L2/L3 Protocols", "C Firmware Dev"];
const CHIPS_ZH = ["嵌入式 Linux", "GPON / FTTx", "L2/L3 協議", "C 韌體開發"];

export default function HeroSection() {
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const d         = isZh ? zhData : resumeData;
  const ui        = zhData.ui;
  const CHIPS     = isZh ? CHIPS_ZH : CHIPS_EN;

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <div className={`absolute inset-0 -z-10 pointer-events-none ${isDark ? "bg-black" : "bg-[#f5f5f7]"}`} />
      <div className={`absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full blur-[140px] pointer-events-none opacity-30 ${isDark ? "bg-blue-600" : "bg-blue-400"}`} />
      <div className="absolute -z-10 bottom-0 right-0 w-[500px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-15 bg-purple-500" />

      <div className="container-max section-padding pt-28 md:pt-36 flex-1 flex flex-col justify-center">

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center gap-2 mb-8">
          <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
            isDark ? "bg-white/8 border-white/12 text-white/80" : "bg-black/5 border-black/8 text-black/60"
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent-blue))] animate-pulse-blue" />
            {isZh ? ui.availableForWork : "Available for Work"}
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.25, 0.1, 0.25, 1] }}
          className={`sf-display text-[clamp(3rem,10vw,7rem)] mb-3 ${isDark ? "text-white" : "text-black"}`}>
          {resumeData.name}
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-[clamp(1.1rem,3vw,1.75rem)] font-medium tracking-tight mb-6 text-[hsl(var(--accent-blue))]">
          {d.title}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="flex flex-wrap gap-2 mb-8">
          {CHIPS.map((c) => (
            <span key={c} className={`text-[13px] font-normal px-3 py-1 rounded-full border ${
              isDark ? "border-white/14 text-white/55 bg-white/5" : "border-black/10 text-black/50 bg-black/4"
            }`}>{c}</span>
          ))}
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={`max-w-[540px] text-[17px] md:text-[19px] leading-relaxed font-light mb-10 ${
            isDark ? "text-white/55" : "text-black/50"
          }`}>
          {isZh
            ? <>2 年以上 GPON/FTTx ONU 韌體開發經驗，專注嵌入式 Linux 與 L2/L3 協議實作。{" "}
                <span className={isDark ? "text-white/80 font-normal" : "text-black/75 font-normal"}>功耗降至基準值 54%。</span>{" "}
                <span className={isDark ? "text-white/80 font-normal" : "text-black/75 font-normal"}>韌體正常運行率 99.9%。</span>{" "}
                <span className={isDark ? "text-white/80 font-normal" : "text-black/75 font-normal"}>故障排除時間減少 50%。</span></>
            : <>2+ years developing ONU/CPE firmware for GPON/FTTx broadband devices on embedded Linux.{" "}
                <span className={isDark ? "text-white/80 font-normal" : "text-black/75 font-normal"}>Power cut to 54% of baseline.</span>{" "}
                <span className={isDark ? "text-white/80 font-normal" : "text-black/75 font-normal"}>99.9% firmware uptime.</span>{" "}
                <span className={isDark ? "text-white/80 font-normal" : "text-black/75 font-normal"}>Troubleshooting time cut by 50%.</span></>
          }
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.38 }}
          className="flex flex-wrap gap-3 mb-12">
          <a href="#contact"
            className="inline-flex items-center px-6 py-3 bg-[hsl(var(--accent-blue))] text-white text-[17px] font-semibold rounded-ios-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-mac-2">
            {isZh ? ui.getInTouch : "Get in Touch"}
          </a>
          <a href="#projects"
            className={`inline-flex items-center px-6 py-3 text-[17px] font-semibold rounded-ios-lg active:scale-[0.98] transition-all border ${
              isDark ? "bg-white/10 text-white border-white/10 hover:bg-white/15" : "bg-black/6 text-black border-black/8 hover:bg-black/10"
            }`}>
            {isZh ? ui.viewWork : "View Work"}
          </a>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.52 }}
          className="flex flex-wrap items-center gap-5">
          {[
            { icon: Github,   href: resumeData.github },
            { icon: Linkedin, href: resumeData.linkedin },
            { icon: Mail,     href: `mailto:${resumeData.email}` },
          ].map(({ icon: Icon, href }) => (
            <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className={`transition-opacity hover:opacity-60 ${isDark ? "text-white/40" : "text-black/35"}`}>
              <Icon size={18} strokeWidth={1.75} />
            </a>
          ))}
          <span className={`w-px h-4 ${isDark ? "bg-white/15" : "bg-black/12"}`} />
          <span className={`flex items-center gap-1.5 text-[13px] ${isDark ? "text-white/35" : "text-black/35"}`}>
            <MapPin size={12} strokeWidth={1.75} />
            {isZh ? zhData.location : resumeData.location}
          </span>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 ${isDark ? "text-white/20" : "text-black/20"}`}>
        <span className="text-[11px] font-medium tracking-widest uppercase">
          {isZh ? ui.scroll : "Scroll"}
        </span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}>
          <ArrowDown size={13} strokeWidth={1.75} />
        </motion.div>
      </motion.div>
    </section>
  );
}

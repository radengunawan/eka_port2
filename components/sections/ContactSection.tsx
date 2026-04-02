"use client";
import { motion } from "framer-motion";
import { useFadeInView } from "@/hooks/useFadeInView";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";
import { Mail, Phone, MapPin, Github, Linkedin, BookOpen } from "lucide-react";

export default function ContactSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const ui        = zhData.ui;

  const bg       = isDark ? "bg-black" : "bg-white";
  const card     = isDark ? "bg-[hsl(0,0%,11%)]" : "bg-[#f5f5f7]";
  const border   = isDark ? "border-white/8" : "border-black/6";
  const label    = isDark ? "text-white/35" : "text-black/35";
  const title    = isDark ? "text-white" : "text-black";
  const sub      = isDark ? "text-white/70" : "text-black/65";
  const rowHover = isDark ? "hover:bg-white/5 active:bg-white/8" : "hover:bg-black/3 active:bg-black/5";

  const links = [
    { icon: Mail,     label: isZh ? ui.email    : "Email",    value: resumeData.email,    href: `mailto:${resumeData.email}` },
    { icon: Phone,    label: isZh ? ui.phone    : "Phone",    value: resumeData.phone,    href: `tel:${resumeData.phone}` },
    { icon: MapPin,   label: isZh ? ui.location : "Location", value: isZh ? zhData.location : resumeData.location, href: "https://maps.google.com/?q=Taipei,Taiwan" },
    { icon: Github,   label: "GitHub",   value: "radengunawan",  href: resumeData.github },
    { icon: Linkedin, label: "LinkedIn", value: "eka-gun-tw",    href: resumeData.linkedin },
    { icon: BookOpen, label: "Medium",   value: "@send.raden",   href: resumeData.medium },
  ];

  return (
    <section id="contact" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25,0.1,0.25,1] }} className="mb-10">
          <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
            {isZh ? ui.contact : "Contact"}
          </p>
          <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
            {isZh ? ui.contactTitle : "Get in Touch"}
          </h2>
          <p className={`text-[15px] mt-2 ${label}`}>
            {isZh ? ui.contactSubtitle : "Available immediately. Open to full-time, contract, or consulting roles."}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 items-start">

          <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25,0.1,0.25,1] }}
            className={`mac-card border ${border} ${card} overflow-hidden`}>
            {links.map((lk, i) => (
              <a key={i} href={lk.href}
                target={lk.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`flex items-center gap-4 px-5 py-4 transition-colors ${rowHover} ${
                  i < links.length - 1 ? `border-b ${border}` : ""
                }`}>
                <span className="w-8 h-8 rounded-ios-sm bg-[hsl(var(--accent-blue)/0.12)] flex items-center justify-center flex-shrink-0">
                  <lk.icon size={15} strokeWidth={1.75} className="text-[hsl(var(--accent-blue))]" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className={`text-[11px] font-semibold tracking-widest uppercase ${label}`}>{lk.label}</p>
                  <p className={`text-[15px] truncate ${sub}`}>{lk.value}</p>
                </div>
                <span className={`text-[16px] ${label}`}>›</span>
              </a>
            ))}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.25,0.1,0.25,1] }}
            className={`mac-card border ${border} ${card} p-6 md:p-8`}>
            <div className="w-12 h-12 rounded-ios-lg bg-[hsl(var(--accent-blue))] flex items-center justify-center mb-5 shadow-mac-2">
              <Mail size={22} strokeWidth={1.75} className="text-white" />
            </div>
            <h3 className={`text-[22px] font-semibold tracking-tight mb-2 ${title}`}>
              {isZh ? ui.letsWork : "Let's work together"}
            </h3>
            <p className={`text-[15px] leading-relaxed mb-6 ${label}`}>
              {isZh ? ui.letsWorkSub : "Immediate availability. Based in Taipei, Taiwan. Open to relocation."}
            </p>
            <div className={`flex items-center gap-2 mb-6 px-3.5 py-2.5 rounded-ios border ${border} ${isDark ? "bg-white/4" : "bg-black/3"}`}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-blue" />
              <span className={`text-[13px] font-medium ${sub}`}>
                {isZh ? ui.availableNow : "Available now — Immediate start"}
              </span>
            </div>
            <a href={`mailto:${resumeData.email}`}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-[hsl(var(--accent-blue))] text-white text-[15px] font-semibold rounded-ios-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-mac-2">
              <Mail size={16} strokeWidth={2} />
              {isZh ? ui.sendEmail : "Send an Email"}
            </a>
            <p className={`mt-3 text-center text-[12px] ${label}`}>{resumeData.email}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

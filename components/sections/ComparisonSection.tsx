"use client";
import { motion } from "framer-motion";
import { useFadeInView } from "@/hooks/useFadeInView";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";
import { CheckCircle2, MinusCircle } from "lucide-react";

export default function ComparisonSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const d         = isZh ? zhData : resumeData;
  const ui        = zhData.ui;

  const bg     = isDark ? "bg-[hsl(0,0%,4%)]" : "bg-[#f5f5f7]";
  const card   = isDark ? "bg-[hsl(0,0%,11%)]" : "bg-white";
  const border = isDark ? "border-white/8" : "border-black/6";
  const label  = isDark ? "text-white/35" : "text-black/35";
  const body   = isDark ? "text-white/55" : "text-black/50";
  const title  = isDark ? "text-white" : "text-black";
  const rowBg  = isDark ? "hover:bg-white/4" : "hover:bg-black/2";

  return (
    <section id="comparison" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25,0.1,0.25,1] }} className="mb-10">
          <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
            {isZh ? ui.differentiators : "Differentiators"}
          </p>
          <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
            {isZh ? ui.meVsOthers : "Me vs Others"}
          </h2>
          <p className={`text-[15px] mt-2 ${label}`}>
            {isZh ? ui.meVsOthersSubtitle : "How I think and work differently from a typical engineer."}
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.25,0.1,0.25,1] }}
          className={`mac-card border ${border} ${card} overflow-hidden`}>

          <div className={`hidden md:grid grid-cols-[1fr_2fr_2fr] px-5 py-2.5 border-b ${border} ${isDark ? "bg-white/3" : "bg-black/2"}`}>
            <span className={`text-[11px] font-semibold tracking-widest uppercase ${label}`}>
              {isZh ? ui.trait : "Trait"}
            </span>
            <span className={`text-[11px] font-semibold tracking-widest uppercase pl-4 ${label} flex items-center gap-1.5`}>
              <CheckCircle2 size={11} className="text-[hsl(var(--accent-blue))]" /> {isZh ? ui.eka : "Eka"}
            </span>
            <span className={`text-[11px] font-semibold tracking-widest uppercase pl-4 ${label} flex items-center gap-1.5`}>
              <MinusCircle size={11} /> {isZh ? ui.typicalEngineer : "Typical Engineer"}
            </span>
          </div>

          {d.meVsOther.map((row, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: -12 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.06 }}
              className={`transition-colors ${rowBg} ${i < d.meVsOther.length - 1 ? `border-b ${border}` : ""}`}>

              <div className="md:hidden px-5 py-4 space-y-2">
                <p className="text-[13px] font-semibold text-[hsl(var(--accent-blue))]">{row.trait}</p>
                <div className={`flex gap-2 text-[13px] ${body}`}>
                  <CheckCircle2 size={13} className="text-[hsl(var(--accent-blue))] mt-0.5 flex-shrink-0" />
                  {row.me}
                </div>
                <div className={`flex gap-2 text-[13px] ${label}`}>
                  <MinusCircle size={13} className="mt-0.5 flex-shrink-0 opacity-40" />
                  {row.other}
                </div>
              </div>

              <div className="hidden md:grid grid-cols-[1fr_2fr_2fr] px-5 py-4 gap-4">
                <span className={`text-[13px] font-medium ${label} self-center`}>{row.trait}</span>
                <div className={`flex gap-2 text-[13px] leading-relaxed ${body} pl-4`}>
                  <CheckCircle2 size={13} className="text-[hsl(var(--accent-blue))] mt-0.5 flex-shrink-0" />
                  {row.me}
                </div>
                <div className={`flex gap-2 text-[13px] leading-relaxed ${label} pl-4`}>
                  <MinusCircle size={13} className="mt-0.5 flex-shrink-0 opacity-40" />
                  {row.other}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

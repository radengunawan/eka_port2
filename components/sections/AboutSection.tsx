"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useFadeInView } from "@/hooks/useFadeInView";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";

export default function AboutSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const d         = isZh ? zhData : resumeData;
  const ui        = zhData.ui;

  const bg     = isDark ? "bg-[hsl(0,0%,4%)]"  : "bg-[#f5f5f7]";
  const card   = isDark ? "bg-[hsl(0,0%,11%)]" : "bg-white";
  const border = isDark ? "border-white/8"      : "border-black/6";
  const label  = isDark ? "text-white/35"       : "text-black/35";
  const body   = isDark ? "text-white/55"       : "text-black/50";
  const title  = isDark ? "text-white"          : "text-black";
  const sub    = isDark ? "text-white/75"       : "text-black/70";

  const stats = [
    { label: isZh ? ui.yearsExp : "Years Exp.", value: "2+" },
    { label: isZh ? "韌體正常運行率" : "Firmware Uptime", value: "99.9%" },
    { label: isZh ? "功耗降低" : "Power Cut",    value: "54%" },
    { label: isZh ? "故障排除提速" : "Faster Debug",      value: "50%" },
  ];

  const metaRows = [
    [isZh ? ui.location   : "Location",    isZh ? zhData.location     : resumeData.location],
    [isZh ? "到職時間"    : "Availability", isZh ? zhData.availability : resumeData.availability],
    [isZh ? ui.email      : "Email",        resumeData.email],
    [isZh ? ui.languages  : "Languages",    isZh ? ui.langValue : "EN · ID · 中文(Basic)"],
  ];

  return (
    <section id="about" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>

        {/* Section heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25,0.1,0.25,1] }} className="mb-10">
          <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
            {isZh ? ui.about : "About"}
          </p>
          <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
            {isZh ? ui.whoIAm : "Who I Am"}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-5">

          {/* ── Summary card — now with photo ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.25,0.1,0.25,1] }}
            className={`md:col-span-3 mac-card ${card} border ${border} overflow-hidden`}>

            {/* Photo + text side-by-side on md+, stacked on mobile */}
            <div className="flex flex-col sm:flex-row">

              {/* Photo */}
              <div className="sm:w-[200px] sm:flex-shrink-0 relative">
                <div className="sm:h-full h-[220px] relative">
                  <Image
                    src="/avatar.png"
                    alt={resumeData.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 100vw, 200px"
                    priority
                  />
                  {/* Subtle gradient fade into card on the right edge (sm+) */}
                  <div className={`hidden sm:block absolute inset-y-0 right-0 w-8 bg-gradient-to-r ${
                    isDark ? "from-transparent to-[hsl(0,0%,11%)]" : "from-transparent to-white"
                  }`} />
                </div>
              </div>

              {/* Summary text */}
              <div className="flex-1 p-6 md:p-8">
                <p className={`text-[17px] leading-relaxed font-light ${body}`}>{d.summary}</p>
              </div>
            </div>

            {/* Meta rows */}
            <div className={`px-6 md:px-8 pb-6 md:pb-8 border-t ${border} pt-5 grid grid-cols-2 gap-4`}>
              {metaRows.map(([k, v]) => (
                <div key={k}>
                  <div className={`text-[11px] font-medium tracking-widest uppercase mb-0.5 ${label}`}>{k}</div>
                  <div className={`text-[15px] ${sub} truncate`}>{v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Stats + Education ── */}
          <div className="md:col-span-2 grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.15 + i * 0.07, ease: [0.25,0.1,0.25,1] }}
                className={`mac-card p-5 flex flex-col justify-between ${card} border ${border} min-h-[110px]`}>
                <div className="sf-numeral text-[2.25rem] leading-none text-[hsl(var(--accent-blue))]">{s.value}</div>
                <div className={`text-[12px] font-medium ${label} mt-2`}>{s.label}</div>
              </motion.div>
            ))}

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.45, ease: [0.25,0.1,0.25,1] }}
              className={`col-span-2 mac-card p-5 ${card} border ${border}`}>
              <div className={`text-[11px] font-medium tracking-widest uppercase mb-3 ${label}`}>
                {isZh ? ui.education : "Education"}
              </div>
              <div className="space-y-3">
                {d.education.map((ed, i) => (
                  <div key={i} className={`flex flex-col ${i < d.education.length - 1 ? `pb-3 border-b ${border}` : ""}`}>
                    <span className={`text-[15px] font-medium ${sub}`}>{ed.school}</span>
                    <span className={`text-[12px] ${label}`}>{ed.degree}</span>
                    {ed.notes && <span className={`text-[11px] ${label} mt-0.5`}>{ed.notes}</span>}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

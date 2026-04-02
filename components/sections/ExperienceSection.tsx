"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useFadeInView } from "@/hooks/useFadeInView";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";
import { ChevronLeft, ChevronRight, Briefcase } from "lucide-react";
import { useHorizontalSlider } from "@/hooks/useHorizontalSlider";

const LOGOS = [
  { src: "/comtrend.png", alt: "Comtrend" },
  { src: "/quadrep.png",  alt: "Quadrep"  },
  { src: "/celerate.png", alt: "Celerate"  },
];

export default function ExperienceSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const d         = isZh ? zhData : resumeData;
  const ui        = zhData.ui;

  const { scrollRef, current, cardWidth, GAP, total, prev, next, scrollTo } =
    useHorizontalSlider(d.experience.length);

  const bg     = isDark ? "bg-[hsl(0,0%,4%)]"  : "bg-[#f5f5f7]";
  const card   = isDark ? "bg-[hsl(0,0%,11%)]" : "bg-white";
  const border = isDark ? "border-white/8"      : "border-black/6";
  const label  = isDark ? "text-white/35"       : "text-black/35";
  const body   = isDark ? "text-white/55"       : "text-black/50";
  const title  = isDark ? "text-white"          : "text-black";
  const sub    = isDark ? "text-white/50"       : "text-black/45";

  const subtitle = isZh
    ? "從小型專案到真實挑戰——每一段經歷都讓我成長為更好的工程師與問題解決者。"
    : "From small gigs to real-world challenges — each experience helped me grow as a builder and problem-solver.";

  const containerW = scrollRef.current?.clientWidth ?? 0;
  const sidePad    = containerW > 0 ? Math.round(containerW * 0.09) : 0;

  return (
    <section id="experience" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25,0.1,0.25,1] }}
          className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
              {isZh ? ui.experience : "Experience"}
            </p>
            <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
              {isZh ? ui.workHistory : "Work History"}
            </h2>
            <p className={`text-[15px] mt-3 max-w-xl leading-relaxed ${sub}`}>{subtitle}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 pb-1">
            <button onClick={prev} disabled={current === 0} aria-label="Previous"
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-ios border transition-all ${current === 0 ? isDark ? "border-white/8 text-white/20 cursor-not-allowed" : "border-black/6 text-black/20 cursor-not-allowed" : isDark ? "border-white/15 text-white/65 hover:bg-white/8 hover:text-white" : "border-black/12 text-black/55 hover:bg-black/5 hover:text-black"}`}>
              <ChevronLeft size={14} strokeWidth={2} />{isZh ? "上一個" : "Prev"}
            </button>
            <button onClick={next} disabled={current === total - 1} aria-label="Next"
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold rounded-ios border transition-all ${current === total - 1 ? isDark ? "border-white/8 text-white/20 cursor-not-allowed" : "border-black/6 text-black/20 cursor-not-allowed" : isDark ? "border-white/20 text-white hover:bg-white/8" : "border-black/15 text-black hover:bg-black/5"}`}>
              {isZh ? "下一個" : "Next"}<ChevronRight size={14} strokeWidth={2} />
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.25,0.1,0.25,1] }}>

          <div ref={scrollRef} className="flex overflow-x-auto"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none", msOverflowStyle: "none", paddingLeft: `${sidePad}px`, paddingRight: `${sidePad}px`, gap: `${GAP}px` }}>

            {d.experience.map((job, ji) => {
              const logo     = LOGOS[ji];
              const isFocused = ji === current;
              return (
                <div key={ji}
                  style={{ scrollSnapAlign: "center", minWidth: cardWidth > 0 ? `${cardWidth}px` : "82%", width: cardWidth > 0 ? `${cardWidth}px` : "82%", flexShrink: 0, transition: "opacity 0.3s ease, transform 0.3s ease", opacity: isFocused ? 1 : 0.35, transform: isFocused ? "scale(1)" : "scale(0.97)", cursor: isFocused ? "default" : "pointer" }}
                  onClick={() => !isFocused && scrollTo(ji)}>
                  <div className={`mac-card border ${border} ${card} p-6 md:p-8 flex flex-col h-full`}>
                    <div className="flex items-start justify-between mb-5">
                      <div>
                        <h3 className={`text-[20px] font-semibold tracking-tight mb-1 ${title}`}>{job.role}</h3>
                        <p className={`text-[14px] ${label}`}>{job.location}</p>
                        <p className="text-[13px] font-medium mt-1 text-[hsl(var(--accent-blue))]">{job.period}</p>
                      </div>
                      <Briefcase size={18} strokeWidth={1.5} className={`${label} flex-shrink-0 mt-1`} />
                    </div>
                    <div className={`w-full h-px mb-5 ${isDark ? "bg-white/8" : "bg-black/6"}`} />
                    <ul className="space-y-3 flex-1">
                      {job.highlights.map((h, hi) => (
                        <li key={hi} className={`flex gap-2.5 text-[14px] leading-relaxed ${body}`}>
                          <span className="text-[hsl(var(--accent-blue))] flex-shrink-0 mt-[3px]">·</span>
                          <span><span className={`font-medium ${isDark ? "text-white/70" : "text-black/65"}`}>{h.title}:{" "}</span>{h.detail}</span>
                        </li>
                      ))}
                    </ul>
                    <div className={`mt-6 pt-5 border-t ${border}`}>
                      <Image src={logo.src} alt={logo.alt} width={120} height={36} className={`h-8 w-auto object-contain ${isDark ? "brightness-90" : ""}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex items-center gap-4">
            <div className={`flex-1 h-px ${isDark ? "bg-white/10" : "bg-black/8"} rounded-full overflow-hidden`}>
              <motion.div className="h-full bg-[hsl(var(--accent-blue))] rounded-full"
                animate={{ width: `${((current + 1) / total) * 100}%` }}
                transition={{ duration: 0.4, ease: [0.25,0.1,0.25,1] }} />
            </div>
            <span className={`text-[13px] tabular-nums flex-shrink-0 ${label}`}>{current + 1} / {total}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

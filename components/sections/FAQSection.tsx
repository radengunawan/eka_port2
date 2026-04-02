"use client";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useFadeInView } from "@/hooks/useFadeInView";
import { useHorizontalSlider } from "@/hooks/useHorizontalSlider";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { useTheme } from "@/components/ThemeProvider";
import { useLang } from "@/components/LanguageProvider";

export default function FAQSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const d         = isZh ? zhData : resumeData;
  const ui        = zhData.ui;

  const { scrollRef, current, cardWidth, GAP, total, prev, next, scrollTo } =
    useHorizontalSlider(d.faqs.length);

  const bg     = isDark ? "bg-[hsl(0,0%,4%)]"  : "bg-[#f5f5f7]";
  const card   = isDark ? "bg-[hsl(0,0%,11%)]" : "bg-white";
  const border = isDark ? "border-white/8"      : "border-black/6";
  const label  = isDark ? "text-white/35"       : "text-black/35";
  const body   = isDark ? "text-white/55"       : "text-black/50";
  const title  = isDark ? "text-white"          : "text-black";
  const qtext  = isDark ? "text-white/85"       : "text-black/80";

  const containerW = scrollRef.current?.clientWidth ?? 0;
  const sidePad    = containerW > 0 ? Math.round(containerW * 0.09) : 0;

  return (
    <section id="faq" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25,0.1,0.25,1] }}
          className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
              {isZh ? ui.faq : "FAQ"}
            </p>
            <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
              {isZh ? ui.commonQuestions : "Common Questions"}
            </h2>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 pb-1">
            <button onClick={prev} disabled={current === 0} aria-label="Previous"
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-ios border transition-all ${current === 0 ? isDark ? "border-white/8 text-white/20 cursor-not-allowed" : "border-black/6 text-black/20 cursor-not-allowed" : isDark ? "border-white/15 text-white/65 hover:bg-white/8 hover:text-white" : "border-black/12 text-black/55 hover:bg-black/5 hover:text-black"}`}>
              <ChevronLeft size={14} strokeWidth={2} />{isZh ? "上一題" : "Prev"}
            </button>
            <button onClick={next} disabled={current === total - 1} aria-label="Next"
              className={`flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold rounded-ios border transition-all ${current === total - 1 ? isDark ? "border-white/8 text-white/20 cursor-not-allowed" : "border-black/6 text-black/20 cursor-not-allowed" : isDark ? "border-white/20 text-white hover:bg-white/8" : "border-black/15 text-black hover:bg-black/5"}`}>
              {isZh ? "下一題" : "Next"}<ChevronRight size={14} strokeWidth={2} />
            </button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.25,0.1,0.25,1] }}>

          <div ref={scrollRef} className="flex overflow-x-auto"
            style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none", msOverflowStyle: "none", paddingLeft: `${sidePad}px`, paddingRight: `${sidePad}px`, gap: `${GAP}px` }}>

            {d.faqs.map((faq, i) => {
              const isFocused = i === current;
              return (
                <div key={i}
                  style={{ scrollSnapAlign: "center", minWidth: cardWidth > 0 ? `${cardWidth}px` : "82%", width: cardWidth > 0 ? `${cardWidth}px` : "82%", flexShrink: 0, transition: "opacity 0.3s ease, transform 0.3s ease", opacity: isFocused ? 1 : 0.35, transform: isFocused ? "scale(1)" : "scale(0.97)", cursor: isFocused ? "default" : "pointer" }}
                  onClick={() => !isFocused && scrollTo(i)}>
                  <div className={`mac-card p-6 md:p-8 border ${border} ${card} flex flex-col h-full`}>

                    {/* Question */}
                    <div className="flex items-start gap-3 mb-5">
                      <span className="w-7 h-7 rounded-full bg-[hsl(var(--accent-blue)/0.12)] border border-[hsl(var(--accent-blue)/0.2)] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[11px] font-semibold text-[hsl(var(--accent-blue))]">Q</span>
                      </span>
                      <p className={`text-[17px] font-medium leading-snug ${qtext}`}>{faq.q}</p>
                    </div>

                    <div className={`w-full h-px mb-5 ${isDark ? "bg-white/8" : "bg-black/6"}`} />

                    {/* Answer */}
                    <div className="flex items-start gap-3 flex-1">
                      <span className="w-7 h-7 rounded-full bg-[hsl(var(--accent-blue)/0.06)] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-[11px] font-semibold text-[hsl(var(--accent-blue)/0.5)]">A</span>
                      </span>
                      <p className={`text-[15px] leading-relaxed ${body}`}>{faq.a}</p>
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

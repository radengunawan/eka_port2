'use client';
import { motion } from 'framer-motion';
import { useFadeInView } from '@/hooks/useFadeInView';
import { resumeData } from '@/lib/data';
import { zhData } from '@/lib/zh-TW';
import { useTheme } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

export default function TestimonialsSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang } = useLang();
  const isDark = theme === 'dark';
  const isZh = lang === 'zh';
  const d = isZh ? zhData : resumeData;
  const ui = zhData.ui;

  const bg = isDark ? 'bg-black' : 'bg-white';
  const card = isDark ? 'bg-[hsl(0,0%,11%)]' : 'bg-[#f5f5f7]';
  const border = isDark ? 'border-white/8' : 'border-black/6';
  const label = isDark ? 'text-white/35' : 'text-black/35';
  const body = isDark ? 'text-white/60' : 'text-black/55';
  const title = isDark ? 'text-white' : 'text-black';
  const sub = isDark ? 'text-white/75' : 'text-black/70';

  return (
    <section id="testimonials" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-10"
        >
          <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
            {isZh ? ui.testimonials : 'Testimonials'}
          </p>
          <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
            {isZh ? ui.whatTheySay : 'What They Say'}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {d.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.45,
                delay: i * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`mac-card p-5 md:p-6 border ${border} ${card} flex flex-col`}
            >
              <span
                className={`text-[3.5rem] leading-none font-semibold mb-2 ${isDark ? 'text-white/10' : 'text-black/8'} select-none`}
              >
                "
              </span>
              <p className={`text-[15px] leading-relaxed flex-1 mb-5 ${body}`}>
                {t.quote}"
              </p>
              <div
                className={`flex items-center gap-3 pt-4 border-t ${border}`}
              >
                <div className="w-8 h-8 rounded-full bg-[hsl(var(--accent-blue)/0.15)] border border-[hsl(var(--accent-blue)/0.25)] flex items-center justify-center flex-shrink-0">
                  <span className="text-[11px] font-semibold text-[hsl(var(--accent-blue))]">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className={`text-[13px] font-medium ${sub}`}>{t.name}</p>
                  <p className={`text-[12px] ${label}`}>{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <p className={`mt-4 text-center text-[12px] ${label}`}>
          {/* {isZh ? ui.namesAnonymized : "* Names anonymized per professional courtesy"} */}
        </p>
      </div>
    </section>
  );
}

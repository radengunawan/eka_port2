'use client';
import { motion } from 'framer-motion';
import { useFadeInView } from '@/hooks/useFadeInView';
import { resumeData } from '@/lib/data';
import { useTheme } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

// ---------------------------------------------------------------------------
// Devicon slug map — keys must match the strings in lib/data.ts exactly.
// Value is the Devicon class name (without "devicon-" prefix and "-original"/
// "-plain" suffix). A null means no Devicon exists; the chip falls back to
// text-only gracefully.
// ---------------------------------------------------------------------------
const ICON_MAP: Record<string, string | null> = {
  // Languages
  Python: 'python-plain',
  C: 'c-plain',
  'C++': 'cplusplus-plain',
  Bash: 'bash-plain',
  SQL: 'postgresql-plain',
  JavaScript: 'javascript-plain',
  Lua: 'lua-plain',

  // CV & Data
  OpenCV: 'opencv-plain',
  YOLO: null,
  'OCR (Tesseract)': null,
  '3D Point Cloud': null,
  Pandas: 'pandas-plain',
  Seaborn: null,
  PowerBI: null,
  Tableau: null,
  'ETL Pipelines': null,

  // ML / AI
  PyTorch: 'pytorch-original',
  TensorFlow: 'tensorflow-original',
  ONNX: null,
  'Scikit-learn': 'scikitlearn-plain',
  'Deep Learning': null,

  // DevOps
  'Linux/Unix': 'linux-plain',
  Docker: 'docker-plain',
  Git: 'git-plain',
  'GNU Make': null,
  VMware: null,

  // Dev Workflow
  Jira: 'jira-plain',
  GitHub: 'github-original',
  'Code Review': null,
  'Technical Documentation': null,
  'Stakeholder Communication': null,
};

// ---------------------------------------------------------------------------
// Devicon renders via a CDN font-face (<link> injected once in layout.tsx
// or globals.css). Add this to your app/layout.tsx <head> if not already
// present:
//
//   <link
//     rel="stylesheet"
//     href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
//   />
// ---------------------------------------------------------------------------

const cats = (isZh: boolean) => [
  { label: isZh ? '程式語言' : 'Languages',                   items: resumeData.skills.languages },
  { label: isZh ? '網路與協議' : 'Networking & Protocols',    items: resumeData.skills.data },
  { label: isZh ? '嵌入式與作業系統' : 'Embedded & OS',       items: resumeData.skills.mlai },
  { label: isZh ? '開發工具' : 'Dev Tools & Workflow',        items: resumeData.skills.devops },
  { label: isZh ? '開發工作流程' : 'Dev Workflow',     items: resumeData.skills.workflow },
];

const langBars = [
  { lang: 'Python', pct: 55, color: 'bg-[hsl(var(--accent-blue))]' },
  { lang: 'C / C++', pct: 20, color: 'bg-purple-500/70' },
  { lang: 'SQL', pct: 12, color: 'bg-blue-400/70' },
  { lang: 'Bash', pct: 8, color: 'bg-indigo-400/60' },
  { lang: 'Other', pct: 5, color: 'bg-gray-400/40' },
];

/** Renders a single skill chip with an optional Devicon icon. */
function SkillChip({ item, chipClass }: { item: string; chipClass: string }) {
  const iconSlug = ICON_MAP[item];

  return (
    <span
      key={item}
      className={`inline-flex items-center gap-1.5 text-[12px] px-2.5 py-1 rounded-full border transition-colors cursor-default ${chipClass}`}
    >
      {iconSlug && (
        <i
          className={`devicon-${iconSlug} colored text-[14px] leading-none`}
          aria-hidden="true"
        />
      )}
      {item}
    </span>
  );
}

export default function SkillsSection() {
  const { ref, isInView } = useFadeInView();
  const { theme } = useTheme();
  const { lang } = useLang();
  const isDark = theme === 'dark';
  const isZh = lang === 'zh';

  const bg = isDark ? 'bg-black' : 'bg-white';
  const card = isDark ? 'bg-[hsl(0,0%,11%)]' : 'bg-[#f5f5f7]';
  const border = isDark ? 'border-white/8' : 'border-black/6';
  const label = isDark ? 'text-white/35' : 'text-black/35';
  const chip = isDark
    ? 'bg-white/8 text-white/60 border-white/10 hover:bg-white/12 hover:text-white/80'
    : 'bg-black/5 text-black/55 border-black/8 hover:bg-black/8 hover:text-black/80';
  const title = isDark ? 'text-white' : 'text-black';

  return (
    <section id="skills" className={`section-padding ${bg}`}>
      <div className="container-max" ref={ref}>
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-10"
        >
          <p className="text-[13px] font-medium tracking-widest uppercase mb-1 text-[hsl(var(--accent-blue))]">
            {isZh ? '技能' : 'Skills'}
          </p>
          <h2 className={`sf-display text-[clamp(2rem,5vw,3.5rem)] ${title}`}>
            {isZh ? '技術棧' : 'Tech Stack'}
          </h2>
        </motion.div>

        {/* Skill group cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {cats(isZh).map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.45,
                delay: ci * 0.07,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className={`mac-card p-5 border ${border} ${card}`}
            >
              <p
                className={`text-[11px] font-semibold tracking-widest uppercase mb-3 ${label}`}
              >
                {cat.label}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <SkillChip key={item} item={item} chipClass={chip} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Language bar — macOS-style segmented */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.45,
            delay: 0.4,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className={`mac-card p-5 border ${border} ${card}`}
        >
          <p
            className={`text-[11px] font-semibold tracking-widest uppercase mb-4 ${label}`}
          >
            {isZh ? '主要語言' : 'Primary Languages'}
          </p>
          <div className="flex h-2 rounded-full overflow-hidden gap-px">
            {langBars.map((b) => (
              <motion.div
                key={b.lang}
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.7, delay: 0.55 }}
                style={{ width: `${b.pct}%`, transformOrigin: 'left' }}
                className={`h-full ${b.color}`}
                title={`${b.lang} ~${b.pct}%`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-3">
            {langBars.map((b) => (
              <span
                key={b.lang}
                className={`flex items-center gap-1.5 text-[12px] ${label}`}
              >
                <span className={`w-2 h-2 rounded-full ${b.color}`} />
                {b.lang} {b.pct}%
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

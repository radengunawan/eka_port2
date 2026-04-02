'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, ArrowDown } from 'lucide-react';
import { resumeData } from '@/lib/data';
import { zhData } from '@/lib/zh-TW';
import { useTheme } from '@/components/ThemeProvider';
import { useLang } from '@/components/LanguageProvider';

const CHIPS_EN = [
  'Embedded Linux',
  'GPON / FTTx',
  'L2/L3 Protocols',
  'C Firmware Dev',
];
const CHIPS_ZH = ['嵌入式 Linux', 'GPON / FTTx', 'L2/L3 協議', 'C 韌體開發'];

// ─── Lanyard strap SVG — fades to transparent at top so it looks off-screen ──
function LanyardStrap({ isDark }: { isDark: boolean }) {
  const strapId = 'lanyardFade';
  return (
    <svg
      width="36"
      height="120"
      viewBox="0 0 36 120"
      fill="none"
      className="flex-shrink-0"
    >
      <defs>
        <linearGradient id={strapId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4B8FA6" stopOpacity="0" />
          <stop offset="35%" stopColor="#4B8FA6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#3a7a90" stopOpacity="1" />
        </linearGradient>
      </defs>
      {/* Left strap */}
      <rect
        x="8"
        y="0"
        width="6"
        height="120"
        rx="3"
        fill={`url(#${strapId})`}
      />
      {/* Right strap */}
      <rect
        x="22"
        y="0"
        width="6"
        height="120"
        rx="3"
        fill={`url(#${strapId})`}
      />
    </svg>
  );
}

// ─── Metal clip / buckle ───────────────────────────────────────────────────────
function LanyardClip({ isDark }: { isDark: boolean }) {
  return (
    <div
      className="flex flex-col items-center"
      style={{ marginBottom: '-1px' }}
    >
      {/* outer clip body */}
      <div
        className={`w-9 h-5 rounded-sm flex items-center justify-center
        ${isDark ? 'bg-zinc-600 border border-zinc-500' : 'bg-zinc-300 border border-zinc-400'}
      `}
        style={{
          boxShadow:
            '0 2px 6px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.15)',
        }}
      >
        {/* inner slot */}
        <div
          className={`w-3.5 h-2 rounded-sm ${isDark ? 'bg-zinc-800' : 'bg-zinc-500'}`}
        />
      </div>
    </div>
  );
}

// ─── The full ID badge (strap + clip + card) ──────────────────────────────────
function IDBadge({
  isDark,
  mobile = false,
}: {
  isDark: boolean;
  mobile?: boolean;
}) {
  const cardWidth = mobile ? 200 : 220;

  return (
    <div className="flex flex-col items-center" style={{ userSelect: 'none' }}>
      {/* Strap — top fades to transparent, giving "going off-screen" illusion */}
      <LanyardStrap isDark={isDark} />

      {/* Clip */}
      <LanyardClip isDark={isDark} />

      {/* Badge card — gently swings */}
      <motion.div
        animate={{ rotate: [-1.2, 1.2, -1.2] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
        style={{ width: cardWidth, originY: 0 }}
        className={`rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.5),0_4px_12px_rgba(0,0,0,0.3)]
          ${isDark ? 'border border-white/10' : 'border border-black/8'}`}
      >
        {/* Top accent strip */}
        <div className="h-9 w-full bg-[hsl(var(--accent-blue))] flex items-center justify-center gap-1.5 px-3">
          <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
          <span className="text-white text-[9px] font-bold tracking-[0.22em] uppercase">
            Engineer · Taiwan
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
        </div>

        {/* Photo area */}
        <div className="relative bg-zinc-100" style={{ aspectRatio: '1/1' }}>
          <Image
            src="/hero.png"
            alt={resumeData.name}
            fill
            className="object-cover object-top"
            priority
          />
          {/* Subtle diagonal tint overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(145deg, transparent 50%, hsl(var(--accent-blue)/0.2) 100%)',
            }}
          />
        </div>

        {/* Name / info area */}
        <div className="bg-white px-3.5 py-3 text-center">
          <p className="text-[13px] font-bold text-zinc-800 leading-tight">
            {resumeData.name}
          </p>
          <p className="text-[9px] text-zinc-400 font-semibold tracking-widest uppercase mt-0.5">
            Firmware Engineer
          </p>

          {/* Barcode decoration */}
          <div className="mt-2.5 flex justify-center items-end gap-px">
            {Array.from({ length: 32 }).map((_, i) => (
              <div
                key={i}
                className="bg-zinc-800"
                style={{
                  width: i % 4 === 0 ? '2px' : '1px',
                  height: i % 7 === 0 ? '16px' : i % 3 === 0 ? '12px' : '9px',
                  opacity: 0.75,
                }}
              />
            ))}
          </div>
          <p className="text-[7px] text-zinc-400 mt-1 font-mono tracking-wide">
            COMTREND · NTUT · 2022–2025
          </p>
        </div>
      </motion.div>

      {/* Soft floor shadow */}
      <div
        className="w-28 h-2.5 rounded-full mt-2 blur-lg opacity-25"
        style={{
          background: 'radial-gradient(ellipse, #000 0%, transparent 70%)',
        }}
      />
    </div>
  );
}

// ─── Main section ─────────────────────────────────────────────────────────────
export default function HeroSection() {
  const { theme } = useTheme();
  const { lang } = useLang();
  const isDark = theme === 'dark';
  const isZh = lang === 'zh';
  const d = isZh ? zhData : resumeData;
  const ui = zhData.ui;
  const CHIPS = isZh ? CHIPS_ZH : CHIPS_EN;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Backgrounds */}
      <div
        className={`absolute inset-0 -z-10 pointer-events-none ${isDark ? 'bg-black' : 'bg-[#f5f5f7]'}`}
      />
      <div
        className={`absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full blur-[140px] pointer-events-none opacity-30 ${isDark ? 'bg-blue-600' : 'bg-blue-400'}`}
      />
      <div className="absolute -z-10 bottom-0 right-0 w-[500px] h-[400px] rounded-full blur-[120px] pointer-events-none opacity-15 bg-purple-500" />

      {/* ── MOBILE layout: badge top-center, then text below ── */}
      <div className="flex flex-col items-center lg:hidden w-full px-5 pt-28 pb-12">
        {/* Badge — clipped at top so strap goes "off-screen" */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="overflow-visible"
          style={{ marginTop: '-60px' }} /* pulls strap up behind navbar area */
        >
          <IDBadge isDark={isDark} mobile />
        </motion.div>

        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-8 mb-5 flex items-center gap-2"
        >
          <span
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
              isDark
                ? 'bg-white/8 border-white/12 text-white/80'
                : 'bg-black/5 border-black/8 text-black/60'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent-blue))] animate-pulse-blue" />
            {isZh ? ui.availableForWork : 'Available for Work'}
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className={`sf-display text-[clamp(3rem,16vw,5rem)] text-center mb-3 ${isDark ? 'text-white' : 'text-black'}`}
        >
          {resumeData.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.56 }}
          className="text-[clamp(1rem,5vw,1.4rem)] font-medium tracking-tight mb-5 text-center text-[hsl(var(--accent-blue))]"
        >
          {d.title}
        </motion.p>

        {/* Chips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.62 }}
          className="flex flex-wrap justify-center gap-2 mb-6"
        >
          {CHIPS.map((c) => (
            <span
              key={c}
              className={`text-[12px] font-normal px-3 py-1 rounded-full border ${
                isDark
                  ? 'border-white/14 text-white/55 bg-white/5'
                  : 'border-black/10 text-black/50 bg-black/4'
              }`}
            >
              {c}
            </span>
          ))}
        </motion.div>

        {/* Summary blurb */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.66 }}
          className={`text-[16px] leading-relaxed font-light mb-8 text-center ${isDark ? 'text-white/55' : 'text-black/50'}`}
        >
          {isZh ? (
            <>
              2 年以上 GPON/FTTx ONU 韌體開發，專注嵌入式 Linux 與 L2/L3 協議。
            </>
          ) : (
            <>
              2+ years of ONU/CPE firmware on GPON/FTTx broadband devices with
              embedded Linux.
            </>
          )}
        </motion.p>

        {/* CTA — full width on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="w-full flex flex-col gap-3"
        >
          <a
            href="#contact"
            className="flex items-center justify-center w-full py-4 bg-[hsl(var(--accent-blue))] text-white text-[17px] font-semibold rounded-ios-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-mac-2"
          >
            {isZh ? ui.getInTouch : 'Get in Touch'}
          </a>
          <a
            href="#projects"
            className={`flex items-center justify-center w-full py-4 text-[17px] font-semibold rounded-ios-lg active:scale-[0.98] transition-all border ${
              isDark
                ? 'bg-white/10 text-white border-white/10 hover:bg-white/15'
                : 'bg-black/6 text-black border-black/8 hover:bg-black/10'
            }`}
          >
            {isZh ? ui.viewWork : 'View Work'}
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.8 }}
          className="flex items-center gap-5 mt-8"
        >
          {[
            { icon: Github, href: resumeData.github },
            { icon: Linkedin, href: resumeData.linkedin },
            { icon: Mail, href: `mailto:${resumeData.email}` },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`transition-opacity hover:opacity-60 ${isDark ? 'text-white/40' : 'text-black/35'}`}
            >
              <Icon size={20} strokeWidth={1.75} />
            </a>
          ))}
          <span
            className={`w-px h-4 ${isDark ? 'bg-white/15' : 'bg-black/12'}`}
          />
          <span
            className={`flex items-center gap-1.5 text-[13px] ${isDark ? 'text-white/35' : 'text-black/35'}`}
          >
            <MapPin size={12} strokeWidth={1.75} />
            {isZh ? zhData.location : resumeData.location}
          </span>
        </motion.div>
      </div>

      {/* ── DESKTOP layout: two-column, badge far right ── */}
      <div className="hidden lg:flex items-center container-max section-padding pt-28 min-h-screen">
        {/* Left: all text */}
        <div className="flex-1 flex flex-col pr-8 xl:pr-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex items-center gap-2 mb-8"
          >
            <span
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium border ${
                isDark
                  ? 'bg-white/8 border-white/12 text-white/80'
                  : 'bg-black/5 border-black/8 text-black/60'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent-blue))] animate-pulse-blue" />
              {isZh ? ui.availableForWork : 'Available for Work'}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className={`sf-display text-[clamp(3rem,7vw,6.5rem)] mb-3 ${isDark ? 'text-white' : 'text-black'}`}
          >
            {resumeData.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.16,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="text-[clamp(1.1rem,2.5vw,1.75rem)] font-medium tracking-tight mb-6 text-[hsl(var(--accent-blue))]"
          >
            {d.title}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {CHIPS.map((c) => (
              <span
                key={c}
                className={`text-[13px] font-normal px-3 py-1 rounded-full border ${
                  isDark
                    ? 'border-white/14 text-white/55 bg-white/5'
                    : 'border-black/10 text-black/50 bg-black/4'
                }`}
              >
                {c}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`max-w-[520px] text-[17px] md:text-[19px] leading-relaxed font-light mb-10 ${
              isDark ? 'text-white/55' : 'text-black/50'
            }`}
          >
            {isZh ? (
              <>
                2 年以上 GPON/FTTx ONU 韌體開發經驗，專注嵌入式 Linux 與 L2/L3
                協議實作。{' '}
                <span
                  className={
                    isDark
                      ? 'text-white/80 font-normal'
                      : 'text-black/75 font-normal'
                  }
                >
                  功耗降至基準值 54%。
                </span>{' '}
                <span
                  className={
                    isDark
                      ? 'text-white/80 font-normal'
                      : 'text-black/75 font-normal'
                  }
                >
                  韌體正常運行率 99.9%。
                </span>{' '}
                <span
                  className={
                    isDark
                      ? 'text-white/80 font-normal'
                      : 'text-black/75 font-normal'
                  }
                >
                  故障排除時間減少 50%。
                </span>
              </>
            ) : (
              <>
                2+ years developing ONU/CPE firmware for GPON/FTTx broadband
                devices on embedded Linux.{' '}
                <span
                  className={
                    isDark
                      ? 'text-white/80 font-normal'
                      : 'text-black/75 font-normal'
                  }
                >
                  Power cut to 54% of baseline.
                </span>{' '}
                <span
                  className={
                    isDark
                      ? 'text-white/80 font-normal'
                      : 'text-black/75 font-normal'
                  }
                >
                  99.9% firmware uptime.
                </span>{' '}
                <span
                  className={
                    isDark
                      ? 'text-white/80 font-normal'
                      : 'text-black/75 font-normal'
                  }
                >
                  Troubleshooting time cut by 50%.
                </span>
              </>
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            <a
              href="#contact"
              className="inline-flex items-center px-7 py-3.5 bg-[hsl(var(--accent-blue))] text-white text-[17px] font-semibold rounded-ios-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-mac-2"
            >
              {isZh ? ui.getInTouch : 'Get in Touch'}
            </a>
            <a
              href="#projects"
              className={`inline-flex items-center px-7 py-3.5 text-[17px] font-semibold rounded-ios-lg active:scale-[0.98] transition-all border ${
                isDark
                  ? 'bg-white/10 text-white border-white/10 hover:bg-white/15'
                  : 'bg-black/6 text-black border-black/8 hover:bg-black/10'
              }`}
            >
              {isZh ? ui.viewWork : 'View Work'}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.52 }}
            className="flex flex-wrap items-center gap-5"
          >
            {[
              { icon: Github, href: resumeData.github },
              { icon: Linkedin, href: resumeData.linkedin },
              { icon: Mail, href: `mailto:${resumeData.email}` },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`transition-opacity hover:opacity-60 ${isDark ? 'text-white/40' : 'text-black/35'}`}
              >
                <Icon size={18} strokeWidth={1.75} />
              </a>
            ))}
            <span
              className={`w-px h-4 ${isDark ? 'bg-white/15' : 'bg-black/12'}`}
            />
            <span
              className={`flex items-center gap-1.5 text-[13px] ${isDark ? 'text-white/35' : 'text-black/35'}`}
            >
              <MapPin size={12} strokeWidth={1.75} />
              {isZh ? zhData.location : resumeData.location}
            </span>
          </motion.div>
        </div>

        {/* Right: badge — overflows right edge intentionally */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.35,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="flex-shrink-0 flex items-start justify-end"
          style={{
            marginRight: '-3rem' /* partially crops badge off the right edge */,
            marginTop:
              '-5rem' /* badge sits higher, strap exits top of viewport */,
          }}
        >
          {/* Extra strap extension that truly exits the viewport top */}
          <div className="flex flex-col items-center">
            <div
              className="flex gap-[10px] overflow-hidden"
              style={{ height: '80px', marginBottom: '-2px' }}
            >
              {[8, 22].map((x) => (
                <div
                  key={x}
                  className="w-[6px] rounded-full flex-shrink-0"
                  style={{
                    height: '80px',
                    background:
                      'linear-gradient(to bottom, transparent 0%, #4B8FA6 50%, #3a7a90 100%)',
                  }}
                />
              ))}
            </div>
            <LanyardClip isDark={isDark} />
            <motion.div
              animate={{ rotate: [-1, 1, -1] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
              style={{ originY: 0 }}
            >
              {/* Badge card — same structure, slightly larger on desktop */}
              <div
                className={`w-[230px] rounded-2xl overflow-hidden
                shadow-[0_28px_70px_rgba(0,0,0,0.55),0_4px_14px_rgba(0,0,0,0.3)]
                ${isDark ? 'border border-white/10' : 'border border-black/8'}`}
              >
                <div className="h-9 w-full bg-[hsl(var(--accent-blue))] flex items-center justify-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
                  <span className="text-white text-[9px] font-bold tracking-[0.22em] uppercase">
                    Engineer · Taiwan
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/50" />
                </div>
                <div
                  className="relative bg-zinc-100"
                  style={{ aspectRatio: '1/1' }}
                >
                  <Image
                    src="/hero.png"
                    alt={resumeData.name}
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(145deg, transparent 50%, hsl(var(--accent-blue)/0.2) 100%)',
                    }}
                  />
                </div>
                <div className="bg-white px-3.5 py-3 text-center">
                  <p className="text-[13px] font-bold text-zinc-800">
                    {resumeData.name}
                  </p>
                  <p className="text-[9px] text-zinc-400 font-semibold tracking-widest uppercase mt-0.5">
                    Firmware Engineer
                  </p>
                  <div className="mt-2.5 flex justify-center items-end gap-px">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <div
                        key={i}
                        className="bg-zinc-800"
                        style={{
                          width: i % 4 === 0 ? '2px' : '1px',
                          height:
                            i % 7 === 0 ? '16px' : i % 3 === 0 ? '12px' : '9px',
                          opacity: 0.75,
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-[7px] text-zinc-400 mt-1 font-mono tracking-wide">
                    COMTREND · NTUT · 2022–2025
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 ${isDark ? 'text-white/20' : 'text-black/20'}`}
      >
        <span className="text-[11px] font-medium tracking-widest uppercase">
          {isZh ? ui.scroll : 'Scroll'}
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} strokeWidth={1.75} />
        </motion.div>
      </motion.div>
    </section>
  );
}

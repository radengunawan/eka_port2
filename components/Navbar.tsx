'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { resumeData } from '@/lib/data';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './ThemeProvider';
import { useLang } from './LanguageProvider';
import { zhData } from '@/lib/zh-TW';

const navLinksEn = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Me vs Others', href: '#comparison' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

const navLinksZh = [
  { label: '關於', href: '#about' },
  { label: '技能', href: '#skills' },
  { label: '工作經歷', href: '#experience' },
  { label: '專案', href: '#projects' },
  { label: '我 vs 其他人', href: '#comparison' },
  { label: '推薦語', href: '#testimonials' },
  { label: '常見問題', href: '#faq' },
  { label: '聯絡', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { theme } = useTheme();
  const { lang, setLang } = useLang();
  const isDark = theme === 'dark';
  const navLinks = lang === 'zh' ? navLinksZh : navLinksEn;
  const ui = lang === 'zh' ? zhData.ui : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const close = () => setLangOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [langOpen]);

  return (
    <>
      {/* ── Desktop nav: full-width bar (lg+) ── */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className={`hidden lg:block fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'apple-glass-dark'
              : 'apple-glass-light'
            : 'bg-transparent'
        }`}
      >
        <div className="container-max">
          <nav className="flex items-center justify-between h-[44px]">
            <a
              href="#hero"
              className={`text-[15px] font-semibold tracking-tight transition-opacity hover:opacity-70 ${isDark ? 'text-white' : 'text-black'}`}
            >
              Eka Gunawan
            </a>

            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`px-3 py-1 text-[13px] font-normal rounded-ios-sm transition-all ${
                      isDark
                        ? 'text-white/75 hover:text-white hover:bg-white/8'
                        : 'text-black/60 hover:text-black hover:bg-black/5'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {/* Language dropdown */}
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className={`flex items-center gap-1 px-2.5 py-1 text-[13px] font-medium rounded-ios-sm border transition-all ${
                    isDark
                      ? 'border-white/12 text-white/65 hover:bg-white/8 hover:text-white'
                      : 'border-black/10 text-black/55 hover:bg-black/5 hover:text-black'
                  }`}
                  aria-label="Switch language"
                >
                  <span>{lang === 'en' ? '🇺🇸' : '🇹🇼'}</span>
                  <span>{lang === 'en' ? 'EN' : '中文'}</span>
                  <ChevronDown
                    size={11}
                    strokeWidth={2}
                    className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className={`absolute right-0 top-full mt-1.5 w-28 rounded-ios border overflow-hidden shadow-mac-3 z-50 ${
                        isDark
                          ? 'bg-[hsl(0,0%,14%)] border-white/12'
                          : 'bg-white border-black/8'
                      }`}
                    >
                      {(
                        [
                          { code: 'en', label: 'English', flag: '🇺🇸' },
                          { code: 'zh', label: '中文（繁）', flag: '🇹🇼' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.code}
                          onClick={() => {
                            setLang(opt.code);
                            setLangOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-2.5 text-[13px] transition-colors flex items-center justify-between ${
                            lang === opt.code
                              ? 'text-[hsl(var(--accent-blue))] font-medium'
                              : isDark
                                ? 'text-white/70 hover:bg-white/8'
                                : 'text-black/65 hover:bg-black/4'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{opt.flag}</span>
                            <span>{opt.label}</span>
                          </span>
                          {lang === opt.code && (
                            <span className="text-[10px]">✓</span>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <ThemeToggle />

              <a
                href={`mailto:${resumeData.email}`}
                className="inline-flex items-center px-3.5 py-1.5 bg-[hsl(var(--accent-blue))] text-white text-[13px] font-medium rounded-ios-sm hover:opacity-90 transition-opacity"
              >
                {ui ? ui.hireMe : 'Hire Me'}
              </a>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* ── Mobile nav: floating pill (< lg) ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="lg:hidden fixed top-4 left-4 right-4 z-50"
      >
        <div
          className={`flex items-center justify-between h-12 px-4 rounded-full transition-all duration-300 ${
            isDark
              ? 'bg-zinc-900/90 border border-white/10 backdrop-blur-xl'
              : 'bg-white/90 border border-black/8 backdrop-blur-xl shadow-sm'
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            className={`text-[15px] font-semibold tracking-tight ${isDark ? 'text-white' : 'text-black'}`}
          >
            Eka
          </a>

          {/* Right side: theme + lang + hamburger */}
          <div className="flex items-center gap-1.5">
            {/* Language toggle — compact flag only on mobile */}
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center justify-center w-8 h-8 rounded-full text-[15px] transition-colors ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-black/6'
              }`}
              aria-label="Switch language"
            >
              {lang === 'en' ? '🇺🇸' : '🇹🇼'}
            </button>

            <ThemeToggle />

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${
                isDark
                  ? 'text-white/80 hover:bg-white/10'
                  : 'text-black/70 hover:bg-black/6'
              }`}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <X size={17} strokeWidth={2} />
              ) : (
                <Menu size={17} strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile lang dropdown (anchored below pill) */}
        <AnimatePresence>
          {langOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className={`absolute right-4 top-14 w-32 rounded-ios border overflow-hidden shadow-mac-3 z-50 ${
                isDark
                  ? 'bg-[hsl(0,0%,14%)] border-white/12'
                  : 'bg-white border-black/8'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {(
                [
                  { code: 'en', label: 'English', flag: '🇺🇸' },
                  { code: 'zh', label: '中文（繁）', flag: '🇹🇼' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => {
                    setLang(opt.code);
                    setLangOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 text-[13px] transition-colors flex items-center justify-between ${
                    lang === opt.code
                      ? 'text-[hsl(var(--accent-blue))] font-medium'
                      : isDark
                        ? 'text-white/70 hover:bg-white/8'
                        : 'text-black/65 hover:bg-black/4'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{opt.flag}</span>
                    <span>{opt.label}</span>
                  </span>
                  {lang === opt.code && <span className="text-[10px]">✓</span>}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Mobile full-screen menu overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
            className={`fixed inset-0 z-40 flex flex-col lg:hidden pt-[72px] ${
              isDark
                ? 'apple-glass-dark bg-black/92'
                : 'apple-glass-light bg-white/93'
            }`}
          >
            <div className="container-max flex-1 flex flex-col justify-center gap-1 py-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-4 rounded-ios border-b last:border-b-0 text-[17px] font-normal transition-colors ${
                    isDark
                      ? 'text-white/90 hover:bg-white/6 active:bg-white/10'
                      : 'text-black/85 hover:bg-black/4 active:bg-black/8'
                  }`}
                >
                  {link.label}
                  <span className="text-[13px] opacity-30">›</span>
                </motion.a>
              ))}
              <div className="mt-6 px-2">
                <a
                  href={`mailto:${resumeData.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center w-full py-3.5 bg-[hsl(var(--accent-blue))] text-white text-[17px] font-semibold rounded-ios-lg hover:opacity-90 transition-opacity"
                >
                  {ui ? ui.getInTouch : 'Get in Touch'}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

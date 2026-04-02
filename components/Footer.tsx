"use client";
import { resumeData } from "@/lib/data";
import { zhData } from "@/lib/zh-TW";
import { Github, Linkedin, BookOpen } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLang } from "./LanguageProvider";

export default function Footer() {
  const { theme } = useTheme();
  const { lang }  = useLang();
  const isDark    = theme === "dark";
  const isZh      = lang === "zh";
  const border    = isDark ? "border-white/8" : "border-black/6";
  const label     = isDark ? "text-white/25" : "text-black/25";

  return (
    <footer className={`border-t ${border} ${isDark ? "bg-[hsl(0,0%,4%)]" : "bg-[#f5f5f7]"}`}>
      <div className="container-max section-padding py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className={`text-[13px] font-medium ${label}`}>
            {isZh
              ? `© ${new Date().getFullYear()} Eka Gunawan · 台灣台北`
              : `© ${new Date().getFullYear()} Eka Gunawan · Taipei, Taiwan`}
          </span>
          <div className="flex items-center gap-4">
            {[
              { href: resumeData.github,   Icon: Github },
              { href: resumeData.linkedin, Icon: Linkedin },
              { href: resumeData.medium,   Icon: BookOpen },
            ].map(({ href, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                className={`transition-opacity hover:opacity-60 ${label}`}>
                <Icon size={15} strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

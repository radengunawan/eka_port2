"use client";
/**
 * SliderShell — reusable focus-carousel wrapper.
 *
 * Cards are 82% of container width so ~9% of the prev/next card
 * peeks in from each side. The active card is full opacity; neighbours
 * are dimmed. Clicking a neighbour snaps it into focus.
 */
import { useRef, ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useHorizontalSlider } from "@/hooks/useHorizontalSlider";
import { useTheme } from "@/components/ThemeProvider";

interface Props {
  total: number;
  /** Render each card. `isFocused` = whether this index is active. */
  renderCard: (index: number, isFocused: boolean, onClick: () => void) => ReactNode;
  prevLabel: string;
  nextLabel: string;
}

export default function SliderShell({ total, renderCard, prevLabel, nextLabel }: Props) {
  const { theme } = useTheme();
  const isDark    = theme === "dark";
  const { scrollRef, current, cardWidth, GAP, prev, next, scrollTo } =
    useHorizontalSlider(total);

  const label = isDark ? "text-white/35" : "text-black/35";

  return (
    <div>
      {/* Scroll track */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto"
        style={{
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          // Padding on both sides so the first/last card can centre
          paddingLeft:  cardWidth > 0 ? `${(scrollRef.current?.clientWidth ?? 0) * 0.09}px` : "0",
          paddingRight: cardWidth > 0 ? `${(scrollRef.current?.clientWidth ?? 0) * 0.09}px` : "0",
          gap: `${GAP}px`,
        }}
      >
        <style>{`.slider-track::-webkit-scrollbar{display:none}`}</style>

        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            style={{
              scrollSnapAlign: "center",
              minWidth: cardWidth > 0 ? `${cardWidth}px` : "82%",
              width:    cardWidth > 0 ? `${cardWidth}px` : "82%",
              flexShrink: 0,
              transition: "opacity 0.3s ease, transform 0.3s ease",
              opacity:   i === current ? 1 : 0.35,
              transform: i === current ? "scale(1)" : "scale(0.97)",
              cursor:    i !== current ? "pointer" : "default",
            }}
            onClick={() => i !== current && scrollTo(i)}
          >
            {renderCard(i, i === current, () => scrollTo(i))}
          </div>
        ))}
      </div>

      {/* Progress bar + Prev/Next */}
      <div className="mt-5 flex items-center gap-4">
        <div className={`flex-1 h-px ${isDark ? "bg-white/10" : "bg-black/8"} rounded-full overflow-hidden`}>
          <motion.div
            className="h-full bg-[hsl(var(--accent-blue))] rounded-full"
            animate={{ width: `${((current + 1) / total) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.25,0.1,0.25,1] }}
          />
        </div>
        <span className={`text-[13px] tabular-nums flex-shrink-0 ${label}`}>{current + 1} / {total}</span>
      </div>
    </div>
  );
}

import { useRef, useEffect, useState, useCallback } from "react";

export function useHorizontalSlider(total: number) {
  const scrollRef  = useRef<HTMLDivElement>(null);
  const [current, setCurrent]   = useState(0);
  const [cardWidth, setCardWidth] = useState(0);

  // Card = 80% of container width, so ~10% peeks on each side
  const GAP = 16;

  const measure = useCallback(() => {
    if (scrollRef.current) {
      const w = scrollRef.current.clientWidth;
      setCardWidth(Math.round(w * 0.82));
    }
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || cardWidth === 0) return;
    const onScroll = () => {
      const idx = Math.round(el.scrollLeft / (cardWidth + GAP));
      setCurrent(Math.min(Math.max(idx, 0), total - 1));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [cardWidth, total]);

  const scrollTo = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el || cardWidth === 0) return;
    const clamped = Math.min(Math.max(idx, 0), total - 1);
    el.scrollTo({ left: clamped * (cardWidth + GAP), behavior: "smooth" });
    setCurrent(clamped);
  }, [cardWidth, total]);

  const prev = () => scrollTo(current - 1);
  const next = () => scrollTo(current + 1);

  return { scrollRef, current, cardWidth, GAP, total, prev, next, scrollTo };
}

import { useEffect, useRef, useState } from "react";

export function StatCounter({ to, suffix = "", label }: { to: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        const start = performance.now();
        const dur = 1600;
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);

  return (
    <div ref={ref} className="glass rounded-xl px-6 py-7 text-center relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative">
        <div className="font-display text-5xl text-gradient-neon glow-text-orange">
          {val}
          {suffix}
        </div>
        <div className="mt-2 text-xs uppercase tracking-[0.3em] text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

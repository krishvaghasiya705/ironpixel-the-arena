import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";

type Variant = "primary" | "ghost";

export function MagneticButton({
  children,
  variant = "primary",
  href,
  onClick,
}: {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  onClick?: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });
  const tx = useTransform(sx, (v) => `${v}px`);
  const ty = useTransform(sy, (v) => `${v}px`);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const reset = () => { x.set(0); y.set(0); };

  const base =
    "relative inline-flex items-center justify-center px-7 py-3.5 font-display uppercase tracking-widest text-sm rounded-md transition-colors will-change-transform";
  const styles =
    variant === "primary"
      ? "text-primary-foreground bg-[var(--neon-orange)] neon-border-orange hover:brightness-110"
      : "text-foreground glass hover:neon-border-blue";

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: tx, y: ty }}
      className={`${base} ${styles}`}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <span className="absolute inset-0 rounded-md opacity-0 hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_center,white,transparent_70%)] mix-blend-overlay" />
      )}
    </motion.a>
  );
}

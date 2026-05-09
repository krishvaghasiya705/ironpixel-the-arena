import { useEffect, useState } from "react";

const links = [
  { label: "Arena", href: "#arena" },
  { label: "Why Us", href: "#why" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Visit", href: "#visit" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 backdrop-blur-xl bg-[var(--space-deep)]/70 border-b border-border" : "py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-lg tracking-[0.3em]">
          <span className="inline-block w-2 h-2 rounded-full bg-[var(--neon-orange)] shadow-[0_0_12px_var(--neon-orange)] animate-pulse-glow" />
          IRON<span className="text-gradient-neon">PIXEL</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest text-muted-foreground">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative hover:text-foreground transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[var(--neon-orange)] hover:after:w-full after:transition-all"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#book"
          className="hidden sm:inline-flex items-center px-4 py-2 rounded-md text-xs font-display uppercase tracking-widest border border-[var(--neon-orange)]/60 text-[var(--neon-orange)] hover:bg-[var(--neon-orange)] hover:text-primary-foreground transition-colors shadow-[0_0_20px_var(--neon-orange-soft)]"
        >
          Book Now
        </a>
      </div>
    </header>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Zap, Trophy, Users, Headphones, Wifi, MapPin, Phone, Mail, ChevronDown, Star } from "lucide-react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { MagneticButton } from "@/components/MagneticButton";
import { StatCounter } from "@/components/StatCounter";

import lounge1 from "@/assets/lounge-1.jpg";
import lounge2 from "@/assets/lounge-2.jpg";
import lounge3 from "@/assets/lounge-3.jpg";
import lounge4 from "@/assets/lounge-4.jpg";
import lounge5 from "@/assets/lounge-5.jpg";

const HeroScene = lazy(() => import("@/components/HeroScene").then((m) => ({ default: m.HeroScene })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IRONPIXEL — Premium Gaming Lounge in Kammanahalli, Bengaluru" },
      {
        name: "description",
        content:
          "IRONPIXEL is Bengaluru's premium gaming lounge in Kammanahalli. PS5, racing simulators, RGB rooms and big displays. Affordable hourly pricing. Book your setup.",
      },
      { property: "og:title", content: "IRONPIXEL — Play. Compete. Upgrade." },
      { property: "og:description", content: "Premium gaming lounge & screen protection studio in Bengaluru." },
      { property: "og:image", content: lounge1 },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const arenaCards = [
  {
    icon: Gamepad2,
    title: "PS5 Pro Setups",
    desc: "Latest titles, 4K HDR displays, DualSense controllers, lag-free fiber.",
    img: lounge1,
  },
  {
    icon: Zap,
    title: "Racing Simulators",
    desc: "Force-feedback wheels, bucket seats, triple-screen cockpits — pure adrenaline.",
    img: lounge2,
  },
  {
    icon: Users,
    title: "Squad Multiplayer",
    desc: "Bring the crew. LAN parties, co-op nights, tournament-ready tables.",
    img: lounge3,
  },
];

const features = [
  { icon: Trophy, title: "Competitive Atmosphere", desc: "Leaderboards, weekly tournaments, real prizes." },
  { icon: Headphones, title: "Studio-Grade Audio", desc: "7.1 surround headsets calibrated per station." },
  { icon: Wifi, title: "Gigabit Fiber", desc: "Sub-10ms ping. Built for competitive online play." },
  { icon: Zap, title: "Premium Hardware", desc: "Latest consoles, OLED panels, mechanical decks." },
];

const pricing = [
  { name: "Casual", price: "99", unit: "/hr", perks: ["1 Player Station", "PS5 / PC access", "Standard chair", "Pay as you play"], featured: false },
  { name: "Pro Squad", price: "349", unit: "/hr", perks: ["Up to 4 Players", "Premium gaming chairs", "Snacks & drinks credit", "Priority booking"], featured: true },
  { name: "Sim Racer", price: "249", unit: "/hr", perks: ["Triple-screen cockpit", "Force feedback wheel", "Coaching session", "Replay capture"], featured: false },
];

const testimonials = [
  { name: "Aryan K.", role: "CS2 Player", text: "Best setup in Bengaluru. The chairs alone are worth the visit. Came for an hour, stayed for five." },
  { name: "Megha S.", role: "Streamer", text: "The lighting and ambience feel like a AAA studio. My followers thought I was at an event." },
  { name: "Rohan M.", role: "Sim Racer", text: "Finally a place with real force-feedback rigs. The triple-screen setup is unreal." },
  { name: "Tanvi R.", role: "Casual Gamer", text: "Friendly staff, clean space, premium vibes. We do squad nights here every weekend now." },
  { name: "Karthik V.", role: "FIFA Veteran", text: "PS5 setups are flawless. Tournament Sundays are addictive. IRONPIXEL is home now." },
];

function Index() {
  return (
    <div id="top" className="relative min-h-screen text-foreground">
      <SmoothScroll />
      <Navbar />
      <Hero />
      <Marquee />
      <ArenaSection />
      <WhySection />
      <Gallery />
      <Pricing />
      <Testimonials />
      <Visit />
      <Booking />
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Suspense fallback={<div className="absolute inset-0 grid-bg opacity-40" />}>
          <HeroScene />
        </Suspense>
      </div>
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--space-deep)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-[0.4em] text-muted-foreground mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-orange)] animate-pulse-glow" />
          Kammanahalli · Bengaluru
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[18vw] md:text-[12rem] leading-[0.85] tracking-tight"
        >
          <span className="block text-foreground glow-text-orange">IRON</span>
          <span className="block text-gradient-neon">PIXEL</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 font-display text-lg md:text-2xl uppercase tracking-[0.5em] text-muted-foreground"
        >
          Play · Compete · Upgrade
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-4 text-base md:text-lg text-muted-foreground max-w-xl mx-auto"
        >
          Premium gaming lounge & screen protection studio. Real consoles. Real chairs. Real adrenaline.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton variant="primary" href="#book">
            Book Your Setup
          </MagneticButton>
          <MagneticButton variant="ghost" href="#arena">
            Explore The Arena
          </MagneticButton>
        </motion.div>
      </div>

      <motion.a
        href="#arena"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.4em] text-muted-foreground"
      >
        Scroll
        <ChevronDown className="animate-bounce" size={18} />
      </motion.a>
    </section>
  );
}

function Marquee() {
  const items = ["PS5 PRO", "RACING SIM", "RGB ARENA", "GIGABIT FIBER", "OLED DISPLAYS", "TOURNAMENTS", "SQUAD NIGHTS", "PREMIUM CHAIRS"];
  const row = [...items, ...items];
  return (
    <div className="relative border-y border-border bg-[var(--space-deep)]/60 overflow-hidden py-5">
      <div className="flex gap-12 animate-marquee whitespace-nowrap font-display text-2xl uppercase tracking-[0.3em]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 text-muted-foreground">
            {t}
            <span className="w-2 h-2 rounded-full bg-[var(--neon-orange)] shadow-[0_0_10px_var(--neon-orange)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ kicker, title, subtitle }: { kicker: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-[0.4em] text-[var(--neon-orange)] glow-text-orange mb-4">{kicker}</div>
      <h2 className="font-display text-4xl md:text-6xl leading-[1.05]">{title}</h2>
      {subtitle && <p className="mt-5 text-muted-foreground text-base md:text-lg max-w-2xl">{subtitle}</p>}
    </div>
  );
}

function ArenaSection() {
  return (
    <section id="arena" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          kicker="The Experience"
          title={<>Step inside the <span className="text-gradient-neon">arena</span>.</>}
          subtitle="From PS5 marathons to triple-screen sim racing — every station is engineered for performance, comfort, and maximum hype."
        />
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {arenaCards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              style={{ transformStyle: "preserve-3d", perspective: 1200 }}
              className="group relative glass rounded-2xl overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img src={c.img} alt={c.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--space-deep)] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 w-10 h-10 rounded-lg flex items-center justify-center neon-border-orange bg-[var(--space-deep)]/80">
                  <c.icon size={18} className="text-[var(--neon-orange)]" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 ring-1 ring-inset ring-[var(--neon-orange)]/40 rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhySection() {
  return (
    <section id="why" className="relative py-32 px-6">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="mx-auto max-w-7xl relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <SectionHeading
            kicker="Why IRONPIXEL"
            title={<>Built for gamers. <br />Tuned for <span className="text-gradient-fire">obsession</span>.</>}
            subtitle="Affordable hourly pricing. Premium hardware. A community that takes the game seriously — and knows how to have fun doing it."
          />
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-5 hover:neon-border-blue transition-shadow"
              >
                <f.icon size={20} className="text-[var(--electric-blue)]" />
                <div className="mt-3 font-display text-base">{f.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{f.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCounter to={24} suffix="+" label="Gaming Stations" />
          <StatCounter to={4} suffix="K" label="Display Resolution" />
          <StatCounter to={120} suffix="Hz" label="Refresh Rate" />
          <StatCounter to={1000} suffix="+" label="Happy Gamers" />
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const images = [lounge1, lounge3, lounge2, lounge5, lounge4, lounge1, lounge3];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        // let vertical scroll pass; horizontal handled by buttons
      }
    };
    el.addEventListener("wheel", onWheel, { passive: true });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <section id="gallery" className="relative py-32">
      <div className="px-6 mx-auto max-w-7xl">
        <SectionHeading
          kicker="Inside the Lounge"
          title={<>A look at the <span className="text-gradient-neon">arena</span>.</>}
          subtitle="Drag, swipe, scroll — every corner of IRONPIXEL is built for the shot."
        />
      </div>
      <div ref={ref} className="mt-12 overflow-x-auto no-scrollbar">
        <div className="flex gap-6 px-6 pb-6 w-max">
          {images.map((src, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="relative w-[78vw] sm:w-[60vw] md:w-[44vw] lg:w-[32vw] aspect-[16/10] rounded-2xl overflow-hidden glass group"
            >
              <img src={src} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--space-deep)]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div className="font-display text-sm uppercase tracking-[0.3em] text-muted-foreground">/ 0{i + 1}</div>
                <div className="text-xs uppercase tracking-[0.3em] text-[var(--neon-orange)]">Live</div>
              </div>
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 ring-1 ring-inset ring-[var(--electric-blue)]/50 rounded-2xl transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <SectionHeading
            kicker="Pricing"
            title={<>Premium gaming. <span className="text-gradient-neon">Affordable rates.</span></>}
            subtitle="Pay by the hour. No memberships. No catch. Walk in, plug in, dominate."
          />
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-6 lg:gap-8">
          {pricing.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, rotateX: 3 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className={`relative glass rounded-2xl p-8 ${p.featured ? "neon-border-orange md:scale-105" : ""}`}
            >
              {p.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[10px] uppercase tracking-[0.3em] rounded-full bg-[var(--neon-orange)] text-primary-foreground">
                  Best Value
                </div>
              )}
              <div className="text-xs uppercase tracking-[0.4em] text-muted-foreground">{p.name}</div>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-display text-2xl text-muted-foreground">₹</span>
                <span className="font-display text-6xl text-gradient-neon">{p.price}</span>
                <span className="text-muted-foreground mb-2">{p.unit}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--electric-blue)] shadow-[0_0_8px_var(--electric-blue)]" />
                    {perk}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`mt-8 block text-center py-3 rounded-md font-display uppercase tracking-[0.3em] text-sm transition-all ${
                  p.featured
                    ? "bg-[var(--neon-orange)] text-primary-foreground hover:brightness-110"
                    : "border border-border hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)]"
                }`}
              >
                Book {p.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const row = [...testimonials, ...testimonials];
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="px-6 mx-auto max-w-7xl">
        <SectionHeading
          kicker="The Squad"
          title={<>What gamers say <span className="text-gradient-neon">after one visit.</span></>}
        />
      </div>
      <div className="mt-14 relative">
        <div className="flex gap-6 animate-marquee w-max">
          {row.map((t, i) => (
            <div key={i} className="w-[340px] glass rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[var(--gradient-neon)] flex items-center justify-center font-display text-primary-foreground shadow-[0_0_20px_var(--neon-orange-soft)]">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-display text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">{t.role}</div>
                </div>
                <div className="ml-auto flex text-[var(--neon-orange)]">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} size={12} fill="currentColor" stroke="none" />
                  ))}
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">"{t.text}"</p>
            </div>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--space-deep)] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--space-deep)] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="relative py-32 px-6">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading
            kicker="Visit The Arena"
            title={<>Find us in <span className="text-gradient-neon">Kammanahalli</span>.</>}
            subtitle="Right in the heart of Bengaluru's nightlife. Walk in. Plug in. Game on."
          />
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-[var(--neon-orange)] mt-0.5" />
              <span className="text-muted-foreground">Kammanahalli Main Road, Bengaluru, Karnataka 560084</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-[var(--neon-orange)]" />
              <span className="text-muted-foreground">+91 98000 00000</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-[var(--neon-orange)]" />
              <span className="text-muted-foreground">play@ironpixel.gg</span>
            </div>
          </div>
          <div className="mt-8">
            <MagneticButton variant="primary" href="#book">Visit the Arena</MagneticButton>
          </div>
        </div>
        <div className="relative aspect-[4/3] rounded-2xl glass overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-50" />
          {/* SVG futuristic map */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300" fill="none">
            <defs>
              <linearGradient id="route" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#00aeff" />
                <stop offset="100%" stopColor="#ff7a00" />
              </linearGradient>
            </defs>
            <path d="M0,220 C80,180 120,260 200,200 S320,120 400,150" stroke="url(#route)" strokeWidth="2" strokeDasharray="6 6">
              <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="1s" repeatCount="indefinite" />
            </path>
            <path d="M40,80 L120,80 M40,120 L100,120 M260,40 L380,40 M280,260 L380,260" stroke="oklch(1 0 0 / 0.15)" strokeWidth="1" />
            <circle cx="200" cy="200" r="6" fill="#ff7a00">
              <animate attributeName="r" values="6;10;6" dur="1.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="200" cy="200" r="20" fill="none" stroke="#ff7a00" strokeWidth="1">
              <animate attributeName="r" values="10;40;10" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span>12.97° N · 77.62° E</span>
            <span className="text-[var(--neon-orange)]">IRONPIXEL · LIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="book" className="relative py-32 px-6">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <SectionHeading
            kicker="Reserve Your Setup"
            title={<>Lock in your <span className="text-gradient-neon">slot</span>.</>}
            subtitle="Walk-ins welcome. Bookings get priority stations and zero wait."
          />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = e.currentTarget as HTMLFormElement;
            f.reset();
            alert("Booking request received. We'll confirm via WhatsApp.");
          }}
          className="mt-12 glass rounded-2xl p-8 grid sm:grid-cols-2 gap-5"
        >
          <Input label="Your Name" name="name" required />
          <Input label="Phone" name="phone" type="tel" required />
          <Input label="Date" name="date" type="date" required />
          <Input label="Time Slot" name="time" type="time" required />
          <div className="sm:col-span-2">
            <Select label="Setup" name="setup" options={["PS5 Station", "Sim Racing Cockpit", "PC Battle Station", "Squad Room (4P)"]} />
          </div>
          <div className="sm:col-span-2">
            <Input label="Message (optional)" name="msg" />
          </div>
          <div className="sm:col-span-2 flex justify-center mt-2">
            <button
              type="submit"
              className="px-8 py-3.5 rounded-md font-display uppercase tracking-[0.3em] text-sm bg-[var(--neon-orange)] text-primary-foreground neon-border-orange hover:brightness-110 transition"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Input({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block group">
      <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
      <input
        {...props}
        className="mt-2 w-full bg-transparent border-b border-border py-2.5 outline-none focus:border-[var(--neon-orange)] transition-colors text-foreground placeholder:text-muted-foreground/60"
      />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
      <select
        name={name}
        className="mt-2 w-full bg-transparent border-b border-border py-2.5 outline-none focus:border-[var(--neon-orange)] transition-colors text-foreground"
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[var(--space-deep)]">{o}</option>
        ))}
      </select>
    </label>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border mt-10">
      <div className="mx-auto max-w-7xl px-6 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="font-display text-2xl tracking-[0.3em]">
            IRON<span className="text-gradient-neon">PIXEL</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Premium gaming lounge & screen protection studio. Kammanahalli, Bengaluru.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Navigate</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#arena" className="hover:text-[var(--neon-orange)]">Arena</a></li>
            <li><a href="#pricing" className="hover:text-[var(--neon-orange)]">Pricing</a></li>
            <li><a href="#visit" className="hover:text-[var(--neon-orange)]">Visit</a></li>
            <li><a href="#book" className="hover:text-[var(--neon-orange)]">Book</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Follow</div>
          <div className="flex gap-3">
            {["Instagram", "YouTube", "Discord"].map((label) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-11 h-11 rounded-full glass flex items-center justify-center text-xs font-display tracking-widest hover:neon-border-orange transition-shadow"
              >
                {label.charAt(0)}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        © {new Date().getFullYear()} IRONPIXEL · All rights reserved
      </div>
    </footer>
  );
}

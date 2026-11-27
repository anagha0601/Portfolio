import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";
import { openChat } from "../lib/chat";

const stats = [
  { n: "85.3%", l: "F1, paper-quality scoring" },
  { n: "1M+", l: "records / week via ETL" },
  { n: "2.5 yrs", l: "shipping full-stack" },
];

function RoleCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="relative mt-5 h-10 overflow-hidden font-display text-2xl font-semibold md:h-12 md:text-4xl" aria-live="polite">
      <span className="sr-only">{profile.roles.join(", ")}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]} aria-hidden className="grad-text absolute inset-x-0"
          initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-36 text-center md:px-8 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="noise-grid absolute inset-0" />
        <div className="drift absolute left-[8%] top-10 h-80 w-80 rounded-full bg-violet/35 blur-[110px]" />
        <div className="drift absolute right-[6%] top-32 h-72 w-72 rounded-full bg-cyan/20 blur-[110px] [animation-delay:-6s]" />
      </div>

      <motion.div className="relative mx-auto max-w-4xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
        <span className="glass inline-flex items-center gap-2 !rounded-full px-4 py-1.5 font-mono text-xs text-soft">
          <span className="pulse-dot h-2 w-2 rounded-full bg-cyan" /> {profile.location} · open to roles
        </span>
        <h1 className="mt-8 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
          Hi, I'm <span className="grad-text">Anagha Muthya</span>
        </h1>
        <RoleCarousel />
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-soft">{profile.intro}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
          <button onClick={openChat} className="btn-glow rounded-full px-7 py-3 text-white transition-transform hover:-translate-y-0.5">Ask my résumé ↗</button>
          <a href="#projects" className="glass !rounded-full px-7 py-3 hover:text-orchid">View projects</a>
        </div>
        <div className="mt-6 flex justify-center gap-6 font-mono text-xs text-soft">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">LinkedIn</a>
          <a href={profile.medium} target="_blank" rel="noreferrer" className="hover:text-ink">Medium</a>
        </div>
      </motion.div>

      <div className="relative mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div key={s.n} className="glass px-6 py-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}>
            <p className="grad-text font-display text-4xl font-bold">{s.n}</p>
            <p className="mt-1 text-xs text-soft">{s.l}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
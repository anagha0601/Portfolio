import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, kicker, children }: { id: string; title: string; kicker: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 md:px-8 md:py-24">
      <Reveal className="mb-10 text-center">
        <p className="font-mono text-sm uppercase tracking-[0.25em] text-orchid md:text-base">{kicker}</p>
        <h2 id={`${id}-title`} className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

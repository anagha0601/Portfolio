import { profile, writing } from "../data/portfolio";
import { Reveal, Section } from "./Reveal";

export function Writing() {
  return (
    <Section id="writing" title="Things I've written" kicker="Medium">
      <div className="mx-auto max-w-3xl space-y-3">
        {writing.map((w, i) => (
          <Reveal key={w.link} delay={i * 0.07}>
            <a href={w.link} target="_blank" rel="noreferrer" className="glass group flex items-center justify-between gap-6 p-6">
              <h3 className="font-display text-lg font-semibold leading-snug">{w.title}</h3>
              <span aria-hidden className="text-soft transition-transform group-hover:translate-x-1 group-hover:text-orchid">→</span>
            </a>
          </Reveal>
        ))}
        <p className="pt-2 text-center"><a href={profile.medium} target="_blank" rel="noreferrer" className="font-mono text-xs text-orchid hover:underline">All posts on Medium ↗</a></p>
      </div>
    </Section>
  );
}

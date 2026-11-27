import { projects } from "../data/portfolio";
import { Reveal, Section } from "./Reveal";

export function Projects() {
  return (
    <Section id="projects" title="Selected projects" kicker="Work">
      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.06} className={i === 0 ? "md:col-span-2" : ""}>
            <a href={p.link} target="_blank" rel="noreferrer" className="glass group flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-orchid/40 bg-violet/15 px-3 py-1 font-mono text-[0.7rem] text-orchid">{p.tag}</span>
                <span aria-hidden className="text-soft transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-orchid">↗</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1 font-mono text-xs text-soft">{p.meta}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-soft">{p.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2 font-mono text-[0.7rem] text-ink/80">
                {p.tools.map((t) => <li key={t} className="rounded-md bg-white/5 px-2 py-1">{t}</li>)}
              </ul>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

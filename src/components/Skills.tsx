import { skills } from "../data/portfolio";
import { Reveal, Section } from "./Reveal";

export function Skills() {
  return (
    <Section id="skills" title="Toolkit" kicker="Skills">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.06}>
            <div className="glass hoverable h-full p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-orchid">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {g.items.map((s) => <li key={s} className="rounded-full border border-line bg-white/5 px-3 py-1">{s}</li>)}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

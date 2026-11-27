import { education, experience } from "../data/portfolio";
import { Reveal, Section } from "./Reveal";

export function Experience() {
  return (
    <Section id="experience" title="Experience" kicker="Where I've worked">
      <Reveal className="relative mx-auto max-w-3xl border-l border-line pl-8">
        <span aria-hidden className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full bg-violet shadow-[0_0_16px_3px_rgba(139,92,246,0.8)]" />
        <p className="font-mono text-xs text-cyan">{experience.span}</p>
        <h3 className="mt-2 font-display text-2xl font-semibold">{experience.role}</h3>
        <p className="text-sm text-soft">{experience.org}</p>
        <ul className="mt-5 space-y-3 text-sm leading-relaxed text-soft">
          {experience.points.map((pt) => <li key={pt} className="flex gap-3"><span aria-hidden className="text-orchid">▸</span>{pt}</li>)}
        </ul>
      </Reveal>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" kicker="Where I've studied">
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08}>
            <div className="glass hoverable h-full p-7">
              <p className="font-mono text-xs text-cyan">{e.span}</p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{e.school}</h3>
              <p className="mt-2 text-sm text-soft">{e.degree}</p>
              <p className="mt-3 font-mono text-xs text-orchid">{e.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
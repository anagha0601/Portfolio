import { useTilt } from "../hooks/useTilt";

const GROUPS = [
  { tag: "LANG", label: "Programming Languages", items: ["Python", "Java", "C++", "SQL", "HTML", "CSS", "JavaScript"] },
  { tag: "FRWK", label: "Frameworks & Libraries", items: ["React.js", "Django", "FastAPI", "Tailwind CSS", "Material-UI"] },
  { tag: "SYS", label: "Systems & Backend", items: ["REST APIs", "Distributed Pipelines", "ETL Automation", "OOP", "DSA"] },
  { tag: "DATA", label: "Data & Analytics", items: ["Power BI", "Tableau", "Azure Data Factory", "PostgreSQL", "MongoDB"] },
  { tag: "OPS", label: "Version Control & Cloud", items: ["Git", "Azure", "AWS", "Microsoft Teams SDK"] },
  { tag: "CERT", label: "Certifications", items: ["Power BI (2023)", "Google Data Analytics", "Agile PM", "IBM Granite Code Gen"] },
];

function SkillCard({ tag, label, items }: (typeof GROUPS)[number]) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(6);
  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="tilt-card frame-corners glass p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="font-mono text-[0.65rem] tracking-widest text-accent bg-accent-soft px-2 py-0.5">
          {tag}
        </span>
        <span className="font-mono text-xs text-ink-soft">{label}</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <span
            key={it}
            className="text-sm text-ink px-2.5 py-1 border border-border rounded-sm"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24 border-t border-border">
      <div className="grid md:grid-cols-[120px_1fr] gap-8">
        <p className="font-mono text-xs text-accent tracking-[0.2em]">§ SKILLS</p>
        <div>
          <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold mb-10">
            The toolkit.
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {GROUPS.map((g) => (
              <SkillCard key={g.tag} {...g} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

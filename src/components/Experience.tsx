const BULLETS = [
  "Led React frontend development and Azure AD SSO integration for a secure document-management app handling sensitive financial and land records for 50+ employees, embedded directly in Microsoft Teams.",
  "Built REST APIs for document retrieval and authentication with FastAPI, plus course-enrollment and student-performance analytics APIs for a school platform using Python and MongoDB, deployed to production.",
  "Built automated ETL pipelines in Azure Data Factory processing 1M+ records weekly across student, financial, philanthropy, and telecom data, with SQL-based validation ahead of reporting.",
  "Developed the employee-onboarding module of a Django HR portal — data-entry forms and centralized document storage for offer and appointment letters, for a 100–200 person org.",
  "Delivered 5+ Power BI dashboards for an education NGO and a telecom client, independently owning data modeling, DAX measures, and visualizations for daily self-service reporting.",
];

const EDUCATION = [
  {
    school: "San Jose State University",
    degree: "M.S., Computer & Information Science — Computational Linguistics",
    span: "Aug 2025 – Present",
    note: "GPA 3.5/4.0 · NLP, Semantics & Discourse, Speech Disfluency",
  },
  {
    school: "Global Academy of Technology",
    degree: "B.E., Computer Science",
    span: "Aug 2019 – Jun 2023",
    note: "GPA 8.09/10 · DSA, Big Data Analytics, OS, Automata Theory",
  },
];

export function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-24 border-t border-border">
      <div className="grid md:grid-cols-[120px_1fr] gap-8">
        <p className="font-mono text-xs text-accent tracking-[0.2em]">§ EXPERIENCE</p>
        <div>
          <div className="frame-corners glass p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl text-ink font-semibold">Full Stack Developer</h3>
              <span className="font-mono text-xs text-accent">Jan 2023 – Jul 2025</span>
            </div>
            <p className="text-ink-soft text-sm mt-1">KrtrimaIQ Cognitive Solutions — Bangalore</p>
            <ul className="mt-5 space-y-3">
              {BULLETS.map((b, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                  <span className="text-accent font-mono">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <h3 className="font-display text-2xl text-ink font-semibold mt-16 mb-6">Education</h3>
          <div className="space-y-5">
            {EDUCATION.map((e) => (
              <div key={e.school} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                <div>
                  <p className="font-display text-ink font-medium">{e.school}</p>
                  <p className="text-sm text-ink-soft">{e.degree}</p>
                  <p className="font-mono text-[0.68rem] text-mint mt-1">{e.note}</p>
                </div>
                <span className="font-mono text-xs text-ink-soft">{e.span}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

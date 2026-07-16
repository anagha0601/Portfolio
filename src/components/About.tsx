export function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24 border-t border-border">
      <div className="grid md:grid-cols-[120px_1fr] gap-8">
        <p className="font-mono text-xs text-accent tracking-[0.2em]">§ ABOUT</p>
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold">
            From production systems to research questions.
          </h2>
          <p className="text-ink-soft leading-relaxed mt-5">
            I spent two and a half years at KrtrimaIQ Cognitive Solutions building the kind of
            software that has to just work: secure document platforms handling financial and land
            records, ETL pipelines moving a million records a week, dashboards teams rely on every
            morning. Now, as a Master's student in Computational Linguistics at San Jose State,
            I'm pointing that same systems mindset at harder, fuzzier problems &mdash; disfluency
            detection, semantic ambiguity, research-quality classification &mdash; where the
            "correct" answer isn't always obvious.
          </p>
          <p className="text-ink-soft leading-relaxed mt-4">
            I like projects that sit at that intersection: rigorous enough to publish, stable
            enough to ship.
          </p>
        </div>
      </div>
    </section>
  );
}

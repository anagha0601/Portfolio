const POSTS = [
    {
      title: "Exploring Power BI as a Career Option as a Fresher",
      blurb: "A practical look at breaking into data analytics through Power BI — what the role actually involves and how to get started.",
      link: "https://medium.com/@anagham175/exploring-powerbi-as-a-career-option-as-a-fresher-eb95f45feb58",
    },
    {
      title: "Integrating Microsoft Teams with a React App: Process, Challenges, and Lessons Learned",
      blurb: "Notes from embedding a production React application inside Microsoft Teams — SSO, platform quirks, and what I'd do differently.",
      link: "https://medium.com/@anagham175/integrating-microsoft-teams-with-a-react-app-process-challenges-and-lessons-learned-a568d6bc3928",
    },
  ];
  
  export function Blog() {
    return (
      <section id="blog" className="max-w-6xl mx-auto px-6 py-24 border-t border-border">
        <div className="grid md:grid-cols-[120px_1fr] gap-8">
          <p className="font-mono text-xs text-accent tracking-[0.2em]">§ WRITING</p>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-10">
              <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold">Notes &amp; writing.</h2>
              <a
                href="https://medium.com/@anagham175"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-accent hover:opacity-80 transition-opacity"
              >
                ALL POSTS ON MEDIUM ↗
              </a>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {POSTS.map((p) => (
                <a
                  key={p.title}
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="frame-corners glass p-6 block hover:border-accent/40 border border-transparent transition-colors"
                >
                  <span className="font-mono text-[0.65rem] tracking-widest text-mint bg-white/5 px-2 py-0.5">
                    MEDIUM
                  </span>
                  <h3 className="font-display text-lg text-ink font-semibold mt-3 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed mt-3">{p.blurb}</p>
                  <span className="font-mono text-[0.7rem] text-accent mt-4 inline-block">Read ↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
  
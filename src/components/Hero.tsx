import { Scene3D } from "./Scene3D";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute right-0 top-0 w-full md:w-[60%] h-full opacity-90">
        <Scene3D />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <p className="font-mono text-xs text-accent tracking-[0.2em]">
          
        </p>

        <h1 className="font-display text-5xl sm:text-7xl font-semibold text-ink mt-4 leading-[1.02]">
          I build the
          <br />
          <span className="text-accent">infrastructure</span>
          <br />
          behind language.
        </h1>

        <p className="text-ink-soft text-lg max-w-lg mt-6 leading-relaxed">
          Full-stack developer turned computational-linguistics researcher. Two and a half years
          shipping production systems, now spent teaching machines to parse the messy parts of
          human speech.
        </p>

        <div className="flex flex-wrap gap-3 mt-8">
          <a
            href="#projects"
            className="font-mono text-xs px-5 py-3 bg-accent text-surface font-medium hover:opacity-90 transition-opacity"
          >
            VIEW PROJECTS →
          </a>
          <a
            href="#contact"
            className="font-mono text-xs px-5 py-3 border border-border text-ink hover:border-accent/60 transition-colors"
          >
            CONTACT
          </a>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-2 mt-14 font-mono text-xs text-ink-soft">
          <span>
            <span className="text-mint">01</span> San Jose, CA
          </span>
          <span>
            <span className="text-mint">02</span> M.S. Computational Linguistics, SJSU
          </span>
    
        </div>
      </div>
    </section>
  );
}

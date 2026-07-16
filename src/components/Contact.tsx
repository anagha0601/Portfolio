export function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24 border-t border-border">
      <div className="grid md:grid-cols-[120px_1fr] gap-8">
        <p className="font-mono text-xs text-accent tracking-[0.2em]">§ CONTACT</p>
        <div className="frame-corners glass p-10 text-center md:text-left">
          <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold">
            Let's build something that ships.
          </h2>
          <p className="text-ink-soft mt-4 max-w-lg">
            Open to ML, NLP, and full-stack internship roles. If there's a fit, I'd love to hear
            from you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start mt-8">
            <a
              href="mailto:anagham175@gmail.com"
              className="font-mono text-xs px-5 py-3 bg-accent text-surface font-medium hover:opacity-90 transition-opacity"
            >
              anagham175@gmail.com
            </a>
            <span className="font-mono text-xs px-5 py-3 border border-border text-ink-soft">
              (408) 569-8113
            </span>
          </div>
          <div className="flex gap-6 justify-center md:justify-start mt-6 font-mono text-xs text-ink-soft">
            <a href="https://www.linkedin.com/in/anagha-muthya-0b060b237/" className="hover:text-accent transition-colors">LinkedIn ↗</a>
            <a href="https://github.com/anagha0601/" className="hover:text-accent transition-colors">GitHub ↗</a>
          </div>
        </div>
      </div>
    </section>
  );
}

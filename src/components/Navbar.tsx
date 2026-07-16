import { useState } from "react";

const LINKS = [
  ["01", "About", "#about"],
  ["02", "Skills", "#skills"],
  ["03", "Projects", "#projects"],
  ["04", "Blog", "#blog"],
  ["05", "Experience", "#experience"],
  ["06", "Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border glass">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-display text-sm tracking-wide text-ink">
          ANAGHA<span className="text-accent"> </span>MUTHYA
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {LINKS.map(([n, label, href]) => (
            <a
              key={href}
              href={href}
              className="font-mono text-xs text-ink-soft hover:text-accent transition-colors"
            >
              <span className="text-accent/70">{n}</span> {label}
            </a>
          ))}
          <a
            href="mailto:anagham175@gmail.com"
            className="font-mono text-xs px-3 py-1.5 border border-accent/50 text-accent hover:bg-accent-soft transition-colors"
          >
            Get in touch
          </a>
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden font-mono text-xs text-ink-soft"
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-5">
          {LINKS.map(([n, label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-ink-soft"
            >
              <span className="text-accent/70">{n}</span> {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

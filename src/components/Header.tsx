import { useState } from "react";
import { nav } from "../data/portfolio";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-bg/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-8">
        <a href="#top" aria-label="Back to top" className="font-display text-lg font-bold">
          anagha<span className="grad-text">.dev</span>
        </a>
        <nav aria-label="Sections" className="hidden items-center gap-7 text-sm text-soft md:flex">
          {nav.map((n) => <a key={n.href} href={n.href} className="transition-colors hover:text-ink">{n.label}</a>)}
        </nav>
        <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="font-mono text-xs text-soft md:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 py-4 md:hidden" aria-label="Sections">
          {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2 text-lg">{n.label}</a>)}
        </nav>
      )}
    </header>
  );
}

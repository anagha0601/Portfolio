export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs text-ink-soft">
          © {new Date().getFullYear()} Anagha Muthya — built with React &amp; three.js
        </span>
      </div>
    </footer>
  );
}

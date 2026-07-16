export function BackgroundGrid() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 blueprint-grid" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,138,61,0.10), transparent 60%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(127,216,201,0.08), transparent 60%)",
        }}
      />
      <div className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-accent-soft to-transparent opacity-40 animate-scan" />
    </div>
  );
}

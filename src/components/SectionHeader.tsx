interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <p className="mb-2 font-mono text-sm uppercase tracking-widest text-cyan-400">{label}</p>
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      {description && <p className="mx-auto mt-4 max-w-2xl text-slate-400">{description}</p>}
    </div>
  );
}

import { profile } from "../data/portfolio";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <footer id="contact" className="relative mx-auto max-w-6xl px-5 pb-28 pt-10 md:px-8">
      <Reveal className="glass relative overflow-hidden px-6 py-16 text-center md:py-20">
        <div aria-hidden className="absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 rounded-full bg-violet/40 blur-[90px]" />
        <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-orchid">Contact</p>
        <h2 className="relative mt-3 font-display text-4xl font-bold md:text-6xl">Let's build something</h2>
        <a href={`mailto:${profile.email}`} className="btn-glow relative mt-8 inline-block break-all rounded-full px-8 py-3 text-sm font-medium text-white">{profile.email}</a>
        <p className="relative mt-6 text-sm text-soft">{profile.phone} · {profile.location}</p>
        <div className="relative mt-4 flex justify-center gap-6 font-mono text-xs text-soft">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-ink">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">LinkedIn</a>
          <a href={profile.medium} target="_blank" rel="noreferrer" className="hover:text-ink">Medium</a>
        </div>
      </Reveal>
      <p className="mt-6 text-center font-mono text-xs text-soft">© {new Date().getFullYear()} Anagha Muthya</p>
    </footer>
  );
}

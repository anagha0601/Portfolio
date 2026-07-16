import { useTilt } from "../hooks/useTilt";

const PROJECTS = [
  {
    tag: "Natural Language Processing",
    title: "Research Paper Vetting System",
    meta: "NLP Capstone · Team of 4 · Apr–May 2025",
    body: "Fine-tuned SciBERT and benchmarked classical ML models (TF-IDF+LR, Ridge, Random Forest) across 5 quality dimensions, reaching 85.3% F1 / 92.9% macro F1 on key modules. Curated a 476-paper annotated dataset with 21 fields and a unified 0–100 scoring system.",
    tools: ["Python", "HuggingFace", "SciBERT", "scikit-learn", "Pandas"],
    link: "https://github.com/anagha0601/Research-paper-vetting-system",
  },
  {
    tag: "SPEECH",
    title: "Disfluency Detection System",
    meta: "Team of 2 · Jan–May 2025",
    body: "Multi-encoder Transformer system detecting 5 stutter types across 7 encoder combinations (Wav2Vec, Voc2Vec, Whisper), reaching F1 of 0.829 with generalization to FluencyBank and UCLASS.",
    tools: ["PyTorch", "HuggingFace", "Wav2Vec", "Whisper"],
    link: "https://github.com/atenine/multi-encoder-disfluency-detection",
  },
  {
    tag: "Natural Language Processing",
    title: "Multilabel Toxic Comment Classification",
    meta: "Personal Project",
    body: "End-to-end NLP pipeline for multi-label toxic comment classification — TF-IDF and feature engineering feeding classical ML models to detect group-targeted hate speech across multiple toxicity categories at once.",
    tools: ["Python", "TF-IDF", "scikit-learn", "Pandas", "NLP"],
    link: "https://github.com/anagha0601/Multilabel-toxic-comment-classification",
  },
  {
    tag: "Cybersecurity",
    title: "AI-Powered Adaptive Honeypot",
    meta: "Team of 4 · Dec 2025–Jan 2026",
    body: "Cloud-based Honeypot-as-a-Service on Azure simulating enterprise networks, with an LLM-driven deception engine generating fake credentials, logs, and microservices, plus a live React monitoring dashboard.",
    tools: ["Flask", "MongoDB", "Azure", "LangChain", "React"],
    link: "https://github.com/sujay1818/AI-Deception-Layer",
  },
  {
    tag: "Cybersecurity",
    title: "Keylogger with ML-Based Anomaly Detection",
    meta: "First Place, College Project Expo · Aug 2022 - May 2023",
    body: "Custom keylogger built from scratch — capturing keystrokes, screenshots, IP, and audio end-to-end — paired with ML-based anomaly detection that flags behavioral deviations signaling malicious or unauthorized access, rather than applying ML to an existing dataset.",
    tools: ["Python", "Machine Learning", "Anomaly Detection", "Cybersecurity"],
    link: "https://github.com/anagha0601/Keylogger",
  },
];

function ProjectCard({ tag, title, meta, body, tools, link }: (typeof PROJECTS)[number] & { link?: string }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(5);
  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="tilt-card frame-corners glass p-6 flex flex-col"
    >
      <span className="font-mono text-[0.65rem] tracking-widest text-mint w-fit bg-white/5 px-2 py-0.5">
        {tag}
      </span>
      <h3 className="font-display text-xl text-ink font-semibold mt-3">{title}</h3>
      <p className="font-mono text-[0.68rem] text-ink-soft mt-1">{meta}</p>
      <p className="text-sm text-ink-soft leading-relaxed mt-3 flex-1">{body}</p>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {tools.map((t) => (
          <span key={t} className="font-mono text-[0.65rem] text-accent border border-accent/30 px-2 py-0.5">
            {t}
          </span>
        ))}
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[0.7rem] text-mint mt-4 hover:text-accent transition-colors"
        >
          View on GitHub ↗
        </a>
      )}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24 border-t border-border">
      <div className="grid md:grid-cols-[120px_1fr] gap-8">
        <p className="font-mono text-xs text-accent tracking-[0.2em]">§ PROJECTS</p>
        <div>
          <h2 className="font-display text-3xl sm:text-4xl text-ink font-semibold mb-10">
            Selected builds.
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {PROJECTS.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

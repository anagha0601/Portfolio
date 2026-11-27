export const profile = {
  name: "Anagha Muthya",
    roles: ["Software Engineer", "AI / ML Engineer", "Full-Stack Developer", "NLP Engineer", "Data Engineer"],
  intro:
    "I build language systems end to end — from speech models that detect stutters to retrieval pipelines and the production apps around them. Two and a half years shipping full-stack software, now a Computational Linguistics master's student at San Jose State.",
  email: "anagham175@gmail.com",
  phone: "(408) 569-8113",
  location: "San Jose, CA",
  github: "https://github.com/anagha0601/",
  linkedin: "https://www.linkedin.com/in/anagha-muthya-0b060b237/",
  medium: "https://medium.com/@anagham175",
};

export const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export const projects = [
  {
    tag: "NLP",
    title: "Research Paper Vetting System",
    meta: "NLP capstone · Team of 4 · 2025",
    body: "Fine-tuned SciBERT and benchmarked classical models across 5 quality dimensions — 85.3% F1, 92.9% macro F1. Built a 476-paper annotated dataset and a unified 0–100 scoring system.",
    tools: ["SciBERT", "HuggingFace", "scikit-learn"],
    link: "https://github.com/anagha0601/Research-paper-vetting-system",
  },
  {
    tag: "Speech",
    title: "Disfluency Detection",
    meta: "Team of 2 · 2025",
    body: "Multi-encoder Transformer detecting 5 stutter types across 7 encoder combinations (Wav2Vec, Voc2Vec, Whisper). F1 0.829, generalizing to FluencyBank and UCLASS.",
    tools: ["PyTorch", "Whisper", "Wav2Vec"],
    link: "https://github.com/atenine/multi-encoder-disfluency-detection",
  },
  {
    tag: "NLP",
    title: "Toxic Comment Classification",
    meta: "Personal project",
    body: "End-to-end multi-label pipeline — TF-IDF, feature engineering and classical models — for detecting group-targeted hate speech.",
    tools: ["TF-IDF", "scikit-learn", "Pandas"],
    link: "https://github.com/anagha0601/Multilabel-toxic-comment-classification",
  },
  {
    tag: "Security",
    title: "Adaptive AI Honeypot",
    meta: "Team of 4 · 2025–26",
    body: "Honeypot-as-a-Service on Azure with an LLM deception engine that fabricates credentials, logs and microservices, plus a live React attack dashboard.",
    tools: ["Azure", "LangChain", "Flask", "React"],
    link: "https://github.com/sujay1818/AI-Deception-Layer",
  },
  {
    tag: "Security",
    title: "Keylogger with ML Anomaly Detection",
    meta: "First place, College Project Expo",
    body: "A keylogger built from scratch (keystrokes, screenshots, IP, audio) paired with ML that flags behavioural deviations — full pipeline from collection to detection.",
    tools: ["Python", "Anomaly detection"],
    link: "https://github.com/anagha0601/Keylogger",
  },
];

export const experience = {
  role: "Full Stack Developer",
  org: "KrtrimaIQ Cognitive Solutions · Bangalore",
  span: "Jan 2023 — Jul 2025",
  points: [
    "Led the React frontend and Azure AD SSO for a secure document-management app handling financial and land records for 50+ employees, embedded inside Microsoft Teams.",
    "Built FastAPI endpoints for document retrieval and auth, and Python/MongoDB analytics APIs for a school platform — shipped to production.",
    "Automated Azure Data Factory ETL pipelines processing 1M+ records a week, with SQL validation ahead of reporting.",
    "Delivered the onboarding module of a Django HR portal and 5+ Power BI dashboards (data modeling, DAX) for an education NGO and a telecom client.",
  ],
};

export const education = [
  { school: "San Jose State University", degree: "M.S. Computer & Information Science — Computational Linguistics", span: "2025 — now", note: "GPA 3.5 / 4.0" },
  { school: "Global Academy of Technology", degree: "B.E. Computer Science", span: "2019 — 2023", note: "GPA 8.09 / 10" },
];

export const skills = [
  { group: "AI engineering", items: ["LLMs", "RAG", "LangChain", "LangGraph", "LlamaIndex", "AI agents", "Prompt engineering", "Embeddings", "Vector databases", "Fine-tuning", "LLM evaluation"] },
  { group: "LLM tools & platforms", items: ["Claude Code", "OpenCode", "Ollama", "Hugging Face", "Groq", "Gemini API", "OpenAI API"] },
  { group: "Machine learning", items: ["PyTorch", "Transformers", "SciBERT", "scikit-learn", "NumPy", "Pandas", "Codex"] },
  { group: "Comp ling & speech", items: ["Syntax", "Semantics", "NLP", "Speech technology", "ASR", "Whisper", "Wav2Vec"] },
  { group: "Languages", items: ["Python", "Java", "C++", "SQL", "JavaScript", "TypeScript", "HTML / CSS"] },
  { group: "Backend & frontend", items: ["FastAPI", "Django", "Flask", "REST APIs", "React", "Tailwind", "Material-UI"] },
  { group: "Data & cloud", items: ["Azure", "AWS", "Azure Data Factory", "ETL pipelines", "PostgreSQL", "MongoDB", "Power BI", "Docker", "Git"] },
];
export const writing = [
  {
    title: "Exploring Power BI as a Career Option as a Fresher",
    link: "https://medium.com/@anagham175/exploring-powerbi-as-a-career-option-as-a-fresher-eb95f45feb58",
  },
  {
    title: "Integrating Microsoft Teams with a React App: Process, Challenges, and Lessons Learned",
    link: "https://medium.com/@anagham175/integrating-microsoft-teams-with-a-react-app-process-challenges-and-lessons-learned-a568d6bc3928",
  },
];

export const suggestedQuestions = [
  "Tell me about her experience",
  "What projects has she built?",
  "What has she built for speech?",
  "Any security projects?",
  "What are her skills?",
  "What's her education?",
  "Tell me about her cloud and ETL work",
  "Where can I read her writing?",
  "How do I contact her?",
];

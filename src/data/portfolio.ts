export const profile = {
  name: "Alex Chen",
  title: "AI Engineer & Full-Stack Developer",
  tagline:
    "I build intelligent products at the intersection of machine learning and modern web experiences.",
  email: "alex@example.com",
  location: "San Francisco, CA",
  availability: "Open to opportunities",
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
  resumeUrl: "#",
};

export const typingRoles = [
  "AI Engineer",
  "ML Researcher",
  "Full-Stack Developer",
  "LLM Architect",
  "Product Builder",
];

export const about = {
  bio: [
    "I'm a software engineer passionate about making AI accessible and useful. With 5+ years of experience, I specialize in building production-grade ML systems, RAG pipelines, and delightful user interfaces.",
    "Currently focused on agentic workflows, multimodal models, and developer tools that amplify human creativity.",
  ],
  highlights: [
    { label: "Years Experience", value: "5+" },
    { label: "Projects Shipped", value: "24" },
    { label: "Models Deployed", value: "12" },
    { label: "GitHub Stars", value: "2.4k" },
  ],
};

export const skills = [
  {
    category: "AI & ML",
    items: ["PyTorch", "LangChain", "OpenAI API", "Hugging Face", "RAG", "Fine-tuning"],
  },
  {
    category: "Languages",
    items: ["Python", "TypeScript", "Rust", "SQL", "Go"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Three.js", "Framer Motion"],
  },
  {
    category: "Backend & Infra",
    items: ["FastAPI", "Node.js", "PostgreSQL", "Redis", "Docker", "AWS"],
  },
];

export const projects = [
  {
    id: 1,
    title: "NeuralDocs",
    description:
      "AI-powered documentation assistant with semantic search, auto-summarization, and context-aware code examples.",
    tags: ["RAG", "OpenAI", "Next.js", "Pinecone"],
    featured: true,
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "VisionFlow",
    description:
      "Real-time computer vision pipeline for manufacturing QA — 99.2% defect detection accuracy at 60 FPS.",
    tags: ["PyTorch", "CUDA", "FastAPI", "React"],
    featured: true,
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "Agent Studio",
    description:
      "No-code platform for building and deploying multi-agent workflows with tool use, memory, and observability.",
    tags: ["LangGraph", "TypeScript", "PostgreSQL"],
    featured: true,
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "SynthVoice",
    description:
      "Low-latency voice synthesis API with custom voice cloning and emotion control for interactive apps.",
    tags: ["Whisper", "TTS", "WebRTC"],
    featured: false,
    link: "#",
    github: "#",
  },
];

export const experience = [
  {
    role: "Senior AI Engineer",
    company: "TechCorp AI",
    period: "2023 — Present",
    description:
      "Lead ML platform team. Shipped RAG infrastructure serving 2M+ queries/month. Reduced inference latency by 40%.",
  },
  {
    role: "ML Engineer",
    company: "DataScale",
    period: "2021 — 2023",
    description:
      "Built recommendation systems and NLP pipelines. Migrated training workloads to Kubernetes, cutting costs 35%.",
  },
  {
    role: "Software Engineer",
    company: "StartupXYZ",
    period: "2019 — 2021",
    description:
      "Full-stack development on B2B SaaS product. Introduced CI/CD and observability practices across the team.",
  },
];

export const aiResponses: Record<string, string> = {
  default:
    "Hi! I'm Alex's AI assistant. Ask me about skills, projects, experience, or how to get in touch.",
  skills:
    "Alex specializes in AI/ML (PyTorch, LangChain, RAG), full-stack TypeScript/React, and production ML infrastructure on AWS.",
  projects:
    "Featured projects include NeuralDocs (RAG docs assistant), VisionFlow (real-time CV), and Agent Studio (multi-agent platform).",
  experience:
    "Alex is a Senior AI Engineer at TechCorp AI with prior roles at DataScale and StartupXYZ — 5+ years shipping ML products.",
  contact:
    "Reach Alex at alex@example.com or connect on LinkedIn. Currently open to new opportunities!",
  hire:
    "Alex is available for full-time roles, consulting, and interesting AI product collaborations. Let's talk!",
};

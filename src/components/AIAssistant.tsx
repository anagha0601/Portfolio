import { useState } from "react";

const FAQ: { match: RegExp; answer: string }[] = [
  { match: /experience|work|job/i, answer: "2.5 years as a Full Stack Developer at KrtrimaIQ Cognitive Solutions, building React/FastAPI apps, ETL pipelines, and Power BI dashboards." },
  { match: /project/i, answer: "Recent work spans a SciBERT-based research-paper vetting system, a Transformer disfluency detector, and an LLM-driven adaptive honeypot." },
  { match: /skill|stack|tech/i, answer: "Python, Java, C++, SQL, React, Django, FastAPI, plus Azure/AWS, PostgreSQL, MongoDB, and Power BI." },
  { match: /education|school|degree/i, answer: "M.S. in Computer & Information Science (Computational Linguistics) at San Jose State University, following a B.E. in Computer Science." },
  { match: /contact|reach|email/i, answer: "Best reached at anagham175@gmail.com — open to ML, NLP, and full-stack internship roles." },
];

const DEFAULT = "I can point you to Anagha's experience, projects, skills, education, or how to get in touch — ask away.";

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hi, I'm a quick guide to this portfolio. Ask me about experience, projects, or skills." },
  ]);
  const [input, setInput] = useState("");

  function send() {
    const text = input.trim();
    if (!text) return;
    const found = FAQ.find((f) => f.match.test(text));
    setMessages((m) => [
      ...m,
      { role: "user", text },
      { role: "bot", text: found ? found.answer : DEFAULT },
    ]);
    setInput("");
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div className="frame-corners glass w-80 mb-3 flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-border font-mono text-xs text-accent">
            PORTFOLIO ASSISTANT
          </div>
          <div className="flex-1 max-h-72 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed ${
                  m.role === "bot" ? "text-ink-soft" : "text-ink text-right"
                }`}
              >
                {m.text}
              </p>
            ))}
          </div>
          <div className="flex border-t border-border">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask something…"
              className="flex-1 bg-transparent px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft"
            />
            <button
              onClick={send}
              className="font-mono text-xs px-4 text-accent hover:bg-accent-soft transition-colors"
            >
              SEND
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="w-14 h-14 rounded-full bg-accent text-surface font-mono text-xs font-semibold shadow-lg animate-float"
      >
        {open ? "×" : "AI"}
      </button>
    </div>
  );
}

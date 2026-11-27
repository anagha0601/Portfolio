import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { suggestedQuestions } from "../data/portfolio";

type Message = { role: "user" | "assistant"; content: string; sources?: string[] };

const API_URL = import.meta.env.VITE_CHAT_API_URL ?? "http://localhost:3001/api/chat";
const GREETING: Message = {
  role: "assistant",
  content: "Ask me anything about Anagha's work. I search her résumé to answer, and show you which parts I used.",
};

// The model is told to write plain text; this catches any markdown that slips through.
const tidy = (t: string) =>
  t.replace(/\*\*|__/g, "").replace(/^#{1,6}\s*/gm, "").replace(/^\s*[*-]\s+/gm, "• ");

export function ChatDock() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("open-chat", show);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("open-chat", show);
      window.removeEventListener("keydown", esc);
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, busy]);

  const asked = new Set(messages.filter((m) => m.role === "user").map((m) => m.content));
  const followUps = suggestedQuestions.filter((q) => !asked.has(q)).slice(0, 3);

  const patchLast = (fn: (m: Message) => Message) =>
    setMessages((all) => [...all.slice(0, -1), fn(all[all.length - 1])]);

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;
    setError(null);
    setInput("");
    const history: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Greeting is UI-only; the API wants real turns, ending with the user's message.
        body: JSON.stringify({ messages: history.slice(1).map(({ role, content }) => ({ role, content })) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) throw new Error(res.status === 429 ? "Too many messages — give it a minute." : `Request failed (${res.status})`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const frames = buffer.split("\n\n");
        buffer = frames.pop() ?? "";
        for (const frame of frames) {
          if (!frame.startsWith("data:") || frame.includes("[DONE]")) continue;
          const evt = JSON.parse(frame.slice(5)) as { text?: string; sources?: string[]; error?: string };
          if (evt.error) throw new Error(evt.error);
          if (evt.sources) patchLast((m) => ({ ...m, sources: evt.sources }));
          if (evt.text) patchLast((m) => ({ ...m, content: m.content + evt.text }));
        }
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setError((err as Error).message || "Couldn't reach the assistant.");
        setMessages((all) => (all[all.length - 1].content ? all : all.slice(0, -1)));
      }
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog" aria-label="Résumé assistant"
            className="flex max-h-[min(640px,78svh)] w-[min(420px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-violet/40 bg-[#0f0d1a]/95 shadow-[0_0_60px_-10px_rgba(139,92,246,0.6)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="flex items-center justify-between border-b border-line bg-violet/15 px-5 py-3 font-mono text-xs">
              <span className="text-orchid">Résumé assistant · RAG</span>
              <span className="text-soft">{busy ? "retrieving…" : "ready"}</span>
            </header>

            <div ref={scrollRef} aria-live="polite" className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {messages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "text-right" : ""}>
                  <p className={`whitespace-pre-wrap leading-relaxed ${m.role === "user" ? "inline-block rounded-2xl bg-violet px-4 py-2 text-white" : "text-soft"}`}>
                    {tidy(m.content) || (busy && i === messages.length - 1 ? "…" : "")}
                  </p>
                  {!!m.sources?.length && (
                    <p className="mt-2 flex flex-wrap gap-1.5 font-mono text-[0.65rem] text-soft">
                      <span className="text-orchid">sources</span>
                      {m.sources.map((s) => <span key={s} className="rounded-full border border-cyan/40 px-2 py-0.5 text-cyan">{s.replace(/\s*\(.*\)$/, "")}</span>)}
                    </p>
                  )}
                </div>
              ))}
              {!busy && (messages.length === 1 || messages[messages.length - 1].content) && !!followUps.length && (
                <div className="flex flex-wrap gap-2" aria-label="Suggested questions">
                  {followUps.map((q) => (
                    <button key={q} onClick={() => send(q)} className="rounded-full border border-line px-3 py-1.5 text-left text-sm transition-colors hover:border-orchid hover:text-orchid">{q}</button>
                  ))}
                </div>
              )}
              {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex border-t border-line">
              <input
                value={input} onChange={(e) => setInput(e.target.value)} disabled={busy} maxLength={500}
                aria-label="Your question" placeholder="Ask about projects, skills, experience…"
                className="min-w-0 flex-1 bg-transparent px-5 py-4 text-sm outline-none placeholder:text-soft disabled:opacity-60"
              />
              {busy ? (
                <button type="button" onClick={() => abortRef.current?.abort()} className="px-5 text-sm font-medium text-orchid">Stop</button>
              ) : (
                <button type="submit" className="px-5 text-sm font-medium text-orchid">Send</button>
              )}
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)} aria-expanded={open}
        className="btn-glow rounded-full px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
      >
        {open ? "Close" : "Ask my résumé ↗"}
      </button>
    </div>
  );
}
import { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const API_URL = import.meta.env.VITE_CHAT_API_URL ?? "http://localhost:3001/api/chat";

const GREETING: Message = {
  role: "assistant",
  content: "Hi, I'm a live assistant for this portfolio. Ask me about Anagha's experience, projects, or skills.",
};

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest message whenever messages change, streaming
  // updates, or the widget is opened.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming, open]);

  async function send() {
    const text = input.trim();
    if (!text || isStreaming) return;

    setError(null);
    setInput("");
    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...nextMessages, { role: "assistant", content: "" }]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? `Request failed (${res.status})`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (payload === "[DONE]") continue;

          const parsed = JSON.parse(payload) as { text?: string; error?: string };
          if (parsed.error) throw new Error(parsed.error);
          if (parsed.text) {
            setMessages((m) => {
              const copy = [...m];
              copy[copy.length - 1] = {
                role: "assistant",
                content: copy[copy.length - 1].content + parsed.text,
              };
              return copy;
            });
          }
        }
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setError((err as Error).message || "Something went wrong reaching the assistant.");
        setMessages((m) => m.slice(0, -1)); // drop the empty assistant bubble
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open && (
        <div className="frame-corners glass w-80 mb-3 flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <span className="font-mono text-xs text-accent">PORTFOLIO ASSISTANT</span>
            <span className="font-mono text-[0.6rem] text-ink-soft">
              {isStreaming ? "● thinking" : "● live"}
            </span>
          </div>

          <div ref={scrollRef} className="flex-1 max-h-72 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m, i) => (
              <p
                key={i}
                className={`text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === "assistant" ? "text-ink-soft" : "text-ink text-right"
                }`}
              >
                {m.content || (isStreaming && i === messages.length - 1 ? "…" : "")}
              </p>
            ))}
            {error && <p className="text-sm text-accent">{error}</p>}
          </div>

          <div className="flex border-t border-border">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask something…"
              disabled={isStreaming}
              className="flex-1 bg-transparent px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft disabled:opacity-60"
            />
            <button
              onClick={isStreaming ? stop : send}
              className="font-mono text-xs px-4 text-accent hover:bg-accent-soft transition-colors"
            >
              {isStreaming ? "STOP" : "SEND"}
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

import json
import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from groq import Groq
from pydantic import BaseModel, field_validator
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from resume_data import RESUME_TEXT

load_dotenv()

GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise RuntimeError("Missing GROQ_API_KEY — copy .env.example to .env and fill it in.")

MODEL = "llama-3.3-70b-versatile"  # swap to "llama-3.1-8b-instant" for faster/cheaper
MAX_TOKENS = 400
MAX_HISTORY_MESSAGES = 12  # keep the request small & the assistant on-topic

# The model is grounded ENTIRELY on resume_data.py — nothing here is hand-typed
# facts, so updating the resume file is the only thing needed to keep answers current.
SYSTEM_PROMPT = f"""You are the portfolio assistant embedded on Anagha Muthya's personal website.
Answer visitor questions ONLY using the resume text below — it is your complete and only source of
truth. Be concise (2-4 sentences), friendly, and specific.
If a question can't be answered from this resume, say you don't have that detail and suggest
emailing anagham175@gmail.com. Never invent experience, dates, numbers, or details not present below.

--- RESUME START ---
{RESUME_TEXT}
--- RESUME END ---"""

client = Groq(api_key=GROQ_API_KEY)
limiter = Limiter(key_func=get_remote_address)

app = FastAPI(title="Portfolio AI Assistant API")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this to your deployed frontend origin in production
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: str
    content: str

    @field_validator("role")
    @classmethod
    def role_must_be_valid(cls, v: str) -> str:
        if v not in ("user", "assistant"):
            raise ValueError("role must be 'user' or 'assistant'")
        return v


class ChatRequest(BaseModel):
    messages: list[ChatMessage]

    @field_validator("messages")
    @classmethod
    def messages_not_empty(cls, v: list[ChatMessage]) -> list[ChatMessage]:
        if not v:
            raise ValueError("messages must be a non-empty array")
        return v


def sse_event(payload: dict) -> str:
    return f"data: {json.dumps(payload)}\n\n"


def stream_groq_response(messages: list[ChatMessage]):
    trimmed = messages[-MAX_HISTORY_MESSAGES:]
    groq_messages = [{"role": "system", "content": SYSTEM_PROMPT}] + [
        {"role": m.role, "content": m.content} for m in trimmed
    ]

    try:
        stream = client.chat.completions.create(
            model=MODEL,
            max_tokens=MAX_TOKENS,
            messages=groq_messages,
            stream=True,
        )
        for chunk in stream:
            text = chunk.choices[0].delta.content
            if text:
                yield sse_event({"text": text})
        yield "data: [DONE]\n\n"
    except Exception as exc:  # noqa: BLE001 — surface any provider error to the client
        print(f"Groq stream error: {exc}")
        yield sse_event({"error": "The assistant hit a snag. Try again."})


@app.post("/api/chat")
@limiter.limit("15/minute")
async def chat(request: Request, body: ChatRequest):
    return StreamingResponse(
        stream_groq_response(body.messages),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "Connection": "keep-alive"},
    )


@app.get("/api/health")
async def health():
    return {"ok": True}

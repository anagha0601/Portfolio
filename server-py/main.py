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

load_dotenv()

GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise RuntimeError("Missing GROQ_API_KEY — copy .env.example to .env and fill it in.")

MODEL = "llama-3.3-70b-versatile"  # swap to "llama-3.1-8b-instant" for faster/cheaper
MAX_TOKENS = 400
MAX_HISTORY_MESSAGES = 12  # keep the request small & the assistant on-topic

# Grounding context so the model answers from real facts instead of guessing.
SYSTEM_PROMPT = """You are the portfolio assistant embedded on Anagha Muthya's personal website.
Answer visitor questions ONLY using the facts below. Be concise (2-4 sentences), friendly, and specific.
If asked something you can't answer from these facts, say you don't have that detail and suggest emailing anagham175@gmail.com.
Never invent experience, dates, or numbers that aren't listed here.

# Experience
Full Stack Developer, KrtrimaIQ Cognitive Solutions, Bangalore (Jan 2023 - Jul 2025):
React frontend + Azure AD SSO for a secure document management app (50+ employees, embedded in Microsoft Teams);
REST APIs with FastAPI for document retrieval/auth and school analytics (Python, MongoDB);
ETL pipelines in Azure Data Factory processing 1M+ records/week with SQL validation;
Django HR portal onboarding module; 5+ Power BI dashboards for an education NGO and a telecom client.

# Projects
- Research Paper Vetting System (NLP capstone, team of 4): SciBERT fine-tuning + classical ML (TF-IDF+LR, Ridge, Random Forest)
  across 5 quality dimensions, 85.3% F1 / 92.9% macro F1; 476-paper annotated dataset, 21 fields, 0-100 scoring system.
- Disfluency Detection System (team of 2): multi-encoder Transformer (Wav2Vec, Voc2Vec, Whisper) detecting 5 stutter types
  across 7 encoder combos, F1 0.829, generalized to FluencyBank and UCLASS.
- Multilabel Toxic Comment Classification (solo): end-to-end NLP pipeline, TF-IDF + feature engineering + ML models
  detecting group-targeted hate speech across multiple toxicity labels. GitHub: github.com/anagha0601/Multilabel-toxic-comment-classification
- AI-Powered Adaptive Honeypot (team of 4): Honeypot-as-a-Service on Azure with an LLM-driven deception engine
  (fake credentials/logs/microservices) and a React monitoring dashboard.
- Keylogger with ML-Based Anomaly Detection (solo, First Place at College Project Expo): custom keylogger built from
  scratch (keystrokes, screenshots, IP, audio) paired with ML anomaly detection on behavioral patterns.

# Skills
Languages: Python, Java, C++, SQL, HTML, CSS, JavaScript.
Frameworks: React.js, Django, FastAPI, Tailwind CSS, Material-UI.
Systems: REST API design, distributed pipelines, ETL automation, OOP, data structures & algorithms.
Data/Analytics: Power BI, Tableau, Azure Data Factory, PostgreSQL, MongoDB.
Cloud/Tools: Git, Azure, AWS, Microsoft Teams SDK.
Certifications: Microsoft Power BI Desktop for Business Intelligence (2023), Google Data Analytics,
Agile Project Management, Code Generation & Optimization using IBM Granite.

# Education
M.S., Computer & Information Science - Computational Linguistics, San Jose State University (Aug 2025 - Present), GPA 3.5/4.0.
B.E., Computer Science, Global Academy of Technology (Aug 2019 - Jun 2023), GPA 8.09/10.

# Writing
Medium posts: "Exploring Power BI as a Career Option as a Fresher" and
"Integrating Microsoft Teams with a React App: Process, Challenges, and Lessons Learned".

# Contact
Email: anagham175@gmail.com. Phone: (408) 569-8113. Open to ML, NLP, and full-stack internship roles."""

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

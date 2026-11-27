import json
import logging
import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field, field_validator
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

load_dotenv()
logging.basicConfig(level=logging.INFO)
log = logging.getLogger("api")

if not (os.getenv("GEMINI_API_KEY") or os.getenv("GROQ_API_KEY")):
    raise RuntimeError("Set GEMINI_API_KEY (or GROQ_API_KEY) in server-py/.env or your host's env vars.")

from rag.pipeline import RagPipeline  # noqa: E402  (after env is loaded)

pipeline: RagPipeline | None = None


@asynccontextmanager
async def lifespan(_: FastAPI):
    global pipeline
    pipeline = RagPipeline()  # builds the index once at startup
    yield


limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="Portfolio RAG Assistant", lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(
    CORSMiddleware,
    # Set ALLOWED_ORIGINS="https://your-site.vercel.app" in production.
    allow_origins=[o.strip() for o in os.getenv("ALLOWED_ORIGINS", "*").split(",")],
    allow_methods=["POST", "GET"],
    allow_headers=["*"],
)


class ChatMessage(BaseModel):
    role: str
    content: str = Field(min_length=1, max_length=1000)

    @field_validator("role")
    @classmethod
    def valid_role(cls, v: str) -> str:
        if v not in ("user", "assistant"):
            raise ValueError("role must be 'user' or 'assistant'")
        return v


class ChatRequest(BaseModel):
    messages: list[ChatMessage] = Field(min_length=1, max_length=30)

    @field_validator("messages")
    @classmethod
    def last_is_user(cls, v: list[ChatMessage]) -> list[ChatMessage]:
        if v[-1].role != "user":
            raise ValueError("last message must be from the user")
        return v


def sse(payload: dict) -> str:
    return f"data: {json.dumps(payload)}\n\n"


async def event_stream(messages: list[dict]):
    try:
        async for event in pipeline.stream(messages):
            yield sse(event)
        yield "data: [DONE]\n\n"
    except Exception as exc:  # noqa: BLE001
        log.exception("chat stream failed: %s", exc)
        yield sse({"error": "The assistant hit a snag. Try again."})


@app.post("/api/chat")
@limiter.limit("15/minute;150/day")
async def chat(request: Request, body: ChatRequest):
    messages = [m.model_dump() for m in body.messages]
    return StreamingResponse(
        event_stream(messages),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@app.get("/api/search")
@limiter.limit("30/minute")
async def search(request: Request, q: str = Query(min_length=2, max_length=200)):
    """Inspect what the retriever returns for a query (handy for debugging and demos)."""
    docs = pipeline.retriever.retrieve(q, k=4)
    return {"mode": pipeline.retriever.mode,
            "results": [{"label": d.metadata["label"], "text": d.page_content[:240]} for d in docs]}


@app.get("/api/health")
async def health():
    return {"ok": True, "retrieval": pipeline.retriever.mode if pipeline else None,
            "chunks": len(pipeline.chunks) if pipeline else 0}

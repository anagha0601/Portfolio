import json
import os

os.environ.setdefault("GROQ_API_KEY", "test")
os.environ["RAG_MODE"] = "bm25"

from fastapi.testclient import TestClient  # noqa: E402
from langchain_core.language_models.fake_chat_models import FakeListChatModel  # noqa: E402
from langchain_core.output_parsers import StrOutputParser  # noqa: E402

import main  # noqa: E402
from rag.pipeline import ANSWER_PROMPT, REWRITE_PROMPT  # noqa: E402


def events(resp):
    return [json.loads(l[6:]) for l in resp.text.split("\n\n") if l.startswith("data: {")]


def make_client(rewrite="rewritten query"):
    c = TestClient(main.app)
    c.__enter__()  # run lifespan -> builds the real index
    main.pipeline.answer_chain = ANSWER_PROMPT | FakeListChatModel(responses=["It reached 0.829 F1."]) | StrOutputParser()
    main.pipeline.rewrite_chain = REWRITE_PROMPT | FakeListChatModel(responses=[rewrite]) | StrOutputParser()
    return c


def test_health_and_search():
    c = make_client()
    h = c.get("/api/health").json()
    assert h["ok"] and h["chunks"] > 10
    r = c.get("/api/search", params={"q": "SciBERT paper vetting"}).json()
    assert any("Research Paper Vetting" in x["label"] for x in r["results"])


def test_chat_streams_sources_then_text_then_done():
    c = make_client()
    r = c.post("/api/chat", json={"messages": [{"role": "user", "content": "disfluency F1?"}]})
    ev = events(r)
    assert "sources" in ev[0] and any("Disfluency" in s for s in ev[0]["sources"])
    assert "".join(e["text"] for e in ev if "text" in e) == "It reached 0.829 F1."
    assert r.text.rstrip().endswith("[DONE]")


def test_followup_is_rewritten_for_retrieval():
    c = make_client(rewrite="Disfluency Detection System tools")
    r = c.post("/api/chat", json={"messages": [
        {"role": "user", "content": "tell me about the stutter project"},
        {"role": "assistant", "content": "It detects 5 stutter types."},
        {"role": "user", "content": "what tools did she use there?"}]})
    first = events(r)[0]
    assert first["query"] == "Disfluency Detection System tools"
    assert any("Disfluency" in s for s in first["sources"])


def test_validation():
    c = make_client()
    assert c.post("/api/chat", json={"messages": []}).status_code == 422
    bad = {"messages": [{"role": "assistant", "content": "hi"}]}
    assert c.post("/api/chat", json=bad).status_code == 422
    assert c.post("/api/chat", json={"messages": [{"role": "user", "content": "x" * 1001}]}).status_code == 422

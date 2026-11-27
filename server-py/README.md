# Portfolio RAG assistant

FastAPI + LangChain. Answers questions about Anagha from `knowledge/resume.md`.

Pipeline: markdown-aware chunking -> hybrid retrieval (BM25 + `bge-small` embeddings, Reciprocal Rank
Fusion) -> history-aware query rewrite (small model) -> grounded answer streamed from Groq over SSE,
with the retrieved sources sent first so the UI can show them.

## Run locally
    python -m venv venv && venv\Scripts\activate      # source venv/bin/activate on mac/linux
    pip install -r requirements.txt
    copy .env.example .env                             # then put your GROQ_API_KEY in it
    uvicorn main:app --reload --port 3001

Check retrieval without spending LLM calls: http://localhost:3001/api/search?q=stutter

## Update what the bot knows
Edit `knowledge/resume.md` (use `##` sections and `###` per project/job), redeploy. Nothing else changes.

## Test / evaluate
    pip install pytest
    python -m pytest -q tests          # API contract, streaming, validation
    python -m eval.run_eval            # retrieval hit@4 on 14 questions (bm25 and hybrid)

## Deploy on Render
Root directory `server-py`.  Build: `pip install -r requirements.txt && python -m rag.warmup`
Start: `uvicorn main:app --host 0.0.0.0 --port $PORT`
Env: `GEMINI_API_KEY` (or `GROQ_API_KEY`), `ALLOWED_ORIGINS=https://<your-vercel-url>`.
If the free instance runs out of memory, set `RAG_MODE=bm25` (keyword retrieval only).

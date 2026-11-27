"""Run at build time so the embedding model is cached before the server starts."""
import os

from rag.retriever import FastEmbed

try:
    FastEmbed(os.getenv("EMBED_MODEL", "BAAI/bge-small-en-v1.5"),
              os.getenv("EMBED_CACHE", ".fastembed_cache")).embed_query("warmup")
    print("embedding model cached")
except Exception as exc:  # non-fatal: the server falls back to BM25
    print(f"warmup skipped: {exc}")

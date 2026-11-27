"""Hybrid retriever: BM25 (keywords) + dense embeddings, fused with Reciprocal Rank Fusion.

BM25 catches exact terms (SciBERT, FastAPI, GPA); embeddings catch paraphrases
("what has she built for security?"). If the embedding model can't load (low memory, no
network on first boot) it degrades to BM25 only instead of taking the API down.
"""
import logging
import os
import re

from langchain_core.documents import Document
from langchain_core.embeddings import Embeddings
from langchain_core.vectorstores import InMemoryVectorStore
from rank_bm25 import BM25Okapi

log = logging.getLogger("rag.retriever")

_STOP = {
    "a", "an", "the", "of", "and", "or", "to", "in", "on", "for", "with", "is", "are", "was",
    "were", "did", "does", "do", "what", "which", "who", "how", "her", "she", "it", "this",
    "that", "at", "by", "me", "tell", "about", "has", "have", "had", "any", "anagha",
}

_SYN = {
    "work": ["experience", "developer"], "worked": ["experience", "developer"],
    "job": ["experience", "developer"], "career": ["experience", "developer"],
    "history": ["experience"], "employment": ["experience"], "company": ["experience"],
    "professional": ["experience"], "background": ["experience", "education"],
    "study": ["education"], "studied": ["education"], "degree": ["education"],
    "school": ["education"], "university": ["education"], "college": ["education"],
    "built": ["projects"], "build": ["projects"], "made": ["projects"],
    "tech": ["skills"], "technologies": ["skills"], "stack": ["skills"],
    "email": ["contact"], "reach": ["contact"], "phone": ["contact"],
    "blog": ["writing"], "blogs": ["writing"], "article": ["writing"], "medium": ["writing"],
    "award": ["awards"], "won": ["awards"], "prize": ["awards"],
}


def _stem(t: str) -> str:
    return t[:-1] if len(t) > 4 and t.endswith("s") and not t.endswith("ss") else t


def tokenize(text: str) -> list[str]:
    return [_stem(t) for t in re.findall(r"[a-z0-9+#.]+", text.lower()) if t not in _STOP]


def expand_query(text: str) -> list[str]:
    toks = tokenize(text)
    extra = [_stem(x) for t in re.findall(r"[a-z0-9+#.]+", text.lower()) for x in _SYN.get(t, [])]
    return toks + extra


def rrf(ranked: list[tuple[float, list[Document]]], k: int = 60) -> list[Document]:
    """Reciprocal Rank Fusion over weighted ranked lists."""
    scores: dict[str, float] = {}
    docs: dict[str, Document] = {}
    for weight, results in ranked:
        for rank, doc in enumerate(results):
            key = doc.page_content
            scores[key] = scores.get(key, 0.0) + weight / (k + rank + 1)
            docs[key] = doc
    return [docs[key] for key in sorted(scores, key=scores.__getitem__, reverse=True)]


class FastEmbed(Embeddings):
    """Small ONNX embedding model (no torch), wrapped as a LangChain Embeddings."""

    def __init__(self, model_name: str, cache_dir: str):
        from fastembed import TextEmbedding

        self.model = TextEmbedding(model_name=model_name, cache_dir=cache_dir)

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        return [v.tolist() for v in self.model.embed(texts)]

    def embed_query(self, text: str) -> list[float]:
        return next(iter(self.model.query_embed(text))).tolist()


class HybridRetriever:
    def __init__(self, chunks: list[Document], fetch_k: int = 6, dense_weight: float = 0.6):
        self.fetch_k = fetch_k
        self.dense_weight = dense_weight
        self.chunks = chunks
        self.bm25 = BM25Okapi([tokenize(c.metadata["label"] + " " + c.page_content) for c in chunks])
        self.store: InMemoryVectorStore | None = None
        self.mode = "bm25"

        if os.getenv("RAG_MODE", "hybrid").lower() != "bm25":
            try:
                embeddings = FastEmbed(
                    os.getenv("EMBED_MODEL", "BAAI/bge-small-en-v1.5"),
                    os.getenv("EMBED_CACHE", ".fastembed_cache"),
                )
                self.store = InMemoryVectorStore(embeddings)
                self.store.add_documents(chunks)
                self.mode = "hybrid"
            except Exception as exc:  # noqa: BLE001
                log.warning("Dense retrieval unavailable, using BM25 only: %s", exc)

    def _keyword_search(self, query: str) -> list[Document]:
        scores = self.bm25.get_scores(expand_query(query))
        ranked = sorted(range(len(scores)), key=scores.__getitem__, reverse=True)
        return [self.chunks[i] for i in ranked[: self.fetch_k] if scores[i] > 0]

    _INTENT = {"project": "Projects", "skill": "Skills", "education": "Education",
               "experience": "Experience", "writing": "Writing", "contact": "Contact"}

    def _section_first(self, query: str, docs: list[Document]) -> list[Document]:
        """Broad questions ('what projects...') should see the whole section, not a lucky top-k."""
        toks = set(expand_query(query))
        for key, prefix in self._INTENT.items():
            if key in toks or any(t.startswith(key) for t in toks):
                section = [c for c in self.chunks if c.metadata["label"].startswith(prefix)]
                rest = [d for d in docs if d not in section]
                return section + rest
        return docs

    def retrieve(self, query: str, k: int = 4) -> list[Document]:
        lists: list[tuple[float, list[Document]]] = [
            (1 - self.dense_weight if self.store else 1.0, self._keyword_search(query))
        ]
        if self.store:
            lists.append((self.dense_weight, self.store.similarity_search(query, k=self.fetch_k)))
        return self._section_first(query, rrf(lists))[:k]
"""Load markdown knowledge files and split them into retrieval chunks.

Two-stage split: first by markdown headings (keeps each project / job intact and gives
every chunk a human-readable label), then by size for anything long. Headings stay in
the chunk text so they help both keyword and embedding retrieval.
"""
from pathlib import Path

from langchain_core.documents import Document
from langchain_text_splitters import MarkdownHeaderTextSplitter, RecursiveCharacterTextSplitter

KNOWLEDGE_DIR = Path(__file__).resolve().parent.parent / "knowledge"
HEADERS = [("#", "doc"), ("##", "section"), ("###", "item")]


def load_chunks(chunk_size: int = 800, chunk_overlap: int = 100) -> list[Document]:
    by_heading = MarkdownHeaderTextSplitter(HEADERS, strip_headers=False)
    by_size = RecursiveCharacterTextSplitter(chunk_size=chunk_size, chunk_overlap=chunk_overlap)
    chunks: list[Document] = []
    for path in sorted(KNOWLEDGE_DIR.glob("*.md")):
        for doc in by_heading.split_text(path.read_text(encoding="utf-8")):
            for chunk in by_size.split_documents([doc]):
                meta = chunk.metadata
                label = " > ".join(p for p in (meta.get("section"), meta.get("item")) if p)
                meta["source"] = path.name
                meta["label"] = label or meta.get("doc", path.stem)
                chunks.append(chunk)
    return chunks

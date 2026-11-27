"""Retrieval evaluation: hit@4 over hand-written questions.  Run: python -m eval.run_eval"""
import os
import sys

from rag.ingest import load_chunks
from rag.retriever import HybridRetriever

# (question, text that must appear in at least one of the top-4 chunks)
CASES = [
    ("What F1 did the disfluency detector reach?", "0.829"),
    ("Which models did she fine-tune for paper vetting?", "SciBERT"),
    ("What is her GPA at SJSU?", "3.5"),
    ("Did she win any awards?", "First Place"),
    ("What did she build at KrtrimaIQ with Azure Data Factory?", "1 million records"),
    ("Has she worked on cybersecurity projects?", "Honeypot"),
    ("What does she use for SSO?", "Azure AD"),
    ("Which dashboards did she build?", "Power BI dashboards"),
    ("Tell me about hate speech detection", "toxic comment"),
    ("How can I contact her?", "anagham175@gmail.com"),
    ("What cloud platforms does she know?", "AWS"),
    ("Where did she do her bachelor's degree?", "Global Academy of Technology"),
    ("Has she published research?", "ICAET"),
    ("What does she write about on Medium?", "Microsoft Teams"),
]


def main() -> None:
    chunks = load_chunks()
    for mode in ("bm25", "hybrid"):
        os.environ["RAG_MODE"] = mode
        retriever = HybridRetriever(chunks)
        if retriever.mode != mode:
            print(f"[{mode}] skipped (unavailable here)")
            continue
        hits = 0
        for question, needle in CASES:
            top = retriever.retrieve(question, k=4)
            ok = any(needle.lower() in d.page_content.lower() for d in top)
            hits += ok
            if not ok:
                print(f"  MISS [{mode}] {question!r} -> {[d.metadata['label'] for d in top]}")
        print(f"[{mode}] hit@4 = {hits}/{len(CASES)}")
    sys.exit(0)


if __name__ == "__main__":
    main()

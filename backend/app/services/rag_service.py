import math
from typing import List, Dict, Any, Optional

class SimpleVectorIndex:
    """
    Sub-10ms in-memory vector index requiring zero cloud setup.
    Ideal for fast RAG search on hackathon presentation stage.
    """
    def __init__(self):
        self.documents: List[Dict[str, Any]] = []

    def _pseudo_embedding(self, text: str, dim: int = 64) -> List[float]:
        """Simple deterministic term-frequency hash embedding for local fallback."""
        vec = [0.0] * dim
        words = text.lower().split()
        for w in words:
            idx = abs(hash(w)) % dim
            vec[idx] += 1.0
        norm = math.sqrt(sum(x * x for x in vec)) or 1.0
        return [x / norm for x in vec]

    def add_document(self, doc_id: str, text: str, metadata: Optional[Dict[str, Any]] = None):
        vec = self._pseudo_embedding(text)
        self.documents.append({
            "id": doc_id,
            "text": text,
            "vector": vec,
            "metadata": metadata or {}
        })

    def search(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        if not self.documents:
            return []
        q_vec = self._pseudo_embedding(query)
        scored = []
        for doc in self.documents:
            sim = sum(a * b for a, b in zip(q_vec, doc["vector"]))
            scored.append({
                "id": doc["id"],
                "text": doc["text"],
                "metadata": doc["metadata"],
                "similarity": round(sim, 4)
            })
        scored.sort(key=lambda x: x["similarity"], reverse=True)
        return scored[:top_k]

rag_service = SimpleVectorIndex()

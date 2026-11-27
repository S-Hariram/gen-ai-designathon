# Fast In-Memory RAG & Semantic Retrieval Skill

This skill defines the architecture for building lightning-fast (<50ms), zero-infrastructure **Retrieval-Augmented Generation (RAG)** systems for hackathons.

---

## 1. Why Heavy Vector DBs Fail Hackathons

Running cloud vector databases (Pinecone, Weaviate) during hackathons introduces:
- API key latency & network roundtrips.
- Cold-start delays and authentication failures on stage.
- Billing credit exhaustion.

**The Hackathon Winning Solution:**  
Use **in-memory vector search with SQLite or NumPy cosine similarity** or local ChromaDB/FAISS. It runs 100% local, requires 0 external credentials, and searches embeddings in **<10 milliseconds**.

---

## 2. In-Memory Vector Search Architecture

```python
import numpy as np
from typing import List, Dict

class LocalVectorIndex:
    """
    Sub-10ms in-memory cosine similarity vector index.
    Zero infrastructure required.
    """
    def __init__(self):
        self.documents: List[Dict] = []
        self.embeddings: List[np.ndarray] = []

    def add_document(self, doc_id: str, text: str, embedding: List[float], metadata: dict = None):
        norm_emb = np.array(embedding, dtype=np.float32)
        norm_emb = norm_emb / (np.linalg.norm(norm_emb) + 1e-9)
        self.documents.append({"id": doc_id, "text": text, "metadata": metadata or {}})
        self.embeddings.append(norm_emb)

    def search(self, query_embedding: List[float], top_k: int = 3) -> List[Dict]:
        if not self.embeddings:
            return []
        q_emb = np.array(query_embedding, dtype=np.float32)
        q_emb = q_emb / (np.linalg.norm(q_emb) + 1e-9)
        
        # Fast vectorized matrix dot-product
        sims = np.dot(np.array(self.embeddings), q_emb)
        top_indices = np.argsort(sims)[::-1][:top_k]
        
        return [
            {**self.documents[idx], "similarity": float(sims[idx])}
            for idx in top_indices
        ]
```

---

## 3. High-Quality Chunking Rules

1. **Semantic Markdown Chunking:**  
   Split by `## ` headers rather than arbitrary 500-character cuts so headers and context stay intact.
2. **Chunk Overlap (15-20%):**  
   Retain a 50-token overlap between chunks to avoid cutting sentences or thoughts in half.
3. **Context Injection Template:**
   ```
   Context Information:
   ---
   [Source: {doc_title} | Section: {header}]
   {chunk_text}
   ---
   Answer the question strictly using the context above. If the context does not contain the answer, state "I do not have sufficient information in the provided records."
   ```

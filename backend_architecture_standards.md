# Backend Engineering & Sub-Millisecond API Standards Skill

This skill defines the official **Master-Grade Backend Standards** for high-velocity hackathons. It guarantees zero token wastage for AI agents, lightning-fast (<15ms) database queries, strict naming conventions, and a unified, predictable API response dictionary across every single endpoint.

---

## 1. The Token-Economy Rule: Anti-Bloat Codebase (Max 150 Lines)

> **Why This Wins Hackathons:**  
> Large, monolithic 1,000-line files burn AI context windows, cause agent hallucination, slow down turn completion, and create massive merge conflicts for your team.

### Strict File Budget Rules:
- **Max 150 lines per file:** If a file exceeds 150 lines, it MUST be broken into focused sub-modules.
- **Single Responsibility Principle (SRP):**
  - 1 Endpoint Route file handles 1 resource domain (e.g., `api/v1/endpoints/items.py`).
  - 1 Service handles business logic for 1 resource (e.g., `services/item_service.py`).
  - 1 Repository handles database access for 1 table (e.g., `repositories/item_repository.py`).
- **Zero Bloat Comments:** Avoid verbose docstrings that re-state what the code does. Keep code self-documenting.

---

## 2. Universal API Response Envelope: Consistent Data Structure

Every single API response across the entire backend MUST return the exact same dictionary structure:

### Successful Response Format (`HTTP 200/201`)
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "meta": {
    "timestamp": "2026-11-27T14:45:00Z",
    "execution_ms": 3.8
  }
}
```

### Error Response Format (`HTTP 400/404/500`)
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "ITEM_NOT_FOUND",
    "message": "Item with ID 42 could not be found",
    "details": null
  },
  "meta": {
    "timestamp": "2026-11-27T14:45:00Z",
    "execution_ms": 1.2
  }
}
```

### Pydantic Generic Schema Implementation:
```python
from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel

T = TypeVar("T")

class ResponseMeta(BaseModel):
    timestamp: str
    execution_ms: Optional[float] = None

class ErrorDetail(BaseModel):
    code: str
    message: str
    details: Optional[Any] = None

class ApiResponse(BaseModel, Generic[T]):
    success: bool
    data: Optional[T] = None
    message: Optional[str] = None
    error: Optional[ErrorDetail] = None
    meta: Optional[ResponseMeta] = None
```

---

## 3. Sub-Millisecond Database Query Rules (<15ms)

Hackathon demos can freeze when unindexed queries run on stage. All repository methods must follow these high-speed rules:

1. **Mandatory Indexing:**  
   Every column used in a `.filter()`, `WHERE`, or `JOIN` clause MUST have `index=True` in the model definition.
   ```python
   # Correct
   id = Column(Integer, primary_key=True, index=True)
   user_id = Column(Integer, ForeignKey("users.id"), index=True)
   status = Column(String(50), index=True)
   ```
2. **Selective Column Projection (No `SELECT *` for Heavy Tables):**  
   For large tables with large text/embeddings, query only necessary columns:
   ```python
   # Fast
   db.query(Item.id, Item.title).filter(Item.status == "active").all()
   ```
3. **Pagination by Default:**  
   Never execute an unbounded `.all()`. Always pass `limit` (max 100) and `skip`.
4. **Lean Transactions:**  
   Keep DB session scopes short. Perform calculations outside of open DB transactions.

---

## 4. Strict Naming Conventions

Consistency allows team members and AI assistants to navigate the codebase instantly without searching:

| Entity | Convention | Example |
| :--- | :--- | :--- |
| **Python Files & Modules** | `snake_case.py` | `item_service.py`, `resend_client.py` |
| **Classes & Models** | `PascalCase` | `ItemRepository`, `UserCreateRequest` |
| **Functions & Methods** | `snake_case` | `get_item_by_id()`, `send_alert_email()` |
| **Variables & Parameters** | `snake_case` | `item_id`, `created_record` |
| **Constants & Config Keys**| `SCREAMING_SNAKE_CASE` | `DATABASE_URL`, `DEFAULT_PAGE_SIZE` |
| **API Endpoints (URLs)** | `kebab-case` or plural nouns | `/api/v1/items`, `/api/v1/user-profiles` |
| **Database Table Names** | Plural `snake_case` | `items`, `user_accounts`, `prompt_runs` |

---

## 5. Clean Architecture Layer Isolation Checklist

```
API Endpoint (Router)
      │  Receives validated Request Schema
      ▼
Service Layer
      │  Executes business rules, LLM prompts, notifications
      ▼
Repository Layer
      │  Runs sub-millisecond indexed SQL/ORM queries
      ▼
Database (SQLite / PostgreSQL)
```

- **Router:** ONLY parses HTTP requests and returns `ApiResponse[T]`.
- **Service:** Handles business calculations, AI agents, third-party APIs. NEVER runs raw SQL.
- **Repository:** ONLY performs CRUD and query operations. NEVER handles HTTP status codes or exceptions.
- **Schemas:** Data transfer objects (DTOs) with Pydantic validation.

---

## 6. Real-Time Performance Middleware

FastAPI middleware automatically measures request execution time in milliseconds and attaches it to the response header `X-Process-Time-Ms` and metadata envelope.

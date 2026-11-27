# Backend Engineering & Sub-Millisecond API Standards Skill

This skill defines the official **Master-Grade Backend Standards** for high-velocity hackathons. It guarantees clean layer isolation, lightning-fast (<15ms) database queries, strict naming conventions, and a unified, predictable API response dictionary across every single endpoint.

---

## 1. Practical File Size & Token Economics (Balanced Modularity)

> **Realistic Rule:**  
> We do NOT enforce microscopic line limits that fragment code into dozens of tiny files.  
> Instead, we enforce the **Single Responsibility Principle (SRP)** with healthy, practical boundaries:

### Guidelines:
- **Sweet Spot: 200 – 350 lines per file:** This is the ideal range for a complete, readable service, repository, or router.
- **Upper Ceiling: ~500 lines:** If a file grows beyond 400-500 lines, evaluate if it is doing multiple jobs (e.g., both LLM orchestration and DB storage) and split by responsibility.
- **Single Responsibility (SRP):**
  - 1 Endpoint Route file per domain (e.g., `endpoints/items.py`, `endpoints/auth.py`).
  - 1 Service per domain (e.g., `services/item_service.py`, `services/ai_service.py`).
  - 1 Repository per database table (e.g., `repositories/item_repository.py`).
- **Why this matters for AI Agents:**  
  Modular files allow the AI to read only the exact service or endpoint it needs to edit, rather than ingesting a 2,000-line monolithic script. This saves prompt tokens, speeds up responses, and avoids breaking unrelated features.

---

## 2. Universal API Response Envelope

Every single API response across the entire backend returns the exact same envelope structure:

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

---

## 3. Sub-Millisecond Database Query Rules (<15ms)

Hackathon demos can freeze when unindexed queries run on stage. All repository methods must follow these high-speed rules:

1. **Mandatory Indexing:**  
   Every column used in a `.filter()`, `WHERE`, or `JOIN` clause MUST have `index=True` in the model definition.
   ```python
   id = Column(Integer, primary_key=True, index=True)
   user_id = Column(Integer, ForeignKey("users.id"), index=True)
   status = Column(String(50), index=True)
   ```
2. **Selective Column Projection (No `SELECT *` for Heavy Tables):**  
   For large tables with large text/embeddings, query only necessary columns.
3. **Pagination by Default:**  
   Never execute an unbounded `.all()`. Always pass `limit` (default 50-100) and `skip`.
4. **Lean Transactions:**  
   Keep DB session scopes short. Perform external network calls (LLM, Resend) **outside** of open database transactions.

---

## 4. Strict Naming Conventions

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

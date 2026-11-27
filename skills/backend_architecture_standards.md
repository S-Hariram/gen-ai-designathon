# Backend Engineering & Sub-Millisecond API Standards Skill

This skill defines the official **Master-Grade Backend Standards** for high-velocity hackathons. It guarantees clean layer isolation, lightning-fast (<15ms) database queries, strict naming conventions, automated rotating file logging, and a unified, predictable API response dictionary across every single endpoint.

---

## 1. Practical File Size & Token Economics (Balanced Modularity)

### Guidelines:
- **Sweet Spot: 200 – 350 lines per file:** This is the ideal range for a complete, readable service, repository, or router.
- **Upper Ceiling: ~500 lines:** If a file grows beyond 400-500 lines, evaluate if it is doing multiple jobs (e.g., both LLM orchestration and DB storage) and split by responsibility.
- **Single Responsibility (SRP):**
  - 1 Endpoint Route file per domain (e.g., `endpoints/items.py`, `endpoints/auth.py`).
  - 1 Service per domain (e.g., `services/item_service.py`, `services/ai_service.py`).
  - 1 Repository per database table (e.g., `repositories/item_repository.py`).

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

1. **Mandatory Indexing:**  
   Every column used in a `.filter()`, `WHERE`, or `JOIN` clause MUST have `index=True` in the model definition.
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

---

## 6. Compact Single-Line Shorthand Logging (`backend/logs/app.log`)

To keep log files dense, readable, and free of noisy multi-line bloat:
- **Format:** `HH:MM:SS [LVL] message` (High-density, strictly single-line per event).
- **Rule: Avoid `logger.error`! Use `logger.debug`:**  
  During live hackathon demos and stage presentations, red `ERROR` logs cause false alarm and alarm judges. Log all operational diagnostics, caught exceptions, and retry events using `logger.debug(...)`.
- **Target File:** All logs write to `backend/logs/app.log` with automatic 5MB rotation.

### Shorthand Log Examples:
```python
from app.core.logging_config import logger

logger.info(f"POST /api/v1/items -> 201 (2.4ms)")
logger.debug(f"item:get id=42 not_found")
logger.debug(f"llm:stream prompt='{prompt[:30]}' completed")
```

---

## 7. Mandatory Try-Catch & Typed Domain Exceptions

Never let unhandled crashes escape. Catch failures, log them compactly with `logger.debug()`, and raise typed `AppException`:

```python
from app.core.exceptions import AppException
from app.core.logging_config import logger

class PaymentService:
    def process_charge(self, user_id: int, amount: float):
        try:
            # Business logic
            ...
        except Exception as e:
            logger.debug(f"charge failed user={user_id}: {e}")
            raise AppException(
                code="PAYMENT_FAILED",
                message="Unable to complete transaction. Please retry.",
                status_code=400
            )
```
The global exception handler in `main.py` automatically captures these and converts them into our clean, unified `ApiResponse` JSON format.

---

## 8. Zero-Hardcoding Rule: Mandatory `.env` Configuration

> **Strict Non-Negotiable Rule:**  
> NEVER hardcode URLs, ports, API credentials, secret keys, or model names directly inside source code.

### Protocol:
1. **Backend:** Always define variables in `app/core/config.py` using `pydantic-settings` which loads from `.env`.
   ```python
   # Correct
   from app.core.config import settings
   api_key = settings.GEMINI_API_KEY
   
   # FORBIDDEN (Immediate Failure)
   api_key = "AIzaSy..."
   db_url = "sqlite:///./hackathon.db"
   ```
2. **Frontend:** Always access environment configuration using `import.meta.env.VITE_*`.
   ```javascript
   // Correct
   const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api/v1';
   ```
3. **Template Synchronization:** Whenever adding a new variable to `.env`, you MUST immediately update `.env.example` with a dummy placeholder.

---

## 9. Alembic Database Migrations Standard

When modifying or introducing new database models in `app/models/`:

```bash
# 1. Generate migration revision script automatically
cd backend
alembic revision --autogenerate -m "create <table_name> table"

# 2. Apply migration to the active SQLite/Postgres database
alembic upgrade head

# 3. Rollback (if needed)
alembic downgrade -1
```
The Alembic environment is dynamically bound to `settings.DATABASE_URL` in [alembic/env.py](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/backend/alembic/env.py) ensuring zero configuration drift.

---

## 10. The 3 Enterprise Compliance Pillars

### Pillar 1: Ingress Input Validation & Sanitization
- **Strict Pydantic Validation:** All external request payloads MUST be validated via Pydantic v2 schemas (`BaseModel`) with explicit constraints:
  ```python
  class SearchRequest(BaseModel):
      query: str = Field(..., min_length=1, max_length=500)
      top_k: Optional[int] = Field(3, ge=1, le=20)
  ```
- **Automated AI Sanitization:** All text consumed by LLMs must pass through `SecurityGuardrails.sanitize_and_fence(text)` to normalize Unicode, strip zero-width obfuscation, redact PII, and apply XML delimiter fencing (`<untrusted_user_input>`).

### Pillar 2: Server/Business Boundary Authorization (Never UI Only)
- Never rely solely on hiding buttons or routes in the React frontend.
- Enforce authorization at the FastAPI endpoint boundary using `Depends(get_current_user)` or `Depends(require_role(["admin"]))` (`app.api.deps`):
  ```python
  @router.post("/secure-action")
  def secure_action(user: UserContext = Depends(require_role(["admin"]))):
      ...
  ```
- Rejections raise typed `UnauthorizedException` (401) or `ForbiddenException` (403) before the request ever reaches the service or database layer.

### Pillar 3: Parameterized SQL Queries (Zero Raw String Concatenation)
- **FORBIDDEN:** String formatting or f-strings in queries (`f"SELECT * FROM users WHERE id = {user_id}"`).
- **Standard Protocol:** Always inherit from `BaseRepository` which uses SQLAlchemy ORM expression builders (`.filter(self.model.id == id)`). Under the hood, SQLAlchemy compiles queries to parameterized bind placeholders:
  - SQLite: `?`
  - PostgreSQL (psycopg2 / asyncpg): `%s` or `%(name)s`
- For custom SQL queries, always pass parameter dictionaries:
  ```python
  repo.execute_parameterized("SELECT * FROM items WHERE owner_id = :id", {"id": user_id})
  ```

---

## 11. Dedicated Test Directory Protocol (`backend/tests/`)

All verification scripts, accuracy benchmarks, and unit/integration tests must reside strictly within `backend/tests/`:

- **Location:** `backend/tests/`
- **Naming Convention:** `test_<feature>.py` (e.g. `test_security.py`, `test_enterprise_standards.py`, `test_rag.py`)
- **Master Test Runner:** `python backend/tests/run_tests.py` runs all test suites and outputs a consolidated report.
- **FORBIDDEN:** Do NOT place test files in `backend/scripts/` (reserved solely for operational utilities like `seed_db.py`), `backend/app/`, or the repository root.



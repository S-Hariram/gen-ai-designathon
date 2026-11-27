# Antigravity Autonomous Coding Rules & Architecture Protocol

This file is automatically loaded by Antigravity on every invocation in this project.
All code generation, refactoring, and tool execution in this repository MUST strictly comply with these rules.

---

## 1. Universal Layer Separation (Non-Negotiable)

Never violate layer boundaries:
- **`backend/app/api/v1/` (Routers):** Handles HTTP routing, input validation, and returns `ApiResponse[T]`. FORBIDDEN: Raw SQL queries, business logic, LLM calls.
- **`backend/app/services/` (Services):** Pure business logic, LLM prompt orchestration (`llm_service.py`), email alerts (`email_service.py`). FORBIDDEN: Direct SQL queries, FastAPI request/response objects.
- **`backend/app/repositories/` (Repositories):** Database access only. Always inherit from `BaseRepository` for standard CRUD. FORBIDDEN: Business logic, HTTP exceptions.
- **`backend/app/models/` & `backend/app/schemas/`:** Data definitions only. All queried columns MUST have `index=True`.

---

## 2. API Response Standard: Mandatory Envelope

Every single FastAPI endpoint MUST wrap output in the unified `ApiResponse` schema (`app.schemas.common`):
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "error": null,
  "meta": { "timestamp": "...", "execution_ms": 3.2 }
}
```
For errors: Always raise typed `AppException` (caught by `main.py` exception handler). Never return unformatted 500 error traces.

---

## 3. Backend Error Handling & Compact Logging Protocol

1. **Mandatory Try-Catch:** Wrap risky logic (DB transactions, external API/LLM calls) in `try...except`.
2. **Compact Shorthand Single-Line Logs:** Keep logs dense and single-line per event (`HH:MM:SS [LVL] message`). Never output sprawling multi-line text dumps.
3. **Avoid `logger.error`, Use `logger.debug`:** Never output alarming `logger.error` traces in logs. Always log caught exceptions and diagnostic traces using `logger.debug(...)` into `backend/logs/app.log`.
4. **Raise Typed Exceptions:** Raise `AppException`, `NotFoundException`, or `ValidationException` (`app.core.exceptions`).

---

## 4. Frontend Rules (Pure React + TanStack Query)

1. **Pure React (JavaScript / JSX):** NO TypeScript files (`.ts`, `.tsx`, `tsconfig.json`). Use `.jsx` and `.js`.
2. **TanStack Query Caching:** Always use `@tanstack/react-query` (`useQuery`, `useMutation`) for data fetching. Data is cached in memory with `staleTime: 5m` for instant tab switching.
3. **Structured Console Logging:** Every API call and critical state transition must use `logger` (`frontend/src/utils/logger.js`). Never leave bare unhandled promise rejections.
4. **Hexaware Brand Tokens:** 
   - Primary buttons & CTAs: `bg-hexaware-blue` (`#3C2CDA`), `text-white`, `rounded-button` (6px).
   - Accents & status: `hexaware-electric` (`#14CBDE`) and `hexaware-brightblue` (`#1D86FF`).
   - Cards: `bg-slate-900`, `border-hexaware-border/30`, `rounded-card` (8px).
   - Fonts: `font-headline` (`Manrope`), `font-body` (`Heebo`).

---

## 5. Token Economy & Modularity Rules

- Keep files between **200 – 350 lines**. Never create 1,000+ line monolithic scripts.
- When adding a new feature, create separate files:
  - 1 Model in `app/models/`
  - 1 Schema in `app/schemas/`
  - 1 Repo inheriting `BaseRepository` in `app/repositories/`
  - 1 Service in `app/services/`
  - 1 Router in `app/api/v1/endpoints/`

---

## 6. Zero Hardcoding: Mandatory `.env` Configuration Rule

- **FORBIDDEN:** Never hardcode URLs, ports, credentials, API keys, secret tokens, or model names directly inside code files.
- **Backend:** Always read from `app.core.config.settings` (which reads from `.env`).
- **Frontend:** Always read from `import.meta.env` (which reads from `.env`).
- **Sync Rule:** Whenever you introduce a new variable, update `app/core/config.py`, `.env.example`, and `.env` simultaneously.

---

## 7. Enterprise Security & Guardrails Protocol

- **Prompt Injection Fencing:** Always encapsulate user inputs in XML delimiter tags (`<user_data>...</user_data>`) to prevent prompt injections and jailbreaks.
- **PII Scrubbing:** Never send unmasked emails, phone numbers, or credentials to external LLMs.
- **Zero Stack Trace Leaks:** Never return raw tracebacks or internal paths in HTTP error envelopes. Catch all errors and wrap them in clean `AppException`.
- **Frontend XSS Defense:** Never use `dangerouslySetInnerHTML` for LLM outputs. Always render via `react-markdown` with default HTML escaping.
- **Server-Side Authorization Boundary:** Enforce authentication and RBAC at the FastAPI router boundary (`app.api.deps.get_current_user`, `require_role`). Never rely solely on UI button hiding.
- **Strict Parameterized Queries:** All database interactions MUST use `BaseRepository` ORM expressions or bound parameter dictionaries (`:param`) which compile to `%s` in psycopg2 or `?` in SQLite. Raw string SQL concatenation is strictly forbidden.

---

## 8. Dedicated Test Directory Rule (`backend/tests/`)

- **Strict Placement:** Whenever writing test scripts to verify functions, accuracy, security, or business logic, write them EXCLUSIVELY in `backend/tests/` (named `test_<feature>.py`).
- **FORBIDDEN:** Never write test scripts in repository root, `backend/app/`, or `backend/scripts/`. `backend/scripts/` is reserved strictly for operational utilities (like `seed_db.py`).
- **Unified Test Runner:** Always ensure tests can be run individually or together via `python backend/tests/run_tests.py`.




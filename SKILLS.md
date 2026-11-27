# Hackathon Engineering & Architecture Standards (SKILLS.md)

This document establishes the mandatory architectural patterns, layer boundaries, and development workflows for this hackathon project. All team members and AI assistants must follow these standards to ensure parallel team collaboration without merge conflicts or architectural rot.

---

## 1. Architectural Philosophy: Strict Layer Separation

To prevent spaghetti code under hackathon time pressure, our code strictly adheres to a **4-tier separation of concerns**:

```
[ Frontend (React + TS) ]
           │  HTTP / JSON
           ▼
[ API Layer (Routers/Controllers) ]  <── app/api/v1/
           │  Validated DTOs (Pydantic)
           ▼
[ Service Layer (Business Logic) ]   <── app/services/
           │  Domain Entities & Logic
           ▼
[ Repository Layer (DB Access) ]     <── app/repositories/
           │  Queries / CRUD operations
           ▼
[ Database & External APIs ]         <── SQLite/PostgreSQL, LLMs, Resend
```

### Layer Boundaries & Rules

| Layer | Directory | Responsibility | Allowed to Call | FORBIDDEN |
| :--- | :--- | :--- | :--- | :--- |
| **API Layer** | `backend/app/api/` | HTTP routing, request parsing, response formatting, status codes | Service Layer, Schema DTOs | Direct DB queries, business math, external API calls |
| **Service Layer** | `backend/app/services/` | Business rules, AI/LLM orchestration, email alerts (Resend), workflow logic | Repository Layer, external clients | FastAPI Request/Response objects, raw SQL |
| **Repository Layer** | `backend/app/repositories/` | Pure DB queries (CRUD), filtering, joins, transaction handling | DB Models, Session | Direct HTTP responses, business calculations |
| **Schemas / Models** | `backend/app/schemas/` & `backend/app/models/` | Data shapes, validation rules (Pydantic), ORM tables | None (pure definitions) | Business logic, network calls |

---

## 2. Backend Stack & Standards (Python / FastAPI)

- **Framework:** FastAPI (async-first, automatic OpenAPI docs at `/docs`)
- **Data Validation:** Pydantic v2
- **ORM / Database:** SQLAlchemy 2.0 (async or sync) or SQLModel with SQLite for zero-config hackathon speed
- **Configuration:** `pydantic-settings` reading from `.env`

### Backend Rules:
1. **Never write DB queries inside routers/endpoints.** Every DB query lives in `app/repositories/`.
2. **Never call LLMs or external services inside routers.** Every external integration lives in `app/services/`.
3. **Always use schemas for Request and Response:**
   - Input: `UserCreateRequest`
   - Output: `UserResponse`
4. **Environment Secrets:** Never commit `.env`. Always update `.env.example` when adding a new key.

---

## 3. Frontend Stack & Standards (React / TypeScript)

- **Build Tool:** Vite + React (TypeScript)
- **Styling:** Tailwind CSS + Shadcn UI / 21st.dev components
- **State & Data Fetching:** TanStack Query (React Query) or custom async hooks with Axios
- **Icons:** Lucide-React

### Frontend Directory Standard:
```
frontend/src/
├── api/             # Central Axios client and typed API endpoint calls
├── components/      # Reusable UI elements (Button, Modal, Input, Navbar)
├── features/        # Feature-driven modules (e.g., auth, dashboard, generator)
├── hooks/           # Custom reusable React hooks (e.g., useDebounce, useAuth)
├── services/        # Client-side data transforms & formatting
├── types/           # TypeScript interfaces matching backend Pydantic schemas
└── utils/           # Helper functions, constants, formatting
```

### Frontend Rules:
1. **Never use raw `fetch()` or `axios.get()` inside React UI components.** Use functions exported from `src/api/`.
2. **Every API response must have a TypeScript interface** in `src/types/`.
3. **Component file size limit:** Keep components under 150 lines. Split complex cards/sections into subcomponents.

---

## 4. Git & Team Collaboration Conventions

### Branching Strategy
- `main`: Protected production-ready branch (always working, ready to demo).
- `dev`: Integration branch for testing full frontend + backend.
- Feature branches:
  - `feat/backend-<feature-name>` (e.g. `feat/backend-gemini-pipeline`)
  - `feat/frontend-<feature-name>` (e.g. `feat/frontend-dashboard-ui`)
  - `fix/<bug-name>`

### Commit Message Standard:
- `feat: add resend email notification service`
- `fix: resolve CORS issue between vite and fastapi`
- `docs: update setup instructions in README`
- `refactor: extract db query to repository layer`

---

## 5. Hackathon Winning Checklist ("The Magic Moment")
- [ ] **Working Demo:** Backend `/docs` testable, Frontend fully connected with real data.
- [ ] **Architecture Blueprint:** Editable Excalidraw diagram ready for the pitch deck.
- [ ] **Physical Interaction:** Live action (e.g., email via Resend or SMS) during the presentation.
- [ ] **GitHub Polish:** Professional `README.md` with demo GIF, architecture diagram, feature matrix, and clean commit history.

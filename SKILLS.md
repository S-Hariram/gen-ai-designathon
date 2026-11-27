# Hackathon Engineering Master Codex (SKILLS.md)

This is the central master codex for the **Gen AI Designathon**. It integrates our 3 specialized engineering skills into a unified, high-velocity development standard designed to win hackathon judging.

---

## 🎯 The 3 Hackathon Winning Pillars

Judges score projects across 3 non-negotiable dimensions:
1. **A Flawless Working Demo:** Zero errors, sub-millisecond query responses, and interactive live UI.
2. **A 5-Star Presentation & Architecture:** Crystal-clear Excalidraw blueprints, clean code separation, and Devpost submission.
3. **The "Magic Moment":** A live physical interaction on stage (e.g., real-time email alert to judges via Resend).

---

## 📚 Master Skills Directory

All team members and AI assistants must follow these specialized skill modules:

| Skill Guide | Domain & Purpose | Key Highlights |
| :--- | :--- | :--- |
| [**backend_architecture_standards.md**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/backend_architecture_standards.md) | **Backend & API Standards** | &bull; Unified `ApiResponse[T]` envelope<br>&bull; Max 150 lines per file (anti-bloat)<br>&bull; Sub-15ms indexed DB queries<br>&bull; Strict layer boundaries (Router &rarr; Service &rarr; Repo) |
| [**hexaware_brand_theme.md**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/hexaware_brand_theme.md) | **Frontend UI & Design System** | &bull; Official Hexaware Blue (`#3C2CDA`) tokens<br>&bull; Clean typography (`Manrope` & `Heebo`)<br>&bull; Pure React (JavaScript / JSX - No TypeScript)<br>&bull; Crisp cards, inputs, and button components |
| [**github_devpost_submission.md**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/github_devpost_submission.md) | **GitHub & Devpost 5-Star Playbook** | &bull; 7-section winning README structure<br>&bull; Conventional commit logs for judges<br>&bull; Excalidraw architecture blueprints<br>&bull; Devpost submission rubric checklist |

---

## ⚡ The Token-Economy Rule (Critical for AI Speed & Cost)

To ensure the AI agent responds in seconds without burning context window limits:
1. **Never generate 1,000-line monolithic files.** Every file must remain **under 150 lines**.
2. **Split by Domain:** Separate routes, business logic, DB queries, and schemas into dedicated modules.
3. **Self-Documenting Code:** Write expressive function and variable names in standard `snake_case` (Python) and `camelCase` (JS) instead of paragraphs of redundant comments.

---

## 🏛️ End-to-End Architectural Flow

```
[ Frontend: React (JSX) + Tailwind + Hexaware Theme ]
                          │
                   REST JSON (Axios)
                          ▼
[ API Layer: FastAPI Routers ] (backend/app/api/v1/)
     - Parses request
     - Injects Service
     - Returns unified ApiResponse dictionary
                          │
[ Service Layer: Business & AI Logic ] (backend/app/services/)
     - Business logic & data transformations
     - Gemini LLM agent pipeline
     - Resend email trigger (Magic Moment)
                          │
[ Repository Layer: Sub-ms DB Queries ] (backend/app/repositories/)
     - Indexed CRUD operations (<15ms latency)
     - Zero business or HTTP logic
                          │
[ Storage Layer ] (backend/app/models/)
     - SQLite (zero-config local speed) / PostgreSQL
```

---

## 📋 Hackathon Execution Checklist

- [ ] **Data Model Indexed:** Ensure all filterable fields have `index=True` in models.
- [ ] **Unified Response:** Ensure all endpoints wrap data in `ApiResponse(success=True, data=...)`.
- [ ] **Hexaware Styling:** Use `hexaware.blue` (`#3C2CDA`), `Manrope` font, and 6px border radius.
- [ ] **Clean Commits:** Use `feat:`, `fix:`, `perf:`, and `docs:` prefixes.
- [ ] **Working Presentation Deck:** Excalidraw architecture diagram exported and ready.

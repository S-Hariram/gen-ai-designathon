# GitHub & Devpost 5-Star Hackathon Submission Skill

This skill defines the strategic blueprint for building, packaging, and submitting a hackathon project to GitHub and Devpost to score maximum points with judges.

---

## 1. The Hackathon Judge Psychology

When judges evaluate submissions during deliberation:
1. **They open your GitHub repository first:** A disorganized repo with an empty README or messy commits immediately lowers their score.
2. **They spend 60 seconds on your README:** If they can't understand what the project does, the architecture, and how to run it within 1 minute, they move on.
3. **They look for proof of engineering quality:** Clean commits, architecture diagrams, modular folders, and testable API docs (`/docs`).

---

## 2. The 5-Star README Blueprint

Every winning hackathon repo README must contain these 7 mandatory sections:

### Section 1: The Pitch Hero & Tagline
- Project Name + Badges (FastAPI, React, Tailwind, Gemini / LLM, License).
- A 1-sentence crystal clear hook explaining the problem and solution.
- Demo Link & Pitch Deck Link.

### Section 2: The "Magic Moment" Visual
- A high-res animated GIF or 3-panel screenshot carousel showing the app in action.
- Mention the physical interaction (e.g., *"Live email delivered to judges via Resend in under 2 seconds"*).

### Section 3: Architecture Blueprint (Excalidraw Diagram)
- Clean, hand-drawn-style Excalidraw or Mermaid diagram:
  ```
  User Request ──► React Frontend (Vite) ──► FastAPI Router
                         │                        │
                         ▼                        ▼
                 Axios API Client          Service Layer ──► LLM Orchestrator
                                                  │
                                                  ▼
                                            Repository ──► SQLite / PostgreSQL
  ```

### Section 4: Key Features Matrix
A crisp Markdown table comparing traditional approaches vs. your solution:

| Feature | Legacy Approach | Our Hackathon Solution |
| :--- | :--- | :--- |
| **Response Latency** | Slow multi-second polling | Sub-millisecond indexed queries (<15ms) |
| **API Uniformity** | Inconsistent JSON shapes | Unified `ApiResponse[T]` envelope |
| **Live Notifications**| Static UI alerts | Live real-time emails via Resend |

### Section 5: Tech Stack & Tools
- Frontend: React (JavaScript / JSX), Tailwind CSS, Lucide Icons, Vite
- Backend: FastAPI, Pydantic v2, SQLAlchemy, Uvicorn
- GenAI & Services: Gemini API, Resend MCP, Excalidraw MCP

### Section 6: 60-Second Quickstart
Exact copy-paste commands for:
```bash
# Terminal 1: Backend
cd backend && python -m venv .venv && .venv/bin/activate && pip install -r requirements.txt && uvicorn app.main:app --reload

# Terminal 2: Frontend
cd frontend && npm install && npm run dev
```

### Section 7: Team & Roles
Avatar, name, role (Frontend, Backend, AI/Data, Pitch Lead), and GitHub/LinkedIn handles.

---

## 3. GitHub MCP Server Automation Playbook

Leverage the `@modelcontextprotocol/server-github` MCP server for instant repo hygiene:

### 1. Generating Pull Requests & Issues:
Ask Antigravity:
> *"Use the github MCP tool to create a pull request with an executive summary of our backend layered architecture and list of all endpoints."*

### 2. Conventional Commit Standards:
Judges scan commit logs. Every commit must follow conventional commit formatting:
- `feat(api): add items endpoints with unified ApiResponse envelope`
- `feat(service): integrate Gemini LLM prompt pipeline`
- `perf(db): add indexes to items table for sub-15ms queries`
- `docs(readme): embed Excalidraw architecture diagram and feature table`
- `style(ui): apply Hexaware Blue design tokens and typography`

---

## 4. Devpost Submission Checklist

Before clicking **Submit** on Devpost:
- [ ] **Working Video Demo:** Under 3 minutes (1 min problem, 1.5 min live working demo, 30 sec architecture & impact).
- [ ] **Architecture Diagram:** Exported high-res PNG from Excalidraw.
- [ ] **Public GitHub Repo Link:** Repo set to **Public** with no private tokens in code.
- [ ] **Testable Live URL:** Frontend deployed on Vercel/Netlify or clear local setup instructions.
- [ ] **Inspiration & What It Does:** Clear story written in the Devpost text editor following the rubric.

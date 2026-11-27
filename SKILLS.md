# Hackathon Engineering Master Codex (SKILLS.md)

This is the central master codex for the **Gen AI Designathon**. All engineering skills, design guidelines, prompt engineering frameworks, and presentation strategies are organized modularly in the [**`skills/`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/) directory.

---

## 🎯 The 3 Hackathon Winning Pillars

Judges score projects across 3 non-negotiable dimensions:
1. **A Flawless Working Demo:** Zero errors, sub-millisecond query responses, and interactive live UI.
2. **A 5-Star Presentation & Architecture:** Crystal-clear Excalidraw blueprints, clean code separation, and Devpost submission.
3. **The "Magic Moment":** A live physical interaction on stage (e.g., real-time email alert to judges via Resend).

---

## 📚 Master Skills Directory (`skills/`)

Every team member and AI assistant must follow these specialized skill modules:

| Skill Guide | Domain & Focus | Key Highlights |
| :--- | :--- | :--- |
| [**`skills/advanced_prompt_engineering.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/advanced_prompt_engineering.md) | **Advanced Prompt Engineering** | &bull; ReAct (Reason+Act) tool loops<br>&bull; Chain-of-Thought & Step-Back abstraction<br>&bull; Few-Shot in-context exemplars<br>&bull; Self-Correction & automated reflection loops |
| [**`skills/rag_vector_search.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/rag_vector_search.md) | **Local RAG & Semantic Retrieval** | &bull; Sub-10ms in-memory cosine similarity<br>&bull; Zero external cloud DB dependency<br>&bull; Semantic Markdown header chunking<br>&bull; High-signal context injection |
| [**`skills/multi_agent_workflows.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/multi_agent_workflows.md) | **Multi-Agent Orchestration** | &bull; Planner &rarr; Worker &rarr; Critic tri-agent state machine<br>&bull; Real-time progress visualizer for React<br>&bull; Automated quality auditing before display |
| [**`skills/backend_architecture_standards.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/backend_architecture_standards.md) | **Backend & API Standards** | &bull; Unified `ApiResponse[T]` envelope<br>&bull; Dedicated `backend/tests/` test runner<br>&bull; Sub-15ms indexed DB queries<br>&bull; Strict 4-tier layer isolation |
| [**`skills/hexaware_brand_theme.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/hexaware_brand_theme.md) | **Frontend UI Design System** | &bull; Official Hexaware Blue (`#3C2CDA`) tokens<br>&bull; Pure React (JavaScript / JSX - No TypeScript)<br>&bull; Clean typography (`Manrope` + `Heebo`)<br>&bull; Pre-built buttons, inputs, and card specs |
| [**`skills/genai_llm_pipeline.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/genai_llm_pipeline.md) | **GenAI LLM Pipeline** | &bull; Deterministic structured JSON outputs<br>&bull; Real-time token streaming with SSE<br>&bull; Prompt template separation (`app/prompts/`)<br>&bull; Fail-safe mock fallbacks for live demos |
| [**`skills/live_pitch_magic_moment.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/live_pitch_magic_moment.md) | **Pitch Deck & Magic Moment** | &bull; Real-time judge email alerts via Resend<br>&bull; 3-minute stage pitch breakdown<br>&bull; Stage disaster contingency Plan B (Wi-Fi drop) |
| [**`skills/excalidraw_pitch_blueprints.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/excalidraw_pitch_blueprints.md) | **Excalidraw Architecture** | &bull; Instant editable system blueprints<br>&bull; Hexaware brand accent highlights<br>&bull; Slide-ready visual assets via Excalidraw MCP |
| [**`skills/enterprise_security_guardrails.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/enterprise_security_guardrails.md) | **Enterprise Security & Guardrails** | &bull; OWASP LLM prompt injection fencing<br>&bull; Automated PII masking before API calls<br>&bull; Zero secret leakage in API envelopes<br>&bull; XSS defense in streaming markdown |
| [**`skills/github_devpost_submission.md`**](file:///c:/Users/2000163737/Downloads/Gen%20AI%20Designathon/skills/github_devpost_submission.md) | **GitHub & Devpost Playbook** | &bull; 7-section winning README blueprint<br>&bull; Conventional commit logs for judges<br>&bull; Automated PRs via GitHub MCP server |

---

## ⚡ Balanced File Size & Token Economics

- **Balanced Sweet Spot:** Aim for **200 to 350 lines** per file. This provides complete, self-contained components without fragmented overhead.
- **Upper Limit:** Break files exceeding **400-500 lines** into sub-modules based on responsibility.
- **Single Responsibility (SRP):** Keep routers, business logic, DB queries, and schemas in separate, focused files.
- **Why it matters:** AI agents load only the specific file needed, drastically cutting token consumption and responding in seconds.

---

## 🏛️ End-to-End Architectural Flow

```
[ Frontend: React (JSX) + Tailwind + Hexaware Theme ]
                          │
                   REST JSON (Axios)
                          ▼
[ API Layer: FastAPI Routers ] (backend/app/api/v1/)
     - Parses request & validates DTO
     - Injects Service
     - Returns unified ApiResponse dictionary
                          │
[ Service Layer: Business & AI Logic ] (backend/app/services/)
     - Multi-Agent Orchestrator (Planner -> Worker -> Critic)
     - Advanced Prompts (ReAct / Few-Shot / CoT)
     - Fast Local RAG Search (<10ms)
     - Resend email trigger (The Magic Moment)
                          │
[ Repository Layer: Sub-ms DB Queries ] (backend/app/repositories/)
     - Indexed CRUD operations (<15ms latency)
     - Zero business or HTTP logic
                          │
[ Storage Layer ] (backend/app/models/)
     - SQLite (zero-config local speed) / PostgreSQL
```

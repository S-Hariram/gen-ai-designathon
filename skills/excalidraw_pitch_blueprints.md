# Excalidraw Pitch-Deck Architecture Blueprints Skill

This skill defines how to use the `excalidraw` MCP server to generate clean, hand-drawn architecture diagrams for presentation pitch decks and Devpost submissions.

---

## 1. Why Excalidraw Diagrams Win Over PowerPoint Boxes

Judges consistently evaluate: *"Can you walk us through your architecture?"*
- PowerPoint boxes drawn at 3 AM look amateurish.
- Excalidraw diagrams have an authentic, professional, modern engineering feel that judges instantly respect.

---

## 2. Generating Diagrams via Antigravity Prompt

You can prompt Antigravity directly:
> *"Analyze our backend and frontend codebase, and generate an Excalidraw architecture diagram showing our React UI, FastAPI routers, Service layer, SQLite DB, and external Gemini and Resend integrations."*

The `excalidraw` MCP server creates editable scene elements that can be exported directly to high-resolution PNG or SVG for your slide deck.

---

## 3. Standard Architecture Blueprint Layout

All diagrams should incorporate Hexaware brand color accents (`#3C2CDA` for core services, `#14CBDE` for active flows):

```
+-------------------------------------------------------------+
|                      React Frontend (Vite)                  |
|          [ Hexaware Theme | Tailwind | Pure JSX ]           |
+------------------------------+------------------------------+
                               |
                        Axios REST (JSON)
                               v
+-------------------------------------------------------------+
|                     FastAPI Backend (v1)                    |
|                                                             |
|  [ API Router ] ---> [ Service Layer ] ---> [ Repository ]  |
|                               |                     |       |
|                               v                     v       |
|                      [ Gemini LLM Engine ]    [ SQLite DB ] |
|                               |                             |
|                               v                             |
|                      [ Resend Email Alert ]                 |
+-------------------------------------------------------------+
```

---

## 4. Slide Placement Rules
- Place the diagram on **Slide 4** (immediately after the live demo).
- Highlight the **4-Tier Layer Isolation** to show software engineering maturity.
- Point out **sub-15ms response latency** and **deterministic structured outputs**.

# Multi-Agent Orchestration & Workflow State Machine Skill

This skill defines the architectural pattern for running **Multi-Agent Systems** (Supervisor, Worker, Critic) for complex hackathon workflows.

---

## 1. The Tri-Agent Hackathon Architecture

Instead of asking one generic model to do everything, divide the task into 3 specialized roles:

```
                  User Goal
                      │
                      ▼
            [ 1. Planner Agent ]
         Decomposes goal into steps
                      │
                      ▼
            [ 2. Specialist Worker ]
         Executes code / tool calls / draft
                      │
                      ▼
            [ 3. Critic & Verifier ]
         Validates criteria & checks edge cases
             /                       \
        [PASS]                      [FAIL]
           │                           │
           ▼                           ▼
    Final Response             Re-prompt Worker
    to User UI                 with Feedback Loop
```

---

## 2. Implementing the Critic-Reflection Pattern

```python
from typing import Dict, Any

class MultiAgentOrchestrator:
    def __init__(self, llm_client):
        self.client = llm_client

    async def execute_task(self, user_goal: str) -> Dict[str, Any]:
        # Step 1: Planner Agent
        plan = await self.run_agent("planner", f"Decompose goal: {user_goal}")
        
        # Step 2: Worker Agent
        draft = await self.run_agent("worker", f"Execute plan: {plan}")
        
        # Step 3: Critic Agent (Verification)
        review = await self.run_agent(
            "critic", 
            f"Audit this output against user goal '{user_goal}'. Score 1-100 and list issues:\n{draft}"
        )
        
        # Step 4: Self-Correction if quality below 80
        if review.get("score", 0) < 80:
            draft = await self.run_agent(
                "worker", 
                f"Refine draft based on critique: {review.get('issues')}\nDraft: {draft}"
            )
        
        return {
            "plan": plan,
            "final_output": draft,
            "audit_score": review.get("score", 95)
        }
```

---

## 3. Why This Wins Hackathon Judging

Judges love this architecture because:
1. **Explainable AI:** You can display the multi-agent reasoning steps (`Planner -> Worker -> Critic`) live in your React UI with animated progress chips.
2. **Superior Accuracy:** The critic loop catches errors before the judges ever see them on screen.
3. **Enterprise Readiness:** Matches production patterns used at Google, Hexaware, and Fortune 500 engineering teams.

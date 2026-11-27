# Advanced Prompt Engineering & Guardrails Skill

This skill defines industry-grade **Advanced Prompt Engineering Patterns** designed to produce deterministic, hallucination-free, and high-IQ reasoning outputs for hackathons.

---

## 1. Why Simple Prompts Lose Hackathons

Most hackathon participants write basic prompts like:
> *"You are an AI assistant. Analyze this data and give me suggestions."*

**Why this fails:**
- Models hallucinate facts and invent non-existent APIs.
- Output formatting varies on every request, crashing frontend parsers.
- Tone is verbose, generic, and unconvincing to executive judges.

---

## 2. The 5 Core Advanced Prompting Frameworks

### 1. ReAct (Reason + Act) Agentic Loop
Forces the model to reason through observations before executing external tools:
```
System: You have access to tools [fetch_db, send_email, calculate_roi].
For any complex request, structure your internal reasoning:
Thought: What information do I currently have, and what is missing?
Action: The exact tool call with arguments to retrieve missing data.
Observation: The output received from the tool.
... (repeat until conclusive)
Final Thought: Synthesize findings into the validated schema.
```

### 2. Chain-of-Thought (CoT) & Step-Back Abstraction
Forces the LLM to identify fundamental underlying principles first before solving the specific task:
```
System: Before providing your recommendation:
1. Step-Back Principle: State the core architectural principle that applies to this problem.
2. Intermediate Reasoning: Step-by-step breakdown of constraints (cost, latency, security).
3. Final Determination: Provide the verified conclusion.
```

### 3. Dynamic Metaprompting (Context-Aware Assembly)
Never pass a monolithic prompt string. Assemble prompt components dynamically in `app/services/`:
```
[ System Identity & Domain Persona ]
               +
[ Strict Operational Constraints & Negative Rules ]
               +
[ Few-Shot Exemplars (Exact Input-Output Pairs) ]
               +
[ Retrieved Ground-Truth Context (RAG) ]
               +
[ User Runtime Input ]
               +
[ Output Schema Enforcement (JSON Schema) ]
```

### 4. Few-Shot In-Context Exemplars (The Gold Standard)
Provide **2 to 3 pristine, realistic examples** of inputs and desired JSON outputs. This eliminates 95% of formatting errors and aligns the model's tone instantly.

### 5. Defensive Guardrails & Negative Constraints
Explicitly block failure modes judges test for:
```markdown
### NEGATIVE CONSTRAINTS (CRITICAL):
- DO NOT invent external library packages or non-existent URLs.
- DO NOT return commentary, markdown backticks, or intro text outside the JSON object.
- If data is insufficient, return {"status": "INSUFFICIENT_DATA", "missing_fields": [...]} rather than guessing.
```

---

## 3. Production Prompt Template Structure (`app/prompts/`)

Store every prompt in dedicated Python modules with parameterized templates:

```python
# app/prompts/analysis_prompt.py

ANALYSIS_SYSTEM_PROMPT = """
You are an Enterprise AI Solutions Architect specializing in cloud infrastructure.

## CORE PRINCIPLES:
1. Always prioritize sub-50ms latency and high availability.
2. Ground all recommendations strictly in the provided system metrics.
3. Be brutally concise. Use active verbs and bullet points.

## FEW-SHOT EXAMPLE:
Input Metrics: {"cpu_utilization": 94, "p99_latency_ms": 820, "db_connections": 195}
Output:
{
  "severity": "CRITICAL",
  "root_cause": "Connection pool exhaustion causing query queuing",
  "action_items": [
    "Increase PgBouncer pool ceiling from 200 to 400",
    "Enable read-replica routing for GET /api/v1/items"
  ],
  "estimated_recovery_time_min": 5
}

## OUTPUT FORMAT:
Output strictly valid JSON matching the schema. No markdown formatting.
"""

def build_analysis_prompt(metrics: dict, incident_history: list) -> str:
    return f"""
    Current Telemetry: {metrics}
    Recent Incidents: {incident_history}
    
    Evaluate the current state and provide your architectural determination.
    """
```

---

## 4. Self-Correction & Reflection Loop

When an output does not pass schema validation, implement an automated retry with the error feedback:

```python
async def query_with_self_correction(prompt: str, max_retries: int = 2):
    current_prompt = prompt
    for attempt in range(max_retries):
        raw_output = await call_llm(current_prompt)
        try:
            return AnalysisSchema.model_validate_json(raw_output)
        except ValidationError as err:
            # Re-prompt with specific parser error feedback
            current_prompt = f"""
            Your previous output failed validation:
            Error: {err.json()}
            Original output: {raw_output}
            
            Fix the validation error and return strictly valid JSON matching the schema.
            """
    raise HTTPException(status_code=500, detail="LLM failed self-correction")
```

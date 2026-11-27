# GenAI LLM Pipeline & Prompt Engineering Skill

This skill defines the development standards for building robust, deterministic, and low-latency GenAI features for hackathons.

---

## 1. Core Principles of Winning GenAI Demos

1. **Deterministic Structured Outputs (No Fragile Regex):**  
   Never let an LLM return freeform unstructured strings that break your React UI. Always enforce structured JSON schemas via Pydantic.
2. **Real-Time Streaming UI (The Typewriter Effect):**  
   Static 5-second loading spinners kill demo energy. Stream tokens directly to the frontend using Server-Sent Events (SSE) so judges see output immediately.
3. **Fail-Safe Fallbacks (Stage Defense):**  
   If venue Wi-Fi drops or an LLM API rate-limits during your presentation, the service must gracefully fall back to cached high-quality mock data without throwing a 500 error.

---

## 2. Structured Output Pattern (Pydantic Schema)

```python
from pydantic import BaseModel, Field
from typing import List

class ArchitectureAnalysis(BaseModel):
    summary: str = Field(description="2-sentence executive summary")
    strengths: List[str] = Field(description="List of top 3 architectural strengths")
    bottlenecks: List[str] = Field(description="Identified latency or scaling bottlenecks")
    score: int = Field(ge=1, le=100, description="Overall architecture grade from 1 to 100")
```

When invoking Gemini or OpenAI models, pass the Pydantic schema as `response_schema` or `response_format={"type": "json_object"}`.

---

## 3. Real-Time Streaming Architecture (FastAPI + React)

### Backend SSE Endpoint:
```python
import asyncio
from fastapi import APIRouter
from fastapi.responses import StreamingResponse

router = APIRouter()

async def generate_stream(prompt: str):
    # Simulated or live LLM token stream
    for chunk in live_llm_stream(prompt):
        yield f"data: {chunk}\n\n"
        await asyncio.sleep(0.02)
    yield "data: [DONE]\n\n"

@router.get("/stream")
def stream_ai_response(prompt: str):
    return StreamingResponse(
        generate_stream(prompt),
        media_type="text/event-stream"
    )
```

### Frontend EventSource Listener (Pure React JSX):
```javascript
const eventSource = new EventSource(`/api/v1/ai/stream?prompt=${encodeURIComponent(userPrompt)}`);

eventSource.onmessage = (event) => {
  if (event.data === '[DONE]') {
    eventSource.close();
    setStreaming(false);
  } else {
    setOutputText((prev) => prev + event.data);
  }
};

eventSource.onerror = () => {
  eventSource.close();
  setStreaming(false);
};
```

---

## 4. Prompt Engineering Architecture Standard

Store prompts in dedicated files (`app/prompts/`) rather than hardcoding long strings inside business services:

- **System Role:** Sets persona, boundaries, and domain rules.
- **Context Injection:** Injects user data or retrieved documents.
- **Few-Shot Examples:** Provides 1-2 exact input-output pairs.
- **Output Constraints:** Explicitly specifies schema requirements and prohibited keywords.

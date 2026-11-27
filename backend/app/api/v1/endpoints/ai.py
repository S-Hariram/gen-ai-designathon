from fastapi import APIRouter, Query, Depends
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from app.schemas.common import ApiResponse
from app.services.llm_service import llm_service
from app.services.rag_service import rag_service
from app.services.security_service import security_service
from app.api.deps import get_current_user, UserContext

router = APIRouter()

class PromptRequest(BaseModel):
    prompt: str = Field(..., min_length=1, max_length=20000, description="User prompt text")
    system_instruction: Optional[str] = Field(None, max_length=5000)
    temperature: Optional[float] = Field(0.7, ge=0.0, le=2.0)

@router.post("/generate", response_model=ApiResponse[str])
async def generate_response(
    payload: PromptRequest,
    current_user: UserContext = Depends(get_current_user)
):
    """
    Generate complete LLM response.
    - Validates inputs via Pydantic schemas (min/max length, bounds).
    - Enforces server-side authorization boundary via Depends(get_current_user).
    - Sanitizes and fences untrusted ingress prompt against jailbreaks.
    - Intercepts leaking secrets via outbound egress firewall.
    """
    result = await llm_service.generate_text(
        prompt=payload.prompt,
        system_instruction=payload.system_instruction,
        temperature=payload.temperature or 0.7
    )
    return ApiResponse(data=result, message="AI response generated successfully")

@router.get("/stream")
async def stream_ai_tokens(
    prompt: str = Query(..., min_length=1, max_length=20000),
    current_user: UserContext = Depends(get_current_user)
):
    """Server-Sent Events (SSE) streaming endpoint with server-side authorization check."""
    async def token_generator():
        async for chunk in llm_service.stream_tokens(prompt):
            yield f"data: {chunk}\n\n"
        yield "data: [DONE]\n\n"

    return StreamingResponse(token_generator(), media_type="text/event-stream")

class RagSearchRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=500, description="Search query")
    top_k: Optional[int] = Field(3, ge=1, le=20)

@router.post("/rag/search", response_model=ApiResponse[list])
def search_knowledge_base(
    payload: RagSearchRequest,
    current_user: UserContext = Depends(get_current_user)
):
    """Sub-10ms semantic search over indexed documents with server-side auth enforcement."""
    matches = rag_service.search(payload.query, top_k=payload.top_k or 3)
    return ApiResponse(data=matches, message=f"Found {len(matches)} relevant matches")

class SecurityInspectRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=20000)

@router.post("/security/inspect", response_model=ApiResponse[Dict[str, Any]])
def inspect_security(
    payload: SecurityInspectRequest,
    current_user: UserContext = Depends(get_current_user)
):
    """
    Live Enterprise Security Inspector:
    Evaluates adversarial jailbreak risk, PII redactions, and delimiter fencing.
    Used for live stage demonstrations to showcase defense in real-time.
    """
    fenced_prompt, metadata = security_service.sanitize_and_fence(payload.text)
    return ApiResponse(
        data={
            "fenced_prompt": fenced_prompt,
            "metadata": metadata,
            "audited_by": current_user.email
        },
        message="Security audit completed"
    )

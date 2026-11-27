from datetime import datetime
from typing import Generic, TypeVar, Optional, Any
from pydantic import BaseModel, Field

T = TypeVar("T")

class ResponseMeta(BaseModel):
    timestamp: str = Field(default_factory=lambda: datetime.utcnow().isoformat() + "Z")
    execution_ms: Optional[float] = None

class ErrorDetail(BaseModel):
    code: str
    message: str
    details: Optional[Any] = None

class ApiResponse(BaseModel, Generic[T]):
    """
    Unified API response envelope returned by every endpoint across the entire system.
    """
    success: bool = True
    data: Optional[T] = None
    message: Optional[str] = "Operation successful"
    error: Optional[ErrorDetail] = None
    meta: Optional[ResponseMeta] = Field(default_factory=ResponseMeta)

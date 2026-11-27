from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, ConfigDict

# Shared properties
class ItemBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255, description="Item title")
    description: Optional[str] = Field(None, description="Detailed item description")
    status: Optional[str] = Field("active", description="Item status (e.g., active, completed)")

# Properties to receive on creation
class ItemCreate(ItemBase):
    pass

# Properties to receive on update
class ItemUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    status: Optional[str] = None

# Properties to return to client (DTO)
class ItemResponse(ItemBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)

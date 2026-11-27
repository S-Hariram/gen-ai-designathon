from fastapi import APIRouter
from app.api.v1.endpoints import ai

api_router = APIRouter()
# Core universal AI engine endpoints (Generate, Stream, RAG Search)
api_router.include_router(ai.router, prefix="/ai", tags=["ai"])

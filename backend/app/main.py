import time
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import Base, engine
from app.core.exceptions import AppException, app_exception_handler
from app.core.logging_config import setup_logging, logger
from app.api.v1.router import api_router

# Initialize compact single-line logging
setup_logging()

# Create database tables automatically
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.PROJECT_NAME,
    openapi_url=f"{settings.API_V1_STR}/openapi.json",
    docs_url="/docs",
    redoc_url="/redoc",
)

# Register custom exception handler (converts all errors to unified ApiResponse)
app.add_exception_handler(AppException, app_exception_handler)

# Compact request logging middleware (single line per request)
@app.middleware("http")
async def add_process_time_and_log(request: Request, call_next):
    start_time = time.perf_counter()
    try:
        response = await call_next(request)
        ms = (time.perf_counter() - start_time) * 1000
        response.headers["X-Process-Time-Ms"] = f"{ms:.1f}"
        logger.info(f"{request.method} {request.url.path} -> {response.status_code} ({ms:.1f}ms)")
        return response
    except Exception as exc:
        ms = (time.perf_counter() - start_time) * 1000
        logger.debug(f"{request.method} {request.url.path} exception: {exc}")
        raise exc

# Set up CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API v1 router
app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/health", tags=["system"])
def health_check():
    """Health check endpoint for quick uptime and latency verification."""
    return {
        "status": "healthy",
        "service": settings.PROJECT_NAME,
        "api_version": settings.API_V1_STR
    }

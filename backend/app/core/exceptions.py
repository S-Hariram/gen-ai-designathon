from fastapi import Request, status
from fastapi.responses import JSONResponse
from app.schemas.common import ApiResponse, ErrorDetail

class AppException(Exception):
    """Base application exception for domain errors."""
    def __init__(self, code: str, message: str, status_code: int = status.HTTP_400_BAD_REQUEST, details: any = None):
        self.code = code
        self.message = message
        self.status_code = status_code
        self.details = details
        super().__init__(message)

class NotFoundException(AppException):
    def __init__(self, resource: str, identifier: any):
        super().__init__(
            code=f"{resource.upper()}_NOT_FOUND",
            message=f"{resource} with identifier '{identifier}' was not found.",
            status_code=status.HTTP_404_NOT_FOUND
        )

class ValidationException(AppException):
    def __init__(self, message: str, details: any = None):
        super().__init__(
            code="VALIDATION_ERROR",
            message=message,
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            details=details
        )

async def app_exception_handler(request: Request, exc: AppException):
    """Global exception handler converting any domain exception into the unified ApiResponse envelope."""
    payload = ApiResponse(
        success=False,
        data=None,
        message=exc.message,
        error=ErrorDetail(code=exc.code, message=exc.message, details=exc.details)
    )
    return JSONResponse(status_code=exc.status_code, content=payload.model_dump())

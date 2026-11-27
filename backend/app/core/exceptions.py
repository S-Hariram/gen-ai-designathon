try:
    from fastapi import Request, status
    from fastapi.responses import JSONResponse
    from app.schemas.common import ApiResponse, ErrorDetail
    HTTP_400 = status.HTTP_400_BAD_REQUEST
    HTTP_401 = status.HTTP_401_UNAUTHORIZED
    HTTP_403 = status.HTTP_403_FORBIDDEN
    HTTP_404 = status.HTTP_404_NOT_FOUND
    HTTP_422 = status.HTTP_422_UNPROCESSABLE_ENTITY
except ImportError:
    Request = None
    JSONResponse = None
    ApiResponse = None
    ErrorDetail = None
    HTTP_400 = 400
    HTTP_401 = 401
    HTTP_403 = 403
    HTTP_404 = 404
    HTTP_422 = 422

class AppException(Exception):
    """Base application exception for domain errors."""
    def __init__(self, code: str, message: str, status_code: int = HTTP_400, details: any = None):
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
            status_code=HTTP_404
        )

class ValidationException(AppException):
    def __init__(self, message: str, details: any = None):
        super().__init__(
            code="VALIDATION_ERROR",
            message=message,
            status_code=HTTP_422,
            details=details
        )

class UnauthorizedException(AppException):
    def __init__(self, message: str = "Authentication credentials were not provided or are invalid."):
        super().__init__(
            code="UNAUTHORIZED",
            message=message,
            status_code=HTTP_401
        )

class ForbiddenException(AppException):
    def __init__(self, message: str = "You do not have permission to access this resource."):
        super().__init__(
            code="FORBIDDEN",
            message=message,
            status_code=HTTP_403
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

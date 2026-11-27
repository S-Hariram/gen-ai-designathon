from typing import Generator, List, Optional
from fastapi import Header, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.auth import auth_service, UserContext

# Re-export get_db for easy router dependency injection
__all__ = ["get_db", "get_current_user", "require_role", "UserContext"]

def get_current_user(
    authorization: Optional[str] = Header(None),
    x_api_key: Optional[str] = Header(None)
) -> UserContext:
    """
    FastAPI boundary dependency enforcing server-side authentication.
    Extracts Bearer token or X-API-Key header and validates credentials.
    """
    token = authorization or x_api_key
    return auth_service.authenticate_token(token)

def require_role(allowed_roles: List[str]):
    """
    FastAPI dependency factory enforcing server-side Role-Based Access Control (RBAC).
    Guarantees authorization is strictly validated at the endpoint boundary,
    preventing unauthorized direct HTTP API requests regardless of UI state.
    """
    def role_checker(user: UserContext = Depends(get_current_user)) -> UserContext:
        auth_service.check_permissions(user, allowed_roles)
        return user
    return role_checker

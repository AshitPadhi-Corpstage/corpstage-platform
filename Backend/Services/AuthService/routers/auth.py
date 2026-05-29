from fastapi import APIRouter, Depends, HTTPException, status, Header
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Annotated

from schemas.auth import LoginRequest, TokenResponse, RefreshTokenResponse
from services.auth_service import AuthService
from repositories.user_repository import UserRepository
from models.database import db_manager
from middleware.tenant import get_current_tenant
from uuid import UUID

router = APIRouter()

# Dependency injector helper functions
async def get_user_repository(
    session: Annotated[AsyncSession, Depends(db_manager.get_session)]
) -> UserRepository:
    return UserRepository(session)

async def get_auth_service(
    user_repo: Annotated[UserRepository, Depends(get_user_repository)]
) -> AuthService:
    return AuthService(user_repo)


@router.post(
    "/login",
    response_model=TokenResponse,
    status_code=status.HTTP_200_OK,
    summary="User login",
    description="Authenticates a user scoped inside a designated corporate Tenant and issues access tokens"
)
async def login(
    login_data: LoginRequest,
    tenant_id: Annotated[UUID, Depends(get_current_tenant)],
    auth_service: Annotated[AuthService, Depends(get_auth_service)]
) -> TokenResponse:
    """
    User login handler. Leverages Dependency Injection for session, repo and services.
    Scaffolded and ready for custom SQL queries or SSO checks.
    """
    return await auth_service.authenticate_user(login_data, tenant_id)


@router.post(
    "/refresh",
    response_model=RefreshTokenResponse,
    status_code=status.HTTP_200_OK,
    summary="Refresh access token",
    description="Generates a new short-lived access token using verification of the persist-refresh token schema"
)
async def refresh_tokens(
    # Refresh token can be sent securely via authorization header or Cookie
    auth_service: Annotated[AuthService, Depends(get_auth_service)],
    authorization: Annotated[str | None, Header(description="Bearer <refresh_token>")] = None
) -> RefreshTokenResponse:
    """
    Regenerates access credentials from a cryptographically signed refresh token.
    """
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Header 'Authorization' must be populated with a Bearer token."
        )
    
    refresh_token = authorization.split(" ")[1]
    return await auth_service.refresh_session_token(refresh_token)

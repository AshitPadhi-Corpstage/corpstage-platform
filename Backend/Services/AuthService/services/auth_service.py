from datetime import datetime, timedelta, timezone
from typing import Any
from jose import jwt, JWTError
from fastapi import HTTPException, status
from passlib.context import CryptContext
from uuid import UUID

from schemas.auth import LoginRequest, TokenResponse, RefreshTokenResponse
from repositories.user_repository import UserRepository
from config import settings

# Configuration for secure password hashing and token encryption
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class AuthService:
    """
    Business service layer orchestrating user authentication, token generation, 
    and JWT verification. Completely decoupled from database dialects.
    """
    def __init__(self, user_repo: UserRepository) -> None:
        self.user_repo = user_repo

    def hash_password(self, password: str) -> str:
        return pwd_context.hash(password)

    def verify_password(self, plain_password: str, hashed_password: str) -> bool:
        return pwd_context.verify(plain_password, hashed_password)

    def create_access_token(self, subject: str, tenant_id: UUID, expires_delta: timedelta | None = None) -> str:
        """
        Creates a structurally valid access token cryptographically signed.
        """
        if expires_delta:
            expire = datetime.now(timezone.utc) + expires_delta
        else:
            expire = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expiry_minutes)
            
        payload = {
            "sub": subject,
            "tenant_id": str(tenant_id),
            "exp": expire,
            "type": "access"
        }
        # JWT_SECRET_KEY is obtained exclusively from environment variables via settings.jwt_secret_key
        return jwt.encode(payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm)

    def create_refresh_token(self, subject: str, tenant_id: UUID, expires_delta: timedelta | None = None) -> str:
        """
        Creates structural refresh tokens for session prolongation.
        """
        if expires_delta:
            expire = datetime.now(timezone.utc) + expires_delta
        else:
            expire = datetime.now(timezone.utc) + timedelta(days=settings.refresh_token_expiry_days)
            
        payload = {
            "sub": subject,
            "tenant_id": str(tenant_id),
            "exp": expire,
            "type": "refresh"
        }
        # JWT_SECRET_KEY is obtained exclusively from environment variables via settings.jwt_secret_key
        return jwt.encode(payload, settings.jwt_secret_key, algorithm=settings.jwt_algorithm)

    async def authenticate_user(self, login_data: LoginRequest, tenant_id: UUID) -> TokenResponse:
        """
        Stub to authenticate a user. No database operations are performed.
        """
        # We raise a 501 here because database operations should remain non-implemented scaffoldings.
        raise HTTPException(
            status_code=status.HTTP_501_NOT_IMPLEMENTED,
            detail="User authentication database queries are stubbed. Ready for enterprise logic."
        )

    async def refresh_session_token(self, refresh_token: str) -> RefreshTokenResponse:
        """
        Validates the refresh token and returns a new access token.
        """
        try:
            # Decode using JWT_SECRET_KEY from environment variables only
            payload = jwt.decode(refresh_token, settings.jwt_secret_key, algorithms=[settings.jwt_algorithm])
            if payload.get("type") != "refresh":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST, 
                    detail="Invalid token type provided."
                )
            
            subject = payload.get("sub")
            tenant_str = payload.get("tenant_id")
            if not subject or not tenant_str:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED, 
                    detail="Invalid token payload."
                )
            
            new_access_token = self.create_access_token(
                subject=subject,
                tenant_id=UUID(tenant_str),
                expires_delta=timedelta(minutes=settings.access_token_expiry_minutes)
            )
            return RefreshTokenResponse(
                access_token=new_access_token,
                token_type="bearer",
                expires_in=settings.access_token_expiry_minutes * 60
            )
            
        except JWTError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED, 
                detail="Credentials verification failed."
            )

from pydantic import BaseModel, EmailStr, Field

class LoginRequest(BaseModel):
    """
    Validation schema for Auth Sign In endpoint.
    Strict validation of email format and password structure.
    """
    email: EmailStr = Field(..., description="User's unique registered corporate email address")
    password: str = Field(..., min_length=8, description="User's secure account password")

    model_config = {
        "json_schema_extra": {
            "example": {
                "email": "user@corpstage.com",
                "password": "securePassWord123"
            }
        }
    }


class TokenResponse(BaseModel):
    """
    Standard response schema on successful authentication.
    """
    access_token: str = Field(..., description="Cryptographically signed JSON Web Token")
    token_type: str = Field("bearer", description="Token authentication scheme")
    expires_in: int = Field(3600, description="Remaining validity window in seconds")
    refresh_token: str = Field(..., description="Encrypted persistent token for access renewal")

    model_config = {
        "json_schema_extra": {
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_access",
                "token_type": "bearer",
                "expires_in": 3600,
                "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.dummy_refresh"
            }
        }
    }


class RefreshTokenResponse(BaseModel):
    """
    Token renewal response schema.
    """
    access_token: str = Field(..., description="New cryptographically signed JSON Web Token")
    token_type: str = Field("bearer", description="Token authentication scheme")
    expires_in: int = Field(3600, description="Validity window of the new token in seconds")

    model_config = {
        "json_schema_extra": {
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.new_dummy_access",
                "token_type": "bearer",
                "expires_in": 3600
            }
        }
    }

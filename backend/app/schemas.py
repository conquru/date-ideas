from datetime import datetime
from typing import Optional
from pydantic import BaseModel


class UserOut(BaseModel):
    id: int
    username: str
    avatar_url: Optional[str] = None

    class Config:
        from_attributes = True


class RegisterIn(BaseModel):
    username: str
    password: str


class LoginIn(BaseModel):
    username: str
    password: str


class TokenOut(BaseModel):
    token: str
    user: UserOut


class IdeaIn(BaseModel):
    title: str
    place: Optional[str] = None
    description: Optional[str] = None


class IdeaOut(BaseModel):
    id: int
    title: str
    place: Optional[str] = None
    description: Optional[str] = None
    created_at: datetime
    username: str
    avatar_url: Optional[str] = None

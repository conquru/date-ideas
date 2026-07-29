from datetime import datetime, timedelta
from collections import defaultdict
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db
from ..security import verify_password, create_token, get_current_user

router = APIRouter(prefix="/api/auth", tags=["auth"])

MAX_ATTEMPTS = 5
LOCKOUT_WINDOW = timedelta(minutes=15)
_failed_attempts = defaultdict(list)


def _check_rate_limit(key: str):
    now = datetime.utcnow()
    attempts = [t for t in _failed_attempts[key] if now - t < LOCKOUT_WINDOW]
    _failed_attempts[key] = attempts
    if len(attempts) >= MAX_ATTEMPTS:
        raise HTTPException(
            status_code=429, detail="Слишком много попыток входа, попробуйте позже"
        )


def _register_failure(key: str):
    _failed_attempts[key].append(datetime.utcnow())


@router.post("/login", response_model=schemas.TokenOut)
def login(data: schemas.LoginIn, request: Request, db: Session = Depends(get_db)):
    key = f"{request.client.host}:{data.username}"
    _check_rate_limit(key)

    user = db.query(models.User).filter(models.User.username == data.username).first()
    if not user or not verify_password(data.password, user.password_hash):
        _register_failure(key)
        raise HTTPException(status_code=401, detail="Неверный логин или пароль")

    return {"token": create_token(user.id), "user": user}


@router.get("/me", response_model=schemas.UserOut)
def me(user: models.User = Depends(get_current_user)):
    return user

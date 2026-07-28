import random
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db
from ..security import get_current_user

router = APIRouter(prefix="/api/ideas", tags=["ideas"])


def to_idea_out(idea: models.Idea) -> schemas.IdeaOut:
    return schemas.IdeaOut(
        id=idea.id,
        title=idea.title,
        place=idea.place,
        description=idea.description,
        created_at=idea.created_at,
        username=idea.user.username,
        avatar_url=idea.user.avatar_url,
    )


@router.get("", response_model=List[schemas.IdeaOut])
def list_ideas(
    db: Session = Depends(get_db), user: models.User = Depends(get_current_user)
):
    ideas = db.query(models.Idea).order_by(models.Idea.created_at.asc()).all()
    return [to_idea_out(i) for i in ideas]


@router.get("/random", response_model=schemas.IdeaOut)
def random_idea(
    db: Session = Depends(get_db), user: models.User = Depends(get_current_user)
):
    ideas = db.query(models.Idea).all()
    if not ideas:
        raise HTTPException(status_code=404, detail="Пока нет ни одной идеи")
    return to_idea_out(random.choice(ideas))


@router.get("/{idea_id}", response_model=schemas.IdeaOut)
def get_idea(
    idea_id: int,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    idea = db.query(models.Idea).filter(models.Idea.id == idea_id).first()
    if not idea:
        raise HTTPException(status_code=404, detail="Идея не найдена")
    return to_idea_out(idea)


@router.post("", response_model=schemas.IdeaOut, status_code=201)
def create_idea(
    data: schemas.IdeaIn,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    idea = models.Idea(
        user_id=user.id, title=data.title, place=data.place, description=data.description
    )
    db.add(idea)
    db.commit()
    db.refresh(idea)
    return to_idea_out(idea)


@router.put("/{idea_id}", response_model=schemas.IdeaOut)
def update_idea(
    idea_id: int,
    data: schemas.IdeaIn,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    idea = db.query(models.Idea).filter(models.Idea.id == idea_id).first()
    if not idea:
        raise HTTPException(status_code=404, detail="Идея не найдена")
    if idea.user_id != user.id:
        raise HTTPException(status_code=403, detail="Нет доступа")

    idea.title = data.title
    idea.place = data.place
    idea.description = data.description
    db.commit()
    db.refresh(idea)
    return to_idea_out(idea)


@router.delete("/{idea_id}", status_code=204)
def delete_idea(
    idea_id: int,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    idea = db.query(models.Idea).filter(models.Idea.id == idea_id).first()
    if not idea:
        raise HTTPException(status_code=404, detail="Идея не найдена")
    if idea.user_id != user.id:
        raise HTTPException(status_code=403, detail="Нет доступа")

    db.delete(idea)
    db.commit()

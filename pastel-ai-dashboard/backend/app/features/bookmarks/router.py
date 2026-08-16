from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models.user_activity import Bookmark
from app.models.article import Article
from app.models.user import User
from app.api.deps import get_current_user
from app.schemas.article import ArticleResponse

router = APIRouter(
    prefix="/api/bookmarks",
    tags=["Bookmarks"]
)


@router.post("/{article_id}", status_code=status.HTTP_201_CREATED)
def add_bookmark(
    article_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    article = db.query(Article).filter(Article.id == article_id).first()
    if not article:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Article not found"
        )

    existing = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id,
        Bookmark.article_id == article_id
    ).first()

    if existing:
        return {"message": "Article already bookmarked"}

    bookmark = Bookmark(user_id=current_user.id, article_id=article_id)
    db.add(bookmark)
    db.commit()
    return {"message": "Bookmarked successfully"}


@router.get("/", response_model=List[ArticleResponse])
def get_user_bookmarks(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bookmarks = db.query(Bookmark).filter(Bookmark.user_id == current_user.id).all()
    article_ids = [b.article_id for b in bookmarks]
    if not article_ids:
        return []
    return db.query(Article).filter(Article.id.in_(article_ids)).all()


@router.delete("/{article_id}")
def remove_bookmark(
    article_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    bookmark = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id,
        Bookmark.article_id == article_id
    ).first()

    if not bookmark:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bookmark not found"
        )

    db.delete(bookmark)
    db.commit()
    return {"message": "Bookmark removed"}

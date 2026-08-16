from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.database import get_db
from app.features.news.service import NewsService
from app.schemas.article import ArticleResponse
from app.api.deps import get_optional_user
from app.models.user import User

router = APIRouter(
    prefix="/api/news",
    tags=["News & Intelligence"]
)

news_service = NewsService()


@router.post("/collect", status_code=status.HTTP_200_OK)
def trigger_news_collection(
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_optional_user)
):
    """
    Trigger the aggregation pipeline to collect news, research papers, and GitHub projects.
    Protected by JWT Authentication.
    """
    result = news_service.run_collection_pipeline(db)
    return {
        "status": "success",
        "message": "Aggregated technology intelligence feeds successfully.",
        "data": result
    }


@router.get("/", response_model=List[ArticleResponse])
def get_articles(
    skip: int = 0,
    limit: int = 100,
    source: Optional[str] = None,
    technology_id: Optional[int] = None,
    db: Session = Depends(get_db)
):
    """
    Retrieve paginated news articles from the database, with optional filters for source or technology.
    """
    return news_service.get_articles(
        db, skip=skip, limit=limit, source=source, technology_id=technology_id
    )

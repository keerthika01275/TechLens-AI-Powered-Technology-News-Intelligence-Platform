from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.database import get_db
from app.models.research_paper import ResearchPaper
from app.schemas.research import ResearchPaperResponse

router = APIRouter(
    prefix="/api/research",
    tags=["Research Papers"]
)


@router.get("/", response_model=List[ResearchPaperResponse])
def get_research_papers(
    skip: int = 0,
    limit: int = 50,
    technology_id: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(ResearchPaper)
    if technology_id:
        query = query.filter(ResearchPaper.technology_id == technology_id)
    return query.order_by(ResearchPaper.id.desc()).offset(skip).limit(limit).all()

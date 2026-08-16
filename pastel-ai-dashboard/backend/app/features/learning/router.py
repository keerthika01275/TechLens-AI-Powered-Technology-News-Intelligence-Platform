from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.database import get_db
from app.features.learning.service import LearningService

router = APIRouter(
    prefix="/api/learning",
    tags=["Learning & Roadmaps"]
)

service = LearningService()


@router.get("/")
def get_learning_resources(
    technology_id: Optional[int] = Query(None),
    level: Optional[str] = Query(None),
    resource_type: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Get learning resources filtered by technology, difficulty level, or resource type.
    """
    resources = service.get_resources(db, technology_id=technology_id, level=level, resource_type=resource_type)
    return [
        {
            "id": r.id,
            "title": r.title,
            "type": r.type,
            "url": r.url,
            "level": r.level,
            "technology_id": r.technology_id,
            "technology_name": r.technology.name if r.technology else "General"
        }
        for r in resources
    ]

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.database import get_db
from app.models.github_project import GitHubProject
from app.schemas.github import GitHubProjectResponse

router = APIRouter(
    prefix="/api/projects",
    tags=["GitHub Projects"]
)


@router.get("/", response_model=List[GitHubProjectResponse])
def get_github_projects(
    skip: int = 0,
    limit: int = 50,
    technology_id: Optional[int] = Query(None),
    db: Session = Depends(get_db)
):
    query = db.query(GitHubProject)
    if technology_id:
        query = query.filter(GitHubProject.technology_id == technology_id)
    return query.order_by(GitHubProject.stars.desc()).offset(skip).limit(limit).all()

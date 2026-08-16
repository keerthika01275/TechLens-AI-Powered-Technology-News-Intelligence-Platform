from sqlalchemy.orm import Session
from typing import List, Optional
from app.features.base_repository import BaseRepository
from app.models.article import Article
from app.models.research_paper import ResearchPaper
from app.models.github_project import GitHubProject


class ArticleRepository(BaseRepository[Article]):
    def __init__(self):
        super().__init__(Article)

    def get_by_url(self, db: Session, url: str) -> Optional[Article]:
        return db.query(self.model).filter(self.model.url == url).first()

    def get_all_paginated(
        self,
        db: Session,
        skip: int = 0,
        limit: int = 100,
        source: Optional[str] = None,
        technology_id: Optional[int] = None
    ) -> List[Article]:
        query = db.query(self.model)
        
        if source:
            query = query.filter(self.model.source.ilike(f"%{source}%"))
            
        if technology_id:
            query = query.filter(self.model.technologies.any(id=technology_id))
            
        return query.order_by(self.model.published_at.desc()).offset(skip).limit(limit).all()


class ResearchPaperRepository(BaseRepository[ResearchPaper]):
    def __init__(self):
        super().__init__(ResearchPaper)

    def get_by_url(self, db: Session, url: str) -> Optional[ResearchPaper]:
        return db.query(self.model).filter(self.model.url == url).first()


class GitHubProjectRepository(BaseRepository[GitHubProject]):
    def __init__(self):
        super().__init__(GitHubProject)

    def get_by_url(self, db: Session, url: str) -> Optional[GitHubProject]:
        return db.query(self.model).filter(self.model.url == url).first()

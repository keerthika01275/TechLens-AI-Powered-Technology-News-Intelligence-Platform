from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.technology import Technology
from app.models.article import Article
from app.models.research_paper import ResearchPaper
from app.models.github_project import GitHubProject

router = APIRouter(
    prefix="/api/search",
    tags=["Search"]
)


@router.get("/")
def global_search(
    q: str = Query(..., min_length=1),
    db: Session = Depends(get_db)
):
    search_pattern = f"%{q}%"

    technologies = db.query(Technology).filter(
        (Technology.name.ilike(search_pattern)) | (Technology.description.ilike(search_pattern))
    ).limit(10).all()

    articles = db.query(Article).filter(
        (Article.title.ilike(search_pattern)) | (Article.description.ilike(search_pattern))
    ).limit(10).all()

    research_papers = db.query(ResearchPaper).filter(
        (ResearchPaper.title.ilike(search_pattern)) | (ResearchPaper.abstract.ilike(search_pattern))
    ).limit(10).all()

    github_projects = db.query(GitHubProject).filter(
        GitHubProject.name.ilike(search_pattern)
    ).limit(10).all()

    return {
        "technologies": [
            {"id": t.id, "name": t.name, "category": t.category, "description": t.description}
            for t in technologies
        ],
        "articles": [
            {"id": a.id, "title": a.title, "url": a.url, "source": a.source, "description": a.description}
            for a in articles
        ],
        "research_papers": [
            {"id": r.id, "title": r.title, "url": r.url, "authors": r.authors}
            for r in research_papers
        ],
        "github_projects": [
            {"id": g.id, "name": g.name, "url": g.url, "stars": g.stars}
            for g in github_projects
        ]
    }

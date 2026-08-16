from sqlalchemy.orm import Session
from typing import List, Dict, Any, Optional
from app.features.news.collector import NewsCollector
from app.features.news.repository import ArticleRepository, ResearchPaperRepository, GitHubProjectRepository
from app.models.technology import Technology
from app.models.article import Article
from app.models.research_paper import ResearchPaper
from app.models.github_project import GitHubProject
from app.api.websocket import broadcast_event_sync


class NewsService:
    """
    Coordinates raw aggregation pipelines, checks duplicates, auto-tags tech matches, and stores data.
    """
    def __init__(self):
        self.collector = NewsCollector()
        self.article_repo = ArticleRepository()
        self.paper_repo = ResearchPaperRepository()
        self.github_repo = GitHubProjectRepository()

    def get_articles(
        self,
        db: Session,
        skip: int = 0,
        limit: int = 100,
        source: Optional[str] = None,
        technology_id: Optional[int] = None
    ) -> List[Article]:
        return self.article_repo.get_all_paginated(
            db, skip=skip, limit=limit, source=source, technology_id=technology_id
        )

    def run_collection_pipeline(self, db: Session) -> Dict[str, int]:
        broadcast_event_sync("ingestion_started", {"message": "Starting real-time feed collection..."})
        
        # 1. Fetch all active technologies from DB
        technologies = db.query(Technology).all()
        tech_map = {tech.name.lower(): tech for tech in technologies}
        tech_names = [tech.name for tech in technologies]

        new_articles_count = 0
        new_papers_count = 0
        new_github_count = 0

        # --- A. Collect Hacker News ---
        print("Collecting Hacker News...")
        hn_items = self.collector.fetch_hacker_news(limit=15)
        for item in hn_items:
            # Check duplicate
            if self.article_repo.get_by_url(db, item["url"]):
                continue
            
            # Simple keyword tag matcher
            matched_techs = []
            title_lower = item["title"].lower()
            desc_lower = item["description"].lower()
            for name_lower, tech_obj in tech_map.items():
                if name_lower in title_lower or name_lower in desc_lower:
                    matched_techs.append(tech_obj)
                    
            new_article = Article(
                title=item["title"],
                description=item["description"],
                content=item["content"],
                url=item["url"],
                source=item["source"],
                author=item["author"],
                published_at=item["published_at"],
                technologies=matched_techs
            )
            self.article_repo.create(db, new_article)
            new_articles_count += 1

        # --- B. Collect Blog RSS Feeds ---
        feeds = {
            "Google Blog": "https://blog.google/rss/",
            "AWS Machine Learning Blog": "https://aws.amazon.com/blogs/machine-learning/feed/",
            "Cloudflare Blog": "https://blog.cloudflare.com/rss/",
            "Microsoft Research Blog": "https://www.microsoft.com/en-us/research/blog/feed/"
        }

        for source_name, url in feeds.items():
            print(f"Collecting RSS from {source_name}...")
            rss_items = self.collector.fetch_blog_rss(url, source_name)
            for item in rss_items:
                if self.article_repo.get_by_url(db, item["url"]):
                    continue
                
                matched_techs = []
                title_lower = item["title"].lower()
                desc_lower = (item["description"] or "").lower()
                content_lower = (item["content"] or "").lower()
                
                for name_lower, tech_obj in tech_map.items():
                    if (name_lower in title_lower or 
                        name_lower in desc_lower or 
                        name_lower in content_lower):
                        matched_techs.append(tech_obj)
                
                new_article = Article(
                    title=item["title"],
                    description=item["description"],
                    content=item["content"],
                    url=item["url"],
                    source=item["source"],
                    author=item["author"],
                    published_at=item["published_at"],
                    technologies=matched_techs
                )
                self.article_repo.create(db, new_article)
                new_articles_count += 1

        # --- C. Collect arXiv Research Papers ---
        print("Collecting arXiv Research Papers...")
        arxiv_items = self.collector.fetch_arxiv(tech_names, limit=10)
        for item in arxiv_items:
            if self.paper_repo.get_by_url(db, item["url"]):
                continue
            
            # Map to technology
            matched_tech_id = None
            title_lower = item["title"].lower()
            abstract_lower = item["abstract"].lower()
            
            for name_lower, tech_obj in tech_map.items():
                if name_lower in title_lower or name_lower in abstract_lower:
                    matched_tech_id = tech_obj.id
                    break
            
            if not matched_tech_id and technologies:
                # Default to first tech if no keywords matched (since technology_id is NOT nullable)
                matched_tech_id = technologies[0].id
            
            if matched_tech_id:
                new_paper = ResearchPaper(
                    title=item["title"],
                    authors=item["authors"],
                    abstract=item["abstract"],
                    url=item["url"],
                    published_date=item["published_date"],
                    technology_id=matched_tech_id
                )
                self.paper_repo.create(db, new_paper)
                new_papers_count += 1

        # --- D. Collect GitHub Repos ---
        print("Collecting GitHub Repos...")
        github_items = self.collector.fetch_github_trending(tech_names, limit=5)
        for item in github_items:
            if self.github_repo.get_by_url(db, item["url"]):
                continue
            
            matched_tech = tech_map.get(item["tech_name"].lower())
            if matched_tech:
                new_repo = GitHubProject(
                    name=item["name"],
                    url=item["url"],
                    stars=item["stars"],
                    language=item["language"],
                    technology_id=matched_tech.id
                )
                self.github_repo.create(db, new_repo)
                new_github_count += 1

        result_summary = {
            "new_articles": new_articles_count,
            "new_research_papers": new_papers_count,
            "new_github_projects": new_github_count
        }
        broadcast_event_sync("ingestion_completed", result_summary)
        return result_summary

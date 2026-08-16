from app.tasks.celery_app import celery_app
from app.db.database import SessionLocal
from app.features.news.service import NewsService
import logging

logger = logging.getLogger(__name__)


@celery_app.task(name="collect_news_task")
def collect_news_task():
    """
    Background job to run news collection pipeline across HackerNews, RSS, arXiv, and GitHub.
    """
    db = SessionLocal()
    try:
        service = NewsService()
        result = service.run_collection_pipeline(db)
        logger.info(f"Background news collection finished: {result}")
        return result
    except Exception as e:
        logger.error(f"Error in background news collection task: {e}")
        return {"error": str(e)}
    finally:
        db.close()

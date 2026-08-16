from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import Base, engine, SessionLocal
from app.db.seed import seed_technologies

from app.features.technologies.router import router as technology_router
from app.features.news.router import router as news_router
from app.features.research.router import router as research_router
from app.features.projects.router import router as projects_router
from app.features.bookmarks.router import router as bookmarks_router
from app.features.search.router import router as search_router
from app.api.ai import router as ai_router
from app.api.websocket import router as ws_router
from app.api import auth

from app.features.technologies.graph_router import router as graph_router
from app.features.learning.router import router as learning_router
from app.features.companies.router import router as companies_router

app = FastAPI(
    title="TechLens API",
    description="Personal Technology Intelligence Platform",
    version="1.0.0"
)

# Initialize database schema & default seed
Base.metadata.create_all(bind=engine)
try:
    with SessionLocal() as db:
        seed_technologies(db)
except Exception as e:
    print(f"Seed initialization note: {e}")

# Include feature routers
app.include_router(auth.router)
app.include_router(technology_router)
app.include_router(graph_router)
app.include_router(learning_router)
app.include_router(companies_router)
app.include_router(news_router)
app.include_router(research_router)
app.include_router(projects_router)
app.include_router(bookmarks_router)
app.include_router(search_router)
app.include_router(ai_router)
app.include_router(ws_router)

# CORS Middleware
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "message": "TechLens API running successfully",
        "version": "1.0.0"
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy"
    }
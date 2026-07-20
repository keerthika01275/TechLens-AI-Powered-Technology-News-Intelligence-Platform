from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import Base
from app.db.database import engine
from app.features.technologies.router import router as technology_router
from app.features.news.router import router as news_router
from app.models import User
from app.models import Technology
from app.api.ai import router as ai_router
from app.api import auth

app = FastAPI(
    title="TechLens API",
    description="Personal Technology Intelligence Platform",
    version="1.0.0"
)

Base.metadata.create_all(bind=engine)
app.include_router(technology_router)
app.include_router(news_router)
app.include_router(ai_router)
app.include_router(auth.router)

# CORS

origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root Route

@app.get("/")
async def root():
    return {
        "message": "TechLens API running successfully"
    }

# Health Check

@app.get("/health")
async def health():
    return {
        "status": "healthy"
    }
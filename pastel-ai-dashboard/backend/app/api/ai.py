from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

from app.ai.ollama_service import OllamaService

router = APIRouter(
    prefix="/api/ai",
    tags=["AI"],
)


class SummaryRequest(BaseModel):
    text: str


class InsightRequest(BaseModel):
    technology_name: str
    description: Optional[str] = ""


@router.post("/summarize")
def summarize(request: SummaryRequest):
    if not request.text:
        raise HTTPException(status_code=400, detail="Text field is required")
    summary = OllamaService.summarize(request.text)
    return {
        "summary": summary
    }


@router.post("/insights")
def insights(request: InsightRequest):
    if not request.technology_name:
        raise HTTPException(status_code=400, detail="technology_name is required")
    return OllamaService.generate_insights(request.technology_name, request.description or "")
from fastapi import APIRouter
from pydantic import BaseModel

from app.ai.ollama_service import OllamaService

router = APIRouter(
    prefix="/api/ai",
    tags=["AI"],
)


class SummaryRequest(BaseModel):
    text: str


@router.post("/summarize")
def summarize(request: SummaryRequest):
    summary = OllamaService.summarize(request.text)

    return {
        "summary": summary
    }
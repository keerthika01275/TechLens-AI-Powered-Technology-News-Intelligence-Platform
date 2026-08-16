from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional


class ResearchPaperResponse(BaseModel):
    id: int
    title: str
    authors: Optional[str] = None
    abstract: Optional[str] = None
    url: str
    published_date: Optional[datetime] = None
    technology_id: Optional[int] = None
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

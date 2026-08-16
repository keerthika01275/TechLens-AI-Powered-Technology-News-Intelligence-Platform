from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional


class GitHubProjectResponse(BaseModel):
    id: int
    name: str
    url: str
    stars: int
    language: Optional[str] = None
    technology_id: Optional[int] = None
    created_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

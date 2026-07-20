from pydantic import BaseModel
from datetime import datetime


class TechnologyBase(BaseModel):
    name: str
    category: str
    description: str | None = None
    trend_score: float = 0


class TechnologyCreate(TechnologyBase):
    pass


class TechnologyResponse(TechnologyBase):
    id: int
    created_at: datetime | None = None
    updated_at: datetime | None = None

    class Config:
        from_attributes = True
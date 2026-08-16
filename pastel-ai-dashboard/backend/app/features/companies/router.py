from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.db.database import get_db
from app.features.companies.service import CompanyService

router = APIRouter(
    prefix="/api/companies",
    tags=["Company Intelligence"]
)

service = CompanyService()


@router.get("/")
def get_companies(
    industry: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Get company profiles and enterprise adoption intelligence.
    """
    companies = service.get_companies(db, industry=industry)
    return [
        {
            "id": c.id,
            "name": c.name,
            "description": c.description,
            "website": c.website,
            "industry": c.industry,
            "created_at": c.created_at
        }
        for c in companies
    ]

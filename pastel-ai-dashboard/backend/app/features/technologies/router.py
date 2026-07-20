from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.features.technologies.service import TechnologyService
from app.schemas.technology import TechnologyResponse

router = APIRouter(
    prefix="/api/technologies",
    tags=["Technologies"]
)

technology_service = TechnologyService()


@router.get("/", response_model=list[TechnologyResponse])
def get_technologies(db: Session = Depends(get_db)):
    return technology_service.get_all_technologies(db)


@router.get("/{technology_id}", response_model=TechnologyResponse)
def get_technology(technology_id: int, db: Session = Depends(get_db)):
    tech = technology_service.get_technology(db, technology_id)
    if not tech:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Technology not found"
        )
    return tech

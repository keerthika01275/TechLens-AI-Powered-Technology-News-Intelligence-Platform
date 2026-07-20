from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.technology import Technology
from app.features.technologies.repository import TechnologyRepository


class TechnologyService:
    """
    Service layer handling business logic for Technology.
    """
    def __init__(self):
        self.repository = TechnologyRepository()

    def get_all_technologies(self, db: Session) -> List[Technology]:
        return self.repository.get_all(db)

    def get_technology(self, db: Session, technology_id: int) -> Optional[Technology]:
        return self.repository.get(db, technology_id)

from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.learning_resource import LearningResource


class LearningService:
    def get_resources(
        self,
        db: Session,
        technology_id: Optional[int] = None,
        level: Optional[str] = None,
        resource_type: Optional[str] = None
    ) -> List[LearningResource]:
        query = db.query(LearningResource)
        if technology_id:
            query = query.filter(LearningResource.technology_id == technology_id)
        if level:
            query = query.filter(LearningResource.level == level)
        if resource_type:
            query = query.filter(LearningResource.type == resource_type)
        return query.all()

    def create_resource(self, db: Session, resource_data: dict) -> LearningResource:
        resource = LearningResource(**resource_data)
        db.add(resource)
        db.commit()
        db.refresh(resource)
        return resource

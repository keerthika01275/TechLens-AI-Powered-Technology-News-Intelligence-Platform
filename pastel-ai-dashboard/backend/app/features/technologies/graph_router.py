from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.technology import Technology
from app.models.relationship import TechnologyRelationship

router = APIRouter(
    prefix="/api/technologies",
    tags=["Technology Graph"]
)


@router.get("/graph")
def get_technology_graph(db: Session = Depends(get_db)):
    """
    Get graph nodes (technologies) and directed edges (relationships) for Knowledge Graph visualizer.
    """
    technologies = db.query(Technology).all()
    relationships = db.query(TechnologyRelationship).all()

    nodes = [
        {
            "id": tech.id,
            "name": tech.name,
            "category": tech.category,
            "trend_score": tech.trend_score,
            "description": tech.description
        }
        for tech in technologies
    ]

    edges = [
        {
            "id": rel.id,
            "source": rel.source_technology_id,
            "target": rel.target_technology_id,
            "type": rel.relationship_type,
            "strength": rel.strength
        }
        for rel in relationships
    ]

    return {
        "nodes": nodes,
        "edges": edges
    }

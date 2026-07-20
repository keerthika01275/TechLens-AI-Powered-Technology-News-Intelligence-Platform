from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.database import Base


class TechnologyRelationship(Base):
    __tablename__ = "technology_relationships"

    id = Column(Integer, primary_key=True, index=True)
    source_technology_id = Column(
        Integer,
        ForeignKey("technologies.id", ondelete="CASCADE"),
        nullable=False
    )
    target_technology_id = Column(
        Integer,
        ForeignKey("technologies.id", ondelete="CASCADE"),
        nullable=False
    )
    relationship_type = Column(String(50), nullable=False)  # e.g., "built_on", "competitor_of", "related_to"
    strength = Column(Float, default=1.0, nullable=False)

    # Relationships to Technology
    source_technology = relationship(
        "Technology",
        foreign_keys=[source_technology_id],
        back_populates="relationships_out"
    )
    target_technology = relationship(
        "Technology",
        foreign_keys=[target_technology_id],
        back_populates="relationships_in"
    )

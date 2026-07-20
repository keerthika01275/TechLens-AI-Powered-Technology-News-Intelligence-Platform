from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.database import Base


class LearningResource(Base):
    __tablename__ = "learning_resources"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    type = Column(String(50), nullable=False)  # e.g., "Documentation", "Video", "Course", "Book", "Project"
    url = Column(String(512), nullable=False)
    level = Column(String(50), nullable=False)  # e.g., "Beginner", "Intermediate", "Advanced"
    technology_id = Column(
        Integer,
        ForeignKey("technologies.id", ondelete="CASCADE"),
        nullable=False
    )

    # Relationships
    technology = relationship("Technology", back_populates="learning_resources")

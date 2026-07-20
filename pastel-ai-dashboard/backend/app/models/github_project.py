from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.database import Base


class GitHubProject(Base):
    __tablename__ = "github_projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    url = Column(String(512), nullable=False, unique=True, index=True)
    stars = Column(Integer, default=0, nullable=False)
    language = Column(String(50), nullable=True)
    technology_id = Column(
        Integer,
        ForeignKey("technologies.id", ondelete="CASCADE"),
        nullable=False
    )

    # Relationships
    technology = relationship("Technology", back_populates="github_projects")

from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime

from app.db.database import Base
from app.models.article import article_technology


class Technology(Base):
    __tablename__ = "technologies"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String(255),
        unique=True,
        nullable=False
    )

    category = Column(
        String(255),
        nullable=False
    )

    description = Column(
        Text,
        nullable=True
    )

    trend_score = Column(
        Float,
        default=0
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )

    # Relationships
    articles = relationship(
        "Article",
        secondary=article_technology,
        back_populates="technologies"
    )
    research_papers = relationship(
        "ResearchPaper",
        back_populates="technology",
        cascade="all, delete-orphan"
    )
    github_projects = relationship(
        "GitHubProject",
        back_populates="technology",
        cascade="all, delete-orphan"
    )
    learning_resources = relationship(
        "LearningResource",
        back_populates="technology",
        cascade="all, delete-orphan"
    )
    relationships_out = relationship(
        "TechnologyRelationship",
        foreign_keys="[TechnologyRelationship.source_technology_id]",
        back_populates="source_technology",
        cascade="all, delete-orphan"
    )
    relationships_in = relationship(
        "TechnologyRelationship",
        foreign_keys="[TechnologyRelationship.target_technology_id]",
        back_populates="target_technology",
        cascade="all, delete-orphan"
    )
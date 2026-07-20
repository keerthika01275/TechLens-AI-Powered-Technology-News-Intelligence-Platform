from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.db.database import Base


class ResearchPaper(Base):
    __tablename__ = "research_papers"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    authors = Column(String(512), nullable=False)  # Comma-separated names
    abstract = Column(Text, nullable=True)
    url = Column(String(512), nullable=False)
    published_date = Column(DateTime(timezone=True), nullable=True)
    technology_id = Column(
        Integer,
        ForeignKey("technologies.id", ondelete="CASCADE"),
        nullable=False
    )

    # Relationships
    technology = relationship("Technology", back_populates="research_papers")

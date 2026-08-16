from sqlalchemy.orm import Session
from typing import List, Optional
from app.models.company import Company


class CompanyService:
    def get_companies(self, db: Session, industry: Optional[str] = None) -> List[Company]:
        query = db.query(Company)
        if industry:
            query = query.filter(Company.industry == industry)
        return query.all()

    def get_company(self, db: Session, company_id: int) -> Optional[Company]:
        return db.query(Company).filter(Company.id == company_id).first()

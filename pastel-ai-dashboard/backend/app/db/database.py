from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./techlens.db")

# Helper function to create engine with fallback if MySQL is unreachable
def init_engine(url: str):
    try:
        connect_args = {}
        if url.startswith("sqlite"):
            connect_args = {"check_same_thread": False}
        eng = create_engine(url, echo=False, connect_args=connect_args)
        # Test connection
        with eng.connect() as conn:
            pass
        return eng
    except Exception as e:
        print(f"Warning: Failed to connect to primary DATABASE_URL ({url}): {e}")
        fallback_url = "sqlite:///./techlens.db"
        print(f"Falling back to SQLite database at {fallback_url}")
        return create_engine(fallback_url, echo=False, connect_args={"check_same_thread": False})

engine = init_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
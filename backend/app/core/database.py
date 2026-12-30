from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from app.core.config import settings

def normalize_database_url(url: str) -> str:
    """Normalize Neon/Postgres `postgresql://` URLs to use the installed `psycopg2` driver."""
    if url.startswith("postgresql://"):
        return "postgresql+psycopg2://" + url.removeprefix("postgresql://")
    if url.startswith("postgres://"):
        return "postgresql+psycopg2://" + url.removeprefix("postgres://")
    return url


_db_url = normalize_database_url(settings.database_url)
_is_sqlite = _db_url.startswith("sqlite")
_connect_args = {"check_same_thread": False, "timeout": 30} if _is_sqlite else {}
_pool_kwargs = {} if _is_sqlite else {"pool_recycle": 300}
engine = create_engine(_db_url, connect_args=_connect_args, pool_pre_ping=True, **_pool_kwargs)
SessionLocal = sessionmaker(bind=engine, autoflush=False, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

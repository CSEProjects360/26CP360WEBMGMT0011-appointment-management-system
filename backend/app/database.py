import os
import time
from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

Base = declarative_base()


def database_url() -> str:
    db_type = os.getenv("DB_TYPE", "postgres")
    if db_type == "sqlite":
        sqlite_path = os.getenv("DB_SQLITE_PATH", "./data/appointment-management-system.sqlite")
        Path(sqlite_path).parent.mkdir(parents=True, exist_ok=True)
        return f"sqlite:///{sqlite_path}"

    host = os.getenv("DB_HOST", "localhost")
    port = os.getenv("DB_PORT", "3306" if db_type == "mysql" else "5432")
    user = os.getenv("DB_USER", "student_factory" if db_type == "mysql" else "postgres")
    password = os.getenv("DB_PASSWORD", "mysql" if db_type == "mysql" else "postgres")
    name = os.getenv("DB_NAME", "student_factory")

    if db_type == "mysql":
        return f"mysql+pymysql://{user}:{password}@{host}:{port}/{name}?charset=utf8mb4"
    return f"postgresql+psycopg2://{user}:{password}@{host}:{port}/{name}"


engine = create_engine(database_url(), pool_pre_ping=True, future=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False, future=True)


def init_db_with_retry() -> None:
    attempts = int(os.getenv("DB_CONNECT_ATTEMPTS", "30"))
    delay = float(os.getenv("DB_CONNECT_DELAY_MS", "2000")) / 1000
    last_error: Exception | None = None
    for attempt in range(1, attempts + 1):
        try:
            Base.metadata.create_all(bind=engine)
            return
        except Exception as exc:
            last_error = exc
            if attempt == attempts:
                break
            print(f"[database] connection attempt {attempt}/{attempts} failed: {exc}")
            time.sleep(delay)
    if last_error:
        raise last_error


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

import sys

from .database import SessionLocal, init_db_with_retry
from .seed import seed_database


def main() -> None:
    task = sys.argv[1] if len(sys.argv) > 1 else ""
    init_db_with_retry()
    if task == "migrate":
        print("[migrate] schema synchronized")
        return
    if task == "seed":
        db = SessionLocal()
        try:
            seed_database(db)
        finally:
            db.close()
        print("[seed] completed")
        return
    raise SystemExit("Usage: python -m app.tasks migrate|seed")


if __name__ == "__main__":
    main()

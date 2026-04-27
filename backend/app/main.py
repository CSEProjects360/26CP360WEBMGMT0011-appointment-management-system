import json

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import get_db, init_db_with_retry
from .models import AuditLog, Category, Department, RecordItem, Role, TransactionItem, User
from .schemas import LoginRequest, NamedPayload, RecordPayload, TransactionPayload
from .security import make_token, verify_password

app = FastAPI(
    title="Appointment Management System API",
    version="1.0.0",
    docs_url="/api/docs",
    openapi_url="/api/docs-json",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup() -> None:
    init_db_with_retry()


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "appointment-management-system-api"}


@app.post("/api/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email).first()
    if user is None or not verify_password(payload.password, user.passwordHash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return {"accessToken": make_token(user.email), "user": sanitize_user(user)}


@app.get("/api/categories")
def list_categories(page: int | None = None, limit: int = Query(10, ge=1, le=100), db: Session = Depends(get_db)):
    return list_or_paginate(db, Category, page, limit)


@app.post("/api/categories", status_code=201)
def create_category(payload: NamedPayload, db: Session = Depends(get_db)):
    item = Category(name=payload.name, description=payload.description)
    db.add(item)
    db.flush()
    write_audit(db, "create", "category", item.id, {"name": item.name})
    db.commit()
    db.refresh(item)
    return item


@app.get("/api/departments")
def list_departments(page: int | None = None, limit: int = Query(10, ge=1, le=100), db: Session = Depends(get_db)):
    return list_or_paginate(db, Department, page, limit)


@app.post("/api/departments", status_code=201)
def create_department(payload: NamedPayload, db: Session = Depends(get_db)):
    item = Department(name=payload.name, description=payload.description)
    db.add(item)
    db.flush()
    write_audit(db, "create", "department", item.id, {"name": item.name})
    db.commit()
    db.refresh(item)
    return item


@app.get("/api/records")
def list_records(page: int | None = None, limit: int = Query(10, ge=1, le=100), db: Session = Depends(get_db)):
    return list_or_paginate(db, RecordItem, page, limit)


@app.post("/api/records", status_code=201)
def create_record(payload: RecordPayload, db: Session = Depends(get_db)):
    item = RecordItem(**payload.model_dump())
    db.add(item)
    db.flush()
    write_audit(db, "create", "record", item.id, payload.model_dump())
    db.commit()
    db.refresh(item)
    return item


@app.get("/api/transactions")
def list_transactions(page: int | None = None, limit: int = Query(10, ge=1, le=100), db: Session = Depends(get_db)):
    return list_or_paginate(db, TransactionItem, page, limit)


@app.post("/api/transactions", status_code=201)
def create_transaction(payload: TransactionPayload, db: Session = Depends(get_db)):
    item = TransactionItem(**payload.model_dump())
    db.add(item)
    db.flush()
    write_audit(db, "create", "transaction", item.id, payload.model_dump())
    db.commit()
    db.refresh(item)
    return item


@app.get("/api/users")
def list_users(db: Session = Depends(get_db)):
    return [sanitize_user(user) for user in db.query(User).all()]


@app.get("/api/roles")
def list_roles(db: Session = Depends(get_db)):
    return db.query(Role).all()


@app.get("/api/reports/summary")
def summary(db: Session = Depends(get_db)):
    return {
        "records": db.query(RecordItem).count(),
        "categories": db.query(Category).count(),
        "departments": db.query(Department).count(),
        "transactions": db.query(TransactionItem).count(),
    }


@app.get("/api/audit-logs")
def list_audit_logs(page: int | None = None, limit: int = Query(10, ge=1, le=100), db: Session = Depends(get_db)):
    query = db.query(AuditLog).order_by(AuditLog.timestamp.desc())
    if page is None:
        return query.all()
    safe_page = max(page, 1)
    total = query.count()
    data = query.offset((safe_page - 1) * limit).limit(limit).all()
    return {"data": data, "meta": pagination_meta(safe_page, limit, total)}


def list_or_paginate(db: Session, model, page: int | None, limit: int):
    query = db.query(model)
    if page is None:
        return query.all()
    safe_page = max(page, 1)
    total = query.count()
    data = query.offset((safe_page - 1) * limit).limit(limit).all()
    return {"data": data, "meta": pagination_meta(safe_page, limit, total)}


def pagination_meta(page: int, limit: int, total: int):
    total_pages = max(1, (total + limit - 1) // limit)
    return {"page": page, "limit": limit, "total": total, "totalPages": total_pages}


def sanitize_user(user: User):
    return {"id": user.id, "email": user.email, "displayName": user.displayName, "roleId": user.roleId}


def write_audit(db: Session, action: str, entity: str, entity_id: str, payload: dict):
    db.add(AuditLog(
        actor="admin@example.com",
        action=action,
        entity=entity,
        entityId=entity_id,
        payload=json.dumps(payload),
    ))

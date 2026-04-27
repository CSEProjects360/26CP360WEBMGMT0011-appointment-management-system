import json
from pathlib import Path

from sqlalchemy.orm import Session

from .models import AuditLog, Category, Department, RecordItem, Role, TransactionItem, User
from .security import hash_password


def load_seed() -> dict:
    return json.loads(Path("config/seed.json").read_text(encoding="utf-8"))


def seed_database(db: Session) -> None:
    seed = load_seed()
    admin = seed.get("admin", {})

    role_name = admin.get("role", "admin")
    role = db.query(Role).filter(Role.name == role_name).first()
    if role is None:
        role = Role(name=role_name, description="Project administrator")
        db.add(role)
        db.flush()

    email = admin.get("email", "admin@example.com")
    user = db.query(User).filter(User.email == email).first()
    if user is None:
        db.add(User(
            email=email,
            displayName=admin.get("displayName", "System Admin"),
            passwordHash=hash_password(admin.get("password", "Admin@123")),
            roleId=role.id,
        ))

    for name in seed.get("categories", []):
        if db.query(Category).filter(Category.name == name).first() is None:
            db.add(Category(name=name, description=f"{name} category"))

    for name in seed.get("departments", []):
        if db.query(Department).filter(Department.name == name).first() is None:
            db.add(Department(name=name, description=f"{name} department"))

    db.flush()
    category = db.query(Category).first()
    department = db.query(Department).first()

    if db.query(RecordItem).count() == 0:
        for item in seed.get("records", []):
            db.add(RecordItem(
                title=item.get("title", "Seed Record"),
                description=item.get("description", ""),
                status=item.get("status", "active"),
                categoryId=category.id if category else None,
                departmentId=department.id if department else None,
            ))

    db.flush()
    record = db.query(RecordItem).first()
    if db.query(TransactionItem).count() == 0:
        for item in seed.get("transactions", []):
            db.add(TransactionItem(
                recordId=record.id if record else None,
                type=item.get("type", "credit"),
                amount=float(item.get("amount", 100)),
                note=item.get("note", "Seed transaction"),
            ))

    db.add(AuditLog(
        actor=email,
        action="seed",
        entity="project",
        entityId="appointment-management-system",
        payload='{"source":"fastapi-seed"}',
    ))
    db.commit()

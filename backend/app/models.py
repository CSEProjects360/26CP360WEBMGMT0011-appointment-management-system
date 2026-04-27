from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import Column, DateTime, Float, String, Text

from .database import Base


def new_id() -> str:
    return str(uuid4())


class Role(Base):
    __tablename__ = "roles"

    id = Column(String(36), primary_key=True, default=new_id)
    name = Column(String(255), unique=True, nullable=False)
    description = Column(Text, default="")


class User(Base):
    __tablename__ = "users"

    id = Column(String(36), primary_key=True, default=new_id)
    email = Column(String(255), unique=True, nullable=False)
    displayName = Column("display_name", String(255), nullable=False)
    passwordHash = Column("password_hash", String(255), nullable=False)
    roleId = Column("role_id", String(36), nullable=False)


class Category(Base):
    __tablename__ = "categories"

    id = Column(String(36), primary_key=True, default=new_id)
    name = Column(String(255), unique=True, nullable=False)
    description = Column(Text, default="")


class Department(Base):
    __tablename__ = "departments"

    id = Column(String(36), primary_key=True, default=new_id)
    name = Column(String(255), unique=True, nullable=False)
    description = Column(Text, default="")


class RecordItem(Base):
    __tablename__ = "records"

    id = Column(String(36), primary_key=True, default=new_id)
    title = Column(String(255), nullable=False)
    description = Column(Text, default="")
    categoryId = Column("category_id", String(36), nullable=True)
    departmentId = Column("department_id", String(36), nullable=True)
    status = Column(String(80), default="active")


class TransactionItem(Base):
    __tablename__ = "transactions"

    id = Column(String(36), primary_key=True, default=new_id)
    recordId = Column("record_id", String(36), nullable=True)
    type = Column(String(120), nullable=False)
    amount = Column(Float, default=0)
    note = Column(Text, default="")
    createdAt = Column("created_at", DateTime, default=lambda: datetime.now(timezone.utc))


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(String(36), primary_key=True, default=new_id)
    actor = Column(String(255), default="system")
    action = Column(String(120), nullable=False)
    entity = Column(String(120), nullable=False)
    entityId = Column("entity_id", String(255), nullable=True)
    payload = Column(Text, nullable=True)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))

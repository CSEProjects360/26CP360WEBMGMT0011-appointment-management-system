from pydantic import BaseModel


class LoginRequest(BaseModel):
    email: str
    password: str


class NamedPayload(BaseModel):
    name: str
    description: str = ""


class RecordPayload(BaseModel):
    title: str
    description: str = ""
    categoryId: str | None = None
    departmentId: str | None = None
    status: str = "active"


class TransactionPayload(BaseModel):
    recordId: str | None = None
    type: str
    amount: float = 0
    note: str = ""

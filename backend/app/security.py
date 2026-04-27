import base64
import hashlib
import hmac
import os


def hash_password(password: str) -> str:
    salt = os.getenv("PASSWORD_SALT", "appointment-management-system-salt")
    return hashlib.sha256(f"{salt}:{password}".encode("utf-8")).hexdigest()


def verify_password(password: str, password_hash: str) -> bool:
    return hmac.compare_digest(hash_password(password), password_hash)


def make_token(email: str) -> str:
    raw = f"{email}:appointment-management-system:{os.getenv('JWT_SECRET', 'change-me-in-production')}"
    return base64.urlsafe_b64encode(raw.encode("utf-8")).decode("utf-8")

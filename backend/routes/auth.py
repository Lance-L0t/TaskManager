from fastapi import APIRouter, Depends, HTTPException
from database.db import get_connection
from pydantic import BaseModel, Field
from security import verifyPassword, hashPassword


class User(BaseModel):
    full_name: str = Field(min_length=3)
    email: str
    password: str
    role: str


router = APIRouter(prefix="/auth")


@router.post("/register")
def register(user: User, db=Depends(get_connection)):

    password = hashPassword(user.password)

    with db.cursor() as cursor:
        cursor.execute(
            "INSERT INTO users(full_name, email, password, role) VALUES(%s, %s, %s, %s)", [
                user.full_name, user.email, password, user.role]
        )

    db.commit()


@router.post("/login")
def login(user: User, db=Depends(get_connection):

    with db.cursor() as cursor:
        cursor.execute("SELECT * FROM users WHERE email = %s", [user.email])

        if cursor.rowcount == 0:
            raise HTTPException(status_code=404, detail="User not found!")

"""
FastAPI Todo API
- SQLAlchemy + SQLite + Pydantic
- CRUD: GET/POST /todos, PUT/DELETE /todos/{id}
"""

import os
from datetime import datetime, timedelta
from typing import Optional

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import Boolean, Column, Integer, String, create_engine, inspect, text
from sqlalchemy.orm import Session, declarative_base, sessionmaker

load_dotenv(".env.local")

# ——— DB 설정 ———

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todos.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


class Todo(Base):
    __tablename__ = "todos"

    id = Column(Integer, primary_key=True, index=True)
    text = Column(String, nullable=False)
    completed = Column(Boolean, default=False)
    date = Column(String, nullable=False, index=True)


def add_days(date_str: str, days: int) -> str:
    d = datetime.strptime(date_str, "%Y-%m-%d").date()
    return (d + timedelta(days=days)).isoformat()


def today_str() -> str:
    return datetime.now().strftime("%Y-%m-%d")


def migrate_db():
    Base.metadata.create_all(bind=engine)
    insp = inspect(engine)
    if not insp.has_table("todos"):
        return
    cols = [c["name"] for c in insp.get_columns("todos")]
    if "date" not in cols:
        with engine.begin() as conn:
            conn.execute(text("ALTER TABLE todos ADD COLUMN date VARCHAR"))
            conn.execute(
                text("UPDATE todos SET date = date('now') WHERE date IS NULL OR date = ''")
            )


migrate_db()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ——— Pydantic 스키마 ———


class TodoCreate(BaseModel):
    text: str = Field(min_length=1)
    date: Optional[str] = None


class TodoUpdate(BaseModel):
    text: Optional[str] = Field(default=None, min_length=1)
    completed: Optional[bool] = None
    date: Optional[str] = None


class TodoResponse(BaseModel):
    id: int
    text: str
    completed: bool
    date: str

    model_config = {"from_attributes": True}


# ——— FastAPI 앱 ———

app = FastAPI(title="Todo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ——— CRUD ———


@app.get("/todos", response_model=list[TodoResponse])
def get_todos(
    filter: Optional[str] = None,
    search: Optional[str] = None,
    date: Optional[str] = None,
    week_start: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Todo)

    if date:
        query = query.filter(Todo.date == date)
    elif week_start:
        week_end = add_days(week_start, 6)
        query = query.filter(Todo.date >= week_start, Todo.date <= week_end)

    if filter == "active":
        query = query.filter(Todo.completed.is_(False))
    elif filter == "completed":
        query = query.filter(Todo.completed.is_(True))

    if search:
        query = query.filter(Todo.text.contains(search))

    return query.order_by(Todo.id.desc()).all()


@app.post("/todos", response_model=TodoResponse, status_code=201)
def create_todo(todo: TodoCreate, db: Session = Depends(get_db)):
    text = todo.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="할 일을 입력해 주세요.")

    todo_date = (todo.date or today_str()).strip()
    db_todo = Todo(text=text, completed=False, date=todo_date)
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo


@app.get("/todos/{todo_id}", response_model=TodoResponse)
def get_todo(todo_id: int, db: Session = Depends(get_db)):
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    return todo


@app.put("/todos/{todo_id}", response_model=TodoResponse)
def update_todo(todo_id: int, todo_update: TodoUpdate, db: Session = Depends(get_db)):
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    if todo_update.text is not None:
        text = todo_update.text.strip()
        if not text:
            raise HTTPException(status_code=400, detail="내용을 입력해 주세요.")
        todo.text = text

    if todo_update.completed is not None:
        todo.completed = todo_update.completed

    if todo_update.date is not None:
        todo.date = todo_update.date.strip()

    db.commit()
    db.refresh(todo)
    return todo


@app.delete("/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: int, db: Session = Depends(get_db)):
    todo = db.query(Todo).filter(Todo.id == todo_id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")

    db.delete(todo)
    db.commit()

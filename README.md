# 📝 과제 3. Next.js + FastAPI Todo 앱

Next.js App Router와 FastAPI로 만든 Todo 앱입니다.

---

## 📁 프로젝트 구조

```
todo-nextjs/
├── frontend/     # Next.js 15+, TypeScript, Tailwind v4
└── backend/      # FastAPI, SQLAlchemy, SQLite, Pydantic
```

---

## 🚀 실행 방법

### 1. 백엔드 (터미널 1)

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

→ http://localhost:8000/docs

### 2. 프론트엔드 (터미널 2)

```bash
cd frontend
npm install
npm run dev
```

→ http://localhost:3000

### 3. 환경변수

`frontend/.env.local`

```
BACKEND_URL=http://localhost:8000
```

`backend/.env.local`

```
DATABASE_URL=sqlite:///./todos.db
```

---

## ✅ 구현 기능

### 기본 미션
- frontend / backend 구조 분리
- FastAPI Todo CRUD (`GET/POST/PUT/DELETE /todos`)
- Next.js Todo 목록 / 생성 / 수정 페이지
- `loading.tsx`, `error.tsx`
- `route.ts` + `actions.ts`로 FastAPI 연동
- `.env.local` 환경변수 설정

### 도전 미션
- URL 파라미터 필터 (`?filter=all|active|completed`)
- 서버 기반 검색 (`?search=`)
- 필터 + 검색 동시 적용
- Todo 추가·수정 후 필터/검색 URL 유지

---

## 🛠️ 활용 스택

| Frontend | Backend |
|----------|---------|
| Next.js 15+ | FastAPI |
| React 18+ | Uvicorn |
| TypeScript 5 | SQLAlchemy |
| Tailwind CSS v4 | SQLite |
| | Pydantic v2 |

---

## 📌 참고사항

- Todo 데이터는 SQLite(`backend/todos.db`)에 저장됩니다
- 새로고침 후에도 서버 DB에서 데이터가 유지됩니다
- 필터·검색 상태는 URL 파라미터로 관리됩니다

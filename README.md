# HabitFlow - Backend (Node + Express + PostgreSQL)

1) Clone
2) Crie um banco Postgres e atualize DATABASE_URL no .env
3) Rode migrations:
   psql <connection_string> -f migrations/001_create_tables.sql
   (ou use pgAdmin / outro cliente)

4) Instale dependências:
   npm install

5) Crie .env baseado no .env.example

6) Rodar em dev:
   npm run dev

API base: http://localhost:4000/api

Endpoints principais:
- POST /api/auth/register { name, email, password }
- POST /api/auth/login { email, password }
- GET /api/auth/me (Bearer token)

- Habits (auth required)
  POST /api/habits
  GET /api/habits
  GET /api/habits/:id
  PUT /api/habits/:id
  DELETE /api/habits/:id

  POST /api/habits/:id/track { date: "YYYY-MM-DD", completed: true }
  GET /api/habits/:id/track/:date

- Dashboard (auth required)
  GET /api/dashboard/overview
  GET /api/dashboard/streaks/:habitId

# MathLens Architecture

Overview:
- Frontend: React + TypeScript (Vite)
- Backend: Node.js + Express + TypeScript
- DB: PostgreSQL via Prisma ORM
- Docker Compose for local dev (db + backend + frontend)

High-level components:
- Auth (email/password + JWT)
- Personalization engine (template replacer)
- Admin UI for adding templates
- Progress tracking & adaptive difficulty

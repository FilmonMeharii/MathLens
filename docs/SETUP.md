# Setup Guide

## With Docker (recommended)

1. Copy `.env.example` to `.env` and verify values.
2. Run `docker-compose up --build`.
3. Backend will be on http://localhost:4000, frontend on http://localhost:3000.

## Local dev (without Docker)

Backend:
- cd backend
- npm install
- copy ../.env.example to .env and edit
- npx prisma generate
- npx prisma migrate dev --name init
- npm run dev

Frontend:
- cd frontend
- npm install
- npm run dev

## Notes
- Run `npm run prisma:seed` in the backend to insert demo data after migrations.

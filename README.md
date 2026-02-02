# MathLens
Your interests, your math.

## Getting started 🚀

Options:

- Docker (recommended):

  1. Copy `.env.example` to `.env` and update values.
  2. Run `docker-compose up --build` to start Postgres, backend, and frontend.

- Local (no Docker):

  Backend:
  - cd backend
  - npm install
  - set DATABASE_URL in .env
  - npx prisma generate
  - npx prisma migrate dev --name init
  - npm run dev

  Frontend:
  - cd frontend
  - npm install
  - npm run dev

See `docs/SETUP.md` for more details.

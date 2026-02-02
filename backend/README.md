# Backend

Run locally:

- copy `.env.example` to `.env`
- npm install
- npx prisma generate
- npx prisma migrate dev --name init
- npm run prisma:seed
- npm run dev

Important endpoints:
- POST /auth/signup {email,password}
- POST /auth/login {email,password}
- GET /practice/next?userId=1
- POST /practice/attempt {userId,problemId,correct}
- GET /admin/problems
- POST /admin/problems {grade,skillCategory,curriculumTag,templateText,difficulty}

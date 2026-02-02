FROM node:18-bullseye-slim
WORKDIR /app

# Install dependencies during build
COPY package.json package-lock.json* ./
RUN npm install --no-audit --no-fund --no-progress

COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 4000
CMD ["npm","start"]

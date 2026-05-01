FROM node:18-alpine AS builder

ARG PUBLIC_URL

WORKDIR /app

COPY package*.json ./
COPY frontend/package*.json ./frontend/
RUN npm install && cd frontend && npm install

COPY . .
COPY .env .env

RUN VITE_API_URL="${PUBLIC_URL:-$(grep PUBLIC_URL .env | cut -d= -f2-)}" npm run build:all

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/openapi.yaml ./

EXPOSE 3001
CMD ["npm", "run", "start"]
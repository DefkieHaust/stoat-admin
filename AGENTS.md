# AGENTS.md - Stoat Admin

## Project Type
Express/TypeScript REST API + React Admin frontend (Vite + MUI). Single server serves both API and frontend.

## Commands

### Backend (root)
- `npm run dev` - Run with ts-node (auto-creates admin user on first run)
- `npm run build` - Compile TypeScript
- `npm run build:frontend` - Build frontend only (outputs to `dist/frontend`)
- `npm run build:all` - Build frontend + backend
- `npm run start` - Run compiled JS (serves both API and frontend)

### Frontend (./frontend)
- `cd frontend && npm run dev` - Dev server (port 3000, proxies /api to backend)
- `cd frontend && npm run build` - Production build

## Required Setup
1. Copy `.env.example` to `.env`
2. Set `MONGODB_URI` (must contain 3 dbs: `revolt`, `revolt_hr`, `revolt_admin`)
3. Set `JWT_SECRET` and other secrets in `.env`
4. `npm install` (root and frontend)

## Running
- Dev: `npm run dev` (backend at http://localhost:3001, frontend at http://localhost:3000)
- Production: `npm run build:all && npm run start` (single server at http://localhost:3001)
- API Docs: `/api-docs` (Swagger UI)
- Health: `/health`

## Docker
```bash
# Copy template and fill in secrets (must set PUBLIC_URL in .env)
cp .env.example .env

# Build & run
docker compose up --build -d
```

**Local build:**
```bash
# PUBLIC_URL must be set in .env or passed via environment
PUBLIC_URL=http://localhost:3001 npm run build:all
```

## Backend Architecture
- **Entry**: `src/index.ts` - Express, serves frontend from `./dist/frontend`, SPA catch-all
- **Routes**: `src/routes/` - auth, users, servers, strikes, reports, cases, hr, search, changelog
- **Middleware**: `src/middleware/` - JWT auth, RBAC
- **Models**: `src/models/` - MongoDB schemas for revolt, admin, hr databases
- **Database**: 3 databases in single MongoDB instance (`revolt`, `revolt_hr`, `revolt_admin`)
- **Admin login**: `admin@stoat.admin` (password printed on first run)

## Frontend Architecture
- **Entry**: `frontend/src/App.tsx` - React Admin with custom layout/menu
- **Data Provider**: `frontend/src/dataProvider.tsx` - uses absolute API URL from `VITE_API_URL`
- **Auth**: `frontend/src/authProvider.tsx` - JWT token storage in localStorage
- **Resources**: `frontend/src/resources/` - users, servers, strikes, reports, cases, hr, changelog

## Key Conventions

### Backend
- Use `useDb(name)` from config to switch databases
- API uses JWT Bearer token auth
- RBAC middleware protects routes based on role permissions

### Frontend
- **Client-side filtering**: The backend doesn't support query param filtering for most resources. The dataProvider fetches all records (limit 100) and filters in-memory for: users, servers, strikes, cases, reports
- **ID normalization**: Backend returns `_id`, dataProvider transforms to `id` for React Admin compatibility
- **Nested fields**: Some resources (reports) use nested content objects accessed via dot notation (e.g., `content.type`, `content.id`)

## API Spec
OpenAPI spec in `openapi.yaml` - used by Swagger at `/api-docs`
# AGENTS.md - Stoat Admin API

## Project Type
Express/TypeScript REST API + React Admin frontend.

## Backend Commands (root)
- `npm run dev` - Run with ts-node (auto-creates admin user on first run)
- `npm run build` - Compile TypeScript
- `npm run start` - Run compiled JS from `dist/index.js`

## Frontend Commands (./frontend)
- `cd frontend && npm run dev` - Start dev server (port 3000)
- `cd frontend && npm run build` - Production build

## Required Setup
1. Copy `.env.example` to `.env`
2. Set `MONGODB_URI` (must contain 3 dbs: `revolt`, `revolt_hr`, `revolt_admin`)
3. Set `JWT_SECRET` for production
4. Optional: Configure SMTP for email notifications

## Running
- Backend: `http://localhost:3001` (default)
- Frontend: `http://localhost:3000` (proxies /api to backend)
- API Docs: `/api-docs` (Swagger UI)
- Health check: `/health`

## Architecture
- **Backend Entry**: `src/index.ts` - initializes Express, connects DBs, auto-creates admin user
- **Frontend Entry**: `frontend/src/App.tsx` - React Admin app
- **Backend Routes**: `src/routes/` - auth, users, servers, strikes, reports, cases, hr, search, changelog
- **Middleware**: `src/middleware/` - JWT auth (`auth.ts`), RBAC (`rbac.ts`)
- **Models**: `src/models/` - schemas for revolt, admin, hr databases
- **Config**: `src/config/database.ts` - manages 3 MongoDB connections

## Database
Single MongoDB instance with 3 databases:
- `revolt` - main application data
- `revolt_hr` - HR/personnel data
- `revolt_admin` - admin panel data

## Key Conventions
- Use `useDb(name)` from config to switch databases
- Admin credentials auto-generated on first start (printed to console, email: `admin@stoat.admin`)
- API uses JWT Bearer token auth
- RBAC middleware protects routes based on role permissions

## API Spec
OpenAPI spec in `openapi.yaml` - used by Swagger at `/api-docs`
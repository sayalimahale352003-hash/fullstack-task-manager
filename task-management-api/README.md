# Task Management REST API

Node.js + Express + PostgreSQL + JWT backend used by the React frontend.

## Setup
1. Install Node.js 18+ and PostgreSQL.
2. Create a PostgreSQL database.
3. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and a strong `JWT_SECRET`.
4. Run `npm install`.
5. Run `npm run dev`.

The API runs on `http://localhost:5000` by default.

## Routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tasks` (Bearer token required)
- `POST /api/tasks` (Bearer token required)
- `GET /api/tasks/:id` (Bearer token required)
- `PUT /api/tasks/:id` (Bearer token required)
- `DELETE /api/tasks/:id` (Bearer token required)

The frontend should use `VITE_API_URL=http://localhost:5000`.

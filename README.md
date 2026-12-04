# WA-4 Full-Stack Task Management App

This corrected project includes:
- `task-management-api/` — Node.js, Express, PostgreSQL and JWT backend
- `task-management-react/` — React, Vite and React Router frontend

## Start the backend
1. Open a terminal in `task-management-api`.
2. Copy `.env.example` to `.env` and configure your PostgreSQL `DATABASE_URL` and `JWT_SECRET`.
3. Run `npm install`.
4. Run `npm run dev`.

## Start the frontend
1. Open a second terminal in `task-management-react`.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite (usually `http://localhost:5173`).

The frontend API setting is the backend root URL (`http://localhost:5000`), not a URL ending in `/api`.

## Security note
Local `.env` files, dependency folders (`node_modules`) and Git internals are intentionally not included. Create your own `.env` from each `.env.example`. Never upload database passwords or JWT secrets to GitHub.

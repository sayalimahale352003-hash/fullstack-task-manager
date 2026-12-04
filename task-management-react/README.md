# WA-4 Task Management React Frontend

React + Vite + React Router frontend for the Task Management REST API.

## Requirements
- Node.js 18 or newer
- npm
- The backend API running locally or deployed

## Run locally (Windows PowerShell)
1. Open a terminal in this folder:
   `task-management-react`
2. Install packages:
   `npm install`
3. Create your environment file:
   `Copy-Item .env.example .env`
4. Start the frontend:
   `npm run dev`
5. Open the Vite URL, normally `http://localhost:5173`.

## API URL
The frontend expects the backend root URL, without `/api` at the end.

Local:
`VITE_API_URL=http://localhost:5000`

Deployed:
`VITE_API_URL=https://your-backend.onrender.com`

After editing `.env`, stop and restart the Vite development server.

## Pages and features
- Register and login
- JWT token saved in localStorage
- Protected task routes
- Task list, detail, create, edit and delete
- Loading and error messages
- Client-side form validation
- Responsive layout

## Production build
`npm run build`

The output is generated in `dist/`.

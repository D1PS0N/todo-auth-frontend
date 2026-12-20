# Taskboard: React frontend (JWT auth)

React + Vite client for the full-stack To-Do app. It talks to the Express/MongoDB backend in `/backend`.

## Run

```bash
npm install
cp .env.example .env     # set VITE_API_URL if the backend is not on port 3000
npm run dev
```

## Features
- Login and signup against `/api/auth/login` and `/api/auth/register`
- JWT kept in memory and sent as `Authorization: Bearer <token>` on every request
- Protected `/dashboard` route that redirects to `/login` when signed out
- Task CRUD (title, description, due date, `isCompleted`) with loading skeletons and error banners
- Tasks are removed from the UI only after the server confirms deletion

## Expected API
| Method | Route | Purpose |
|---|---|---|
| POST | /api/auth/register | Create user |
| POST | /api/auth/login | Returns `{ token }` |
| GET | /api/tasks | List the user's tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

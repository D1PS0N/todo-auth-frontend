# Taskboard: React Frontend (JWT Auth)

React + Vite client for a full-stack To-Do app with JWT authentication. It talks to an Express and MongoDB backend that lives in a separate repository.

- **Backend repository:** https://github.com/D1PS0N/todo-auth-backend
- **Frontend repository:** https://github.com/D1PS0N/todo-auth-frontend

## Tech Stack

- React with Vite
- React Router (protected routes)
- Axios-style API layer with a Bearer token header
- Context API for authentication state

## Prerequisites

- Node.js 18 or newer
- The backend running first (see the backend repository's README)

## Setup and Run

1. Clone the repository and open the folder:
   ```
   git clone https://github.com/D1PS0N/todo-auth-frontend.git
   cd todo-auth-frontend
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create your environment file from the template:
   ```
   cp .env.example .env
   ```
   On Windows PowerShell, use `copy .env.example .env`.
4. Set the backend address in `.env` if it is not on port 3000:
   ```
   VITE_API_URL=http://localhost:3000
   ```
5. Start the backend first, then run the frontend:
   ```
   npm run dev
   ```
6. Open http://localhost:5173 in

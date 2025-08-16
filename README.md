# Todo App (React + Express)

This is a simple end-to-end Todo application:
- Frontend: React + Vite
- Backend: Express (in-memory store)

## How to run locally

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend uses Vite—open the dev URL (usually http://localhost:5173) and it will talk to the backend at http://localhost:4000

## Notes
- The backend uses an in-memory array for simplicity. Replace with a DB (SQLite, MongoDB, Postgres) for persistence.
- You can change the backend URL by editing `frontend/.env` or by setting `VITE_API_BASE`.

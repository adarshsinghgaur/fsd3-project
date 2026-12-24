# Student Management System

React, Express, and MongoDB student CRUD application.

## Run locally

1. Create a MongoDB Atlas cluster and database user. Add your current IP in
   Atlas **Network Access**.
2. Set `MONGO_URI` in `backend/.env` using `backend/.env.example` as a template.
   Keep the real URI private and do not commit `.env`.
3. In one terminal:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

4. In another terminal:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

Open the frontend URL printed by Vite. The API listens on port 5000 by default.
The backend only starts listening after it connects to MongoDB.

## API

| Method | Endpoint | Operation |
| --- | --- | --- |
| POST | `/api/students` | Create a student |
| GET | `/api/students` | List students |
| GET | `/api/students/:id` | Get one student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Student fields are `name`, `email`, `rollNumber`, and `branch` (`CSE` by default).

## Render deployment

- **Backend Web Service:** root directory `backend`, build command `npm install`,
  start command `npm start`; configure `MONGO_URI` and `NODE_ENV=production`.
- **Frontend Static Site:** root directory `frontend`, build command
  `npm install && npm run build`, publish directory `dist`; set
  `VITE_API_BASE_URL` to `https://<your-backend-host>/api`.
- Add a frontend rewrite from `/*` to `/index.html` so client-side routes work.

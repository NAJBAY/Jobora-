# Jobora

```
placement-hub/
├── client/   React + Vite  → http://localhost:5174
├── server/   Spring Boot   → http://localhost:8080/api
└── docker-compose.yml      MySQL with schema + sample data
```

## Run it
1. **Database** – `docker compose up -d` (or run `schema.sql` then `sample-data.sql` in MySQL yourself).
2. **Server** – `cd server && mvn spring-boot:run` (set the `DB_PASSWORD` environment variable first).
3. **Client** – `cd client && npm install && npm run dev`, then open http://localhost:5174

Demo login: `anushka@example.com` / `anushka123`.
If the server is off, the client shows sample jobs only; login needs the server.

**Recruiter account:** register normally, then run
`UPDATE students SET role='RECRUITER' WHERE email='you@example.com';` and log in again.

**Existing database:** if `students.role` or `jobs.recruiter_id` are missing, add them with `ALTER TABLE`. Running `schema.sql` again deletes all data.

## API
| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/login, /api/auth/register | auth |
| GET/PUT | /api/students/{id} | profile |
| GET/POST/DELETE | /api/jobs, /api/jobs/{id} | jobs |
| GET/POST/DELETE | /api/applications | applications (`?studentId=`) |
| PATCH | /api/applications/{id}/status | recruiter updates status |

## Adding a page
Create `client/src/pages/X.jsx`, add a `<Route>` in `App.jsx`, and a link in `components/Layout.jsx`.

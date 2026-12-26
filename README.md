# PlacementHub

```
placement-hub/
├── client/   React + Vite  → http://localhost:5173
├── server/   Spring Boot   → http://localhost:8080/api
└── docker-compose.yml      MySQL with schema + sample data
```

## Run it
1. **Database** – `docker compose up -d` (or run `schema.sql` then `sample-data.sql` in MySQL yourself).
2. **Server** – `cd server && mvn spring-boot:run` (edit DB password in `src/main/resources/application.properties`).
3. **Client** – `cd client && npm install && npm run dev`, then open http://localhost:5173

Demo login: `anushka@example.com` / `anushka123`.
If the server is off, the client shows sample jobs, but login needs the server.
Demo recruiter: `recruiter@example.com` / `recruiter123`.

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

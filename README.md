# To-Do React with Backend

A full-stack todo application with a React client, an Express REST API, and PostgreSQL persistence.

## Features

- Create, read, update, complete, and delete todos.
- Loading, empty, validation, and error states in the client.
- Consistent API errors with machine-readable codes.
- PostgreSQL-backed persistence.
- Reproducible local database through Docker Compose.
- API and React component tests in CI.

## Architecture

```mermaid
flowchart LR
  Browser[React client] -->|Axios| API[Express REST API]
  API -->|parameterized SQL| DB[(PostgreSQL)]
  API --> Errors[Consistent JSON errors]
```

## Project structure

- `client/` — Create React App frontend and component tests.
- `server/index.js` — Express app and CRUD/completion routes.
- `server/db.js` — environment-based PostgreSQL client.
- `server/init.sql` — database schema used by Docker Compose.
- `docker-compose.yml` — reproducible local PostgreSQL service.
- `.env.example` — safe connection placeholders.

## Setup

### Option A: Docker PostgreSQL

Prerequisites: Node.js 20+, npm, and Docker.

```bash
cp .env.example .env
docker compose up -d postgres
npm install
node server/index.js
```

In a second terminal:

```bash
npm install --prefix client
npm start --prefix client
```

Open http://localhost:3000. The API listens on http://localhost:5000.

### Option B: Existing PostgreSQL

Create a database, copy `.env.example` to `.env`, fill in the `PG*` variables, then apply the schema:

```bash
psql "$PGDATABASE" -f server/init.sql
```

The server reads `DATABASE_URL` when supplied; otherwise it uses the individual `PG*` variables. Never commit `.env` or passwords.

## API

- `GET /todos` — list todos.
- `GET /todos/:id` — fetch one todo.
- `POST /todos` — create with JSON `{ "item": "..." }`.
- `PUT /todos/:id` — edit with JSON `{ "item": "..." }`.
- `PATCH /todos/:id` — complete/uncomplete with JSON `{ "completed": true }`.
- `DELETE /todos/:id` — delete a todo.

Errors use this shape:

```json
{ "error": { "code": "VALIDATION_ERROR", "message": "item is required" } }
```

## Tests and builds

```bash
npm test
npm test --prefix client -- --watchAll=false
npm run build --prefix client
```

CI runs API tests, client tests, the client production build, and server syntax checks.

## Limitations and roadmap

The API has no authentication, pagination, or production rate limiting. The next steps are a hosted database, authenticated accounts, API contract generation, and browser-level end-to-end tests.

# To-Do React with Backend

A full-stack todo application with a React client, an Express REST API, and PostgreSQL persistence. The project demonstrates the complete path from a browser interaction to a database-backed CRUD operation.

## Features

- Create, read, update, and delete todos
- React client with a focused task workflow
- Express API under `/todos`
- PostgreSQL persistence
- CORS-enabled client/server development setup
- Separate client and server code

## Tech stack

- React
- Create React App
- Express
- PostgreSQL
- node-postgres
- Axios

## Project structure

- `client/` — React frontend
- `server/index.js` — Express API and route handlers
- `server/db.js` — PostgreSQL client configuration
- `package.json` — server dependencies
- `client/package.json` — frontend dependencies

## Database setup

Create a PostgreSQL database and a todo table before starting the API.

```sql
CREATE TABLE todo (
  todo_id SERIAL PRIMARY KEY,
  item TEXT NOT NULL
);
```

The current server configuration is intended for local development. Update the PostgreSQL connection values in `server/db.js` for your environment and move them to environment variables before deploying.

## Run locally

Start the API from the repository root:

```bash
npm install
node server/index.js
```

The API listens on http://localhost:5000.

In a second terminal, start the React client:

```bash
cd client
npm install
npm start
```

The client runs on http://localhost:3000.

## API routes

- `GET /todos` — list all todos
- `GET /todos/:id` — fetch one todo
- `POST /todos` — create a todo with an `item` field
- `PUT /todos/:id` — update a todo with an `item` field
- `DELETE /todos/:id` — delete a todo

## Verification

- Create a todo from the React client.
- Refresh and confirm the todo is loaded from PostgreSQL.
- Edit and delete a todo.
- Call `GET /todos` directly and inspect the JSON response.
- Run `npm run build` from `client/` before deployment.

## Current scope

This project is a local-development full-stack prototype. It still needs environment-based database configuration, API validation, consistent error responses, automated client and API tests, and deployment configuration before production use.

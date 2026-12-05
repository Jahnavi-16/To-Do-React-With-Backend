# React Todo Client

The frontend for the full-stack todo application. It provides a focused React interface for creating, listing, editing, and deleting todos through the companion Express API.

## Features

- Create a todo from the input form.
- Load todos from the REST API.
- Edit an existing todo inline.
- Delete a todo and update the list immediately.
- Bootstrap-based responsive layout.
- Axios client for API requests.

## Local development

From the repository root, start the API first:

```bash
npm install
node server/index.js
```

Then start the React client in a second terminal:

```bash
cd client
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). The client expects the API at `http://localhost:5000`.

## Available commands

```bash
npm start
npm test -- --watchAll=false --passWithNoTests
npm run build
```

The CI workflow runs the non-watch test command and a production build so checks finish reliably in automation.

## Project structure

- `src/App.js` — application shell
- `src/components/inputToDO.js` — create form
- `src/components/ListTodo.js` — list, edit, and delete interactions
- `src/components/EditTodo.js` — edit form
- `src/App.css` — client styles

## Scope and limitations

This client is designed for local development with the Express/PostgreSQL API in the parent repository. The API URL is currently hard-coded, and automated UI tests are still a follow-up item. Configure an environment-based API URL before deploying to separate environments.

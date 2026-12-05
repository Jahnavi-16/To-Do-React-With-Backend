import assert from "node:assert/strict";
import test from "node:test";

process.env.NODE_ENV = "test";
const { createApp } = await import("./index.js");

function createMockDatabase() {
  const rows = [{ todo_id: 1, item: "Write tests" }];
  const calls = [];

  return {
    calls,
    async query(text, params = []) {
      calls.push({ text, params });

      if (text.startsWith("select * from todo where")) {
        return { rows: rows.filter((todo) => String(todo.todo_id) === String(params[0])) };
      }
      if (text.startsWith("select * from todo")) {
        return { rows };
      }
      if (text.startsWith("INSERT")) {
        return { rows: [{ todo_id: 2, item: params[0] }] };
      }
      return { rows: [] };
    },
  };
}

async function withServer(callback) {
  const database = createMockDatabase();
  const server = createApp(database).listen(0);
  const { port } = server.address();

  try {
    await callback(`http://127.0.0.1:${port}`, database);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test("todo API supports list, create, update, and delete", async () => {
  await withServer(async (baseUrl, database) => {
    const list = await fetch(`${baseUrl}/todos`);
    assert.equal(list.status, 200);
    assert.deepEqual(await list.json(), [{ todo_id: 1, item: "Write tests" }]);

    const create = await fetch(`${baseUrl}/todos`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ item: "Ship CI" }),
    });
    assert.equal(create.status, 201);
    assert.deepEqual(await create.json(), { todo_id: 2, item: "Ship CI" });

    const update = await fetch(`${baseUrl}/todos/1`, {
      method: "PUT",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ item: "Ship tests" }),
    });
    assert.equal(update.status, 200);
    assert.equal(await update.json(), "Todo Updated");

    const remove = await fetch(`${baseUrl}/todos/1`, { method: "DELETE" });
    assert.equal(remove.status, 200);
    assert.equal(await remove.json(), "Todo was deleted successfully!");

    assert.equal(database.calls.length, 4);
  });
});

test("todo API rejects empty items", async () => {
  await withServer(async (baseUrl, database) => {
    const response = await fetch(`${baseUrl}/todos`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ item: " " }),
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: { code: "VALIDATION_ERROR", message: "item is required" } });
    assert.equal(database.calls.length, 0);
  });
});


test("todo API returns a consistent not-found error", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/todos/999`);
    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: { code: "NOT_FOUND", message: "Todo not found" } });
  });
});

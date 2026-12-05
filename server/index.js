import express from "express";
import cors from "cors";
import db from "./db.js";
import bodyParser from "body-parser";

const sendError = (res, status, code, message) => res.status(status).json({ error: { code, message } });

export function createApp(database = db) {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  app.post("/todos", async (req, res) => {
    try {
      const item = req.body.item;
      if (!item || !item.trim()) {
        return sendError(res, 400, "VALIDATION_ERROR", "item is required");
      }

      const newTodo = await database.query(
        "INSERT INTO todo(item) values ($1) returning *",
        [item],
      );
      return res.status(201).json(newTodo.rows[0]);
    } catch (error) {
      console.error("Create todo failed:", error.message);
      return sendError(res, 500, "CREATE_FAILED", "Failed to create todo");
    }
  });

  app.get("/todos", async (_req, res) => {
    try {
      const allTodo = await database.query("select * from todo");
      return res.json(allTodo.rows);
    } catch (error) {
      console.error("List todos failed:", error.message);
      return sendError(res, 500, "LIST_FAILED", "Failed to fetch todos");
    }
  });

  app.get("/todos/:id", async (req, res) => {
    try {
      const getTodo = await database.query(
        "select * from todo where todo_id=$1",
        [req.params.id],
      );
      if (getTodo.rows.length === 0) return sendError(res, 404, "NOT_FOUND", "Todo not found");
      return res.json(getTodo.rows[0]);
    } catch (error) {
      console.error("Get todo failed:", error.message);
      return sendError(res, 500, "GET_FAILED", "Failed to fetch todo");
    }
  });

  app.patch("/todos/:id", async (req, res) => {
    if (typeof req.body.completed !== "boolean") {
      return sendError(res, 400, "VALIDATION_ERROR", "completed must be a boolean");
    }
    try {
      const updated = await database.query(
        "UPDATE todo SET completed = $1 WHERE todo_id = $2 RETURNING *",
        [req.body.completed, req.params.id],
      );
      if (updated.rows.length === 0) return sendError(res, 404, "NOT_FOUND", "Todo not found");
      return res.json(updated.rows[0]);
    } catch (error) {
      console.error("Complete todo failed:", error.message);
      return sendError(res, 500, "COMPLETE_FAILED", "Failed to update todo completion");
    }
  });

  app.put("/todos/:id", async (req, res) => {
    try {
      const item = req.body.item;
      if (!item || !item.trim()) {
        return res.status(400).json({ error: "item is required" });
      }

      await database.query(
        "update todo set item = $1 where todo_id = $2",
        [item, req.params.id],
      );
      return res.json("Todo Updated");
    } catch (error) {
      console.error("Update todo failed:", error.message);
      return sendError(res, 500, "UPDATE_FAILED", "Failed to update todo");
    }
  });

  app.delete("/todos/:id", async (req, res) => {
    try {
      await database.query("delete from todo where todo_id =$1", [
        req.params.id,
      ]);
      return res.json("Todo was deleted successfully!");
    } catch (error) {
      console.error("Delete todo failed:", error.message);
      return sendError(res, 500, "DELETE_FAILED", "Failed to delete todo");
    }
  });

  return app;
}

export const app = createApp();

if (process.env.NODE_ENV !== "test") {
  app.listen(5000, () => {
    console.log("Server has started on port 5000");
  });
}

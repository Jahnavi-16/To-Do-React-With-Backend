import express from "express";
import cors from "cors";
import db from "./db.js";
import bodyParser from "body-parser";

export function createApp(database = db) {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  app.post("/todos", async (req, res) => {
    try {
      const item = req.body.item;
      if (!item || !item.trim()) {
        return res.status(400).json({ error: "item is required" });
      }

      const newTodo = await database.query(
        "INSERT INTO todo(item) values ($1) returning *",
        [item],
      );
      return res.status(201).json(newTodo.rows[0]);
    } catch (error) {
      console.error("Create todo failed:", error.message);
      return res.status(500).json({ error: "Failed to create todo" });
    }
  });

  app.get("/todos", async (_req, res) => {
    try {
      const allTodo = await database.query("select * from todo");
      return res.json(allTodo.rows);
    } catch (error) {
      console.error("List todos failed:", error.message);
      return res.status(500).json({ error: "Failed to fetch todos" });
    }
  });

  app.get("/todos/:id", async (req, res) => {
    try {
      const getTodo = await database.query(
        "select * from todo where todo_id=$1",
        [req.params.id],
      );
      return res.json(getTodo.rows);
    } catch (error) {
      console.error("Get todo failed:", error.message);
      return res.status(500).json({ error: "Failed to fetch todo" });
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
      return res.status(500).json({ error: "Failed to update todo" });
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
      return res.status(500).json({ error: "Failed to delete todo" });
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

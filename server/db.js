import pg from "pg";

const db = new pg.Client({
  connectionString: process.env.DATABASE_URL || undefined,
  user: process.env.PGUSER,
  host: process.env.PGHOST || "localhost",
  database: process.env.PGDATABASE || "todo_app",
  password: process.env.PGPASSWORD,
  port: Number(process.env.PGPORT || 5432),
  ssl: process.env.PGSSL === "true" ? { rejectUnauthorized: false } : undefined,
});

if (process.env.NODE_ENV !== "test") {
  db.connect().catch((error) => {
    console.error("Database connection failed:", error.message);
  });
}

export default db;

import pg from "pg";

const db = new pg.Client({
  user: process.env.PGUSER || "postgres",
  host: process.env.PGHOST || "localhost",
  database: process.env.PGDATABASE || "Keeper_App",
  password: process.env.PGPASSWORD || "Jahnavi@16",
  port: Number(process.env.PGPORT || 5432),
});

if (process.env.NODE_ENV !== "test") {
  db.connect().catch((error) => {
    console.error("Database connection failed:", error.message);
  });
}

export default db;

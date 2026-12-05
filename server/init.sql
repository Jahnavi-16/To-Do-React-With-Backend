CREATE TABLE IF NOT EXISTS todo (
  todo_id SERIAL PRIMARY KEY,
  item TEXT NOT NULL CHECK (length(trim(item)) > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

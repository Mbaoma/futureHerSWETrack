import express from "express";
import { all, run } from "./db.js";

const PRIORITIES = ["low", "medium", "high"];

export const app = express();
app.use(express.json());

function readTaskInput(body) {
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const priority = body.priority === undefined ? "medium" : body.priority;
  const due_date = typeof body.due_date === "string" ? body.due_date : "";

  const errors = [];
  if (!title) errors.push("title is required");
  if (!PRIORITIES.includes(priority)) {
    errors.push(`priority must be one of ${PRIORITIES.join(", ")}`);
  }

  return { title, priority, due_date, errors };
}

function taskExists(id) {
  return all("SELECT id FROM tasks WHERE id = ?", [id]).length > 0;
}

app.get("/api/tasks", (req, res) => {
  const tasks = all("SELECT * FROM tasks ORDER BY id DESC");
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const { title, priority, due_date, errors } = readTaskInput(req.body ?? {});
  if (errors.length) return res.status(400).json({ error: errors.join("; ") });

  const id = run("INSERT INTO tasks (title, priority, due_date) VALUES (?, ?, ?)", [title, priority, due_date]);
  res.status(201).json(all("SELECT * FROM tasks WHERE id = ?", [id])[0]);
});

app.put("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  if (!taskExists(id)) return res.status(404).json({ error: "task not found" });

  const { title, priority, due_date, errors } = readTaskInput(req.body ?? {});
  if (errors.length) return res.status(400).json({ error: errors.join("; ") });

  const done = req.body?.done ? 1 : 0;
  run("UPDATE tasks SET title = ?, priority = ?, due_date = ?, done = ? WHERE id = ?", [title, priority, due_date, done, id]);
  res.json(all("SELECT * FROM tasks WHERE id = ?", [id])[0]);
});

app.delete("/api/tasks/:id", (req, res) => {
  const { id } = req.params;
  if (!taskExists(id)) return res.status(404).json({ error: "task not found" });

  run("DELETE FROM tasks WHERE id = ?", [id]);
  res.json({ ok: true });
});

// Tests import `app` directly via supertest and never want a real listener.
if (process.env.NODE_ENV !== "test") {
  app.listen(4000, () => {
    console.log("API running on http://localhost:4000");
  });
}

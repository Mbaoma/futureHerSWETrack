import { useState, useEffect } from "react";
import "./App.css";

async function handleResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/tasks")
      .then(handleResponse)
      .then((data) => setTasks(data))
      .catch((err) => setError(err.message));
  }, []);

  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Task title can't be empty.");
      return;
    }
    setError(null);
    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim(), priority: priority, due_date: dueDate }),
    })
      .then(handleResponse)
      .then((task) => {
        setTasks([task, ...tasks]);
        setTitle("");
        setPriority("medium");
        setDueDate("");
      })
      .catch((err) => setError(err.message));
  }

  function toggleDone(t) {
    setError(null);
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: t.title, priority: t.priority, due_date: t.due_date, done: !t.done }),
    })
      .then(handleResponse)
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
      })
      .catch((err) => setError(err.message));
  }

  function saveEdit(t) {
    if (!editTitle.trim()) {
      setError("Task title can't be empty.");
      return;
    }
    setError(null);
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle.trim(), priority: t.priority, due_date: t.due_date, done: t.done }),
    })
      .then(handleResponse)
      .then((updated) => {
        setTasks(tasks.map((x) => (x.id === updated.id ? updated : x)));
        setEditingId(null);
      })
      .catch((err) => setError(err.message));
  }

  function deleteTask(id) {
    setError(null);
    fetch("/api/tasks/" + id, { method: "DELETE" })
      .then(handleResponse)
      .then(() => {
        setTasks(tasks.filter((x) => x.id !== id));
      })
      .catch((err) => setError(err.message));
  }

  let shown = tasks;
  if (filter === "active") shown = tasks.filter((t) => !t.done);
  if (filter === "done") shown = tasks.filter((t) => t.done);
  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div className="app">
      <h1>Task Tracker</h1>

      {error && <div className="error-banner">{error}</div>}

      <form className="add-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task"
          required
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>

      <p className="filters">
        Show:{" "}
        <button className={`btn btn-filter filter-all ${filter === "all" ? "selected" : ""}`} onClick={() => setFilter("all")}>All</button>
        <button className={`btn btn-filter filter-purple ${filter === "active" ? "selected" : ""}`} onClick={() => setFilter("active")}>Active</button>
        <button className={`btn btn-filter filter-purple ${filter === "done" ? "selected" : ""}`} onClick={() => setFilter("done")}>Done</button>
        <span className="remaining">{remaining} left</span>
      </p>

      <table className="task-table">
        <thead>
          <tr>
            <th>Done</th>
            <th>Task</th>
            <th>Priority</th>
            <th>Due</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((t) => (
            <tr key={t.id}>
              <td><input type="checkbox" checked={!!t.done} onChange={() => toggleDone(t)} /></td>
              <td className={`task-title ${t.done ? "done" : ""}`}>
                {editingId === t.id ? (
                  <span className="edit-row">
                    <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                    <button onClick={() => saveEdit(t)} className="btn btn-save">Save</button>
                    <button onClick={() => setEditingId(null)} className="btn btn-cancel">Cancel</button>
                  </span>
                ) : (
                  t.title
                )}
              </td>
              <td className={`priority-${t.priority}`}>{t.priority}</td>
              <td>{t.due_date}</td>
              <td>
                <button onClick={() => { setEditingId(t.id); setEditTitle(t.title); }} className="btn btn-edit">Edit</button>
                <button onClick={() => deleteTask(t.id)} className="btn btn-delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

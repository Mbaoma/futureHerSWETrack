import { afterAll, beforeAll, describe, expect, test } from "vitest";
import request from "supertest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Point the app at a throwaway DB file so tests never touch real task data.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEST_DB_FILE = path.join(__dirname, "data", "test-tasks.db");
process.env.TASKS_DB_FILE = TEST_DB_FILE;
process.env.NODE_ENV = "test";

const { app } = await import("./server.js");

beforeAll(() => {
  fs.rmSync(TEST_DB_FILE, { force: true });
});

afterAll(() => {
  fs.rmSync(TEST_DB_FILE, { force: true });
});

describe("GET /api/tasks", () => {
  test("returns an array", async () => {
    const res = await request(app).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe("POST /api/tasks", () => {
  test("creates a task with valid input", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Write tests", priority: "high", due_date: "2026-12-01" });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe("Write tests");
    expect(res.body.priority).toBe("high");
  });

  test("rejects an empty title", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "  ", priority: "low" });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/title/i);
  });

  test("rejects an invalid priority", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "Task", priority: "urgent" });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/priority/i);
  });
});

describe("PUT /api/tasks/:id", () => {
  test("updates an existing task", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Toggle me", priority: "low" });
    const res = await request(app)
      .put(`/api/tasks/${created.body.id}`)
      .send({ title: "Toggle me", priority: "low", due_date: "", done: true });
    expect(res.status).toBe(200);
    expect(res.body.done).toBe(1);
  });

  test("returns 404 for a task that doesn't exist", async () => {
    const res = await request(app)
      .put("/api/tasks/999999")
      .send({ title: "x", priority: "low" });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /api/tasks/:id", () => {
  test("deletes an existing task", async () => {
    const created = await request(app).post("/api/tasks").send({ title: "Delete me", priority: "low" });
    const res = await request(app).delete(`/api/tasks/${created.body.id}`);
    expect(res.status).toBe(200);

    const list = await request(app).get("/api/tasks");
    expect(list.body.find((t) => t.id === created.body.id)).toBeUndefined();
  });

  test("returns 404 for a task that doesn't exist", async () => {
    const res = await request(app).delete("/api/tasks/999999");
    expect(res.status).toBe(404);
  });
});

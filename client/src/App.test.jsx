import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App.jsx";

const seedTasks = [
  { id: 1, title: "Existing task", priority: "medium", due_date: "", done: 0 },
];

function mockFetchSequence(responses) {
  let call = 0;
  global.fetch = vi.fn(() => {
    const { status = 200, body } = responses[Math.min(call, responses.length - 1)];
    call += 1;
    return Promise.resolve({
      ok: status >= 200 && status < 300,
      status,
      json: () => Promise.resolve(body),
    });
  });
}

beforeEach(() => {
  mockFetchSequence([{ body: seedTasks }]);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("App", () => {
  test("renders tasks loaded from the API", async () => {
    render(<App />);
    expect(await screen.findByText("Existing task")).toBeInTheDocument();
  });

  test("adding a task posts to the API and shows it in the list", async () => {
    mockFetchSequence([
      { body: seedTasks },
      { status: 201, body: { id: 2, title: "New task", priority: "medium", due_date: "", done: 0 } },
    ]);
    render(<App />);
    await screen.findByText("Existing task");

    fireEvent.change(screen.getByPlaceholderText("Task"), { target: { value: "New task" } });
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(await screen.findByText("New task")).toBeInTheDocument();
  });

  test("blocks adding an empty task without calling the API", async () => {
    render(<App />);
    await screen.findByText("Existing task");
    const callsBefore = global.fetch.mock.calls.length;

    fireEvent.submit(screen.getByPlaceholderText("Task").closest("form"));

    expect(await screen.findByText(/can't be empty/i)).toBeInTheDocument();
    expect(global.fetch.mock.calls.length).toBe(callsBefore);
  });

  test("toggling done sends a PUT and strikes the task through", async () => {
    mockFetchSequence([
      { body: seedTasks },
      { body: { id: 1, title: "Existing task", priority: "medium", due_date: "", done: 1 } },
    ]);
    render(<App />);
    const checkbox = await screen.findByRole("checkbox");

    fireEvent.click(checkbox);

    await waitFor(() => expect(screen.getByText("Existing task")).toHaveClass("done"));
  });

  test("deleting a task removes it from the list", async () => {
    mockFetchSequence([{ body: seedTasks }, { body: { ok: true } }]);
    render(<App />);
    await screen.findByText("Existing task");

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    await waitFor(() => expect(screen.queryByText("Existing task")).not.toBeInTheDocument());
  });

  test("the Active filter hides completed tasks", async () => {
    mockFetchSequence([
      {
        body: [
          { id: 1, title: "Active one", priority: "low", due_date: "", done: 0 },
          { id: 2, title: "Done one", priority: "low", due_date: "", done: 1 },
        ],
      },
    ]);
    render(<App />);
    await screen.findByText("Active one");
    expect(screen.getByText("Done one")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Active" }));

    expect(screen.getByText("Active one")).toBeInTheDocument();
    expect(screen.queryByText("Done one")).not.toBeInTheDocument();
  });
});

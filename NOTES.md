# Starter App Exploration

## App Description

The app is a task tracker built with React (Vite) frontend talking to a small Express API, backed by SQLite via `sql.js`.
`npm run dev` starts both the API (port 4000) and the Vite dev server (port 5173, which proxies `/api` requests to 4000).

## Things I would improve

1. **No input validation on the API:**  The endpoints `/api/tasks` and `/api/tasks/:id` in `server/server.js` take `title`, `priority`, `due_date`, `done` straight from `req.body` and inserts them without running any checks, this means that the DB can be populated with an empty title, a `priority` value outside `low`/`medium`/`high`, or a missing field. The React form has no `required` attribute either, so you can submit a blank task from the UI right now.
As an improvement I'd add validation on the server (reject empty titles, whitelist priority values) since the client can't be trusted to be the only caller of the API.

2. **No error handling anywhere:** Every route always returns `200`, a `PUT`/`DELETE` for a task ID that doesn't exist just returns `undefined` or `{ ok: true }` with nothing actually deleted, instead of a `404`. On the client, none of the `fetch(...)` calls in `App.jsx` have a `.catch`, so if the API is down the UI just silently does nothing (no spinner, no error message). This would make real bugs very hard to notice or diagnose.

3. **No tests at all:** There is no test file for the four API routes or the `App` component, so adding test suites for `server.js` and a couple of React Testing Library tests for the add/toggle/delete flows would make it much safer to change this code later.

4. **Styling is all inline and hard to maintain:** `App.jsx` hardcodes `fontFamily: "Times New Roman"`, fixed pixel widths (`900`), and repeats color logic (`t.priority === "high" ? "red" : ...`) directly in JSX with no separate stylesheet or CSS classes. The app also is not responsive, the fixed 900px width will overflow on a phone screeng, so putting the styles into a CSS file/module would make this easier to theme and keep consistent.

## Prompts and AI tools I used

Tool: **Claude Code** (Claude Sonnet 5), used as a CLI coding agent with read/bash access to the repo — not just chat.

Prompts, in order:

1. `analyze the file 'ASSESSMENT.md'`: to understand the assignment brief before looking at any code.

2. `create the 'NOTES.md' according to the document 'ASSESSMENT.md'`: this drove the actual exploration: the assistant read `server/server.js`, `server/db.js`, `client/src/App.jsx`, `client/vite.config.js`, and the `package.json` files directly, then ran `npm run dev` and used `curl` against `http://localhost:4000/api/tasks` to confirm the API's real behaviour rather than just describing the code.

## Something AI got wrong / missed, and how I caught it

On a first skim, `server/server.js` and `server/db.js` looks like they could be SQL-injection vulnerable as the SQL is written as plain strings with `?` placeholders sitting right next to request-body values, which is a pattern that's often unsafe. The AI's first read treated this as a likely issue worth flagging.

Reading `db.js` more carefully showed this is wrong: `run(sql, params)` and `all(sql, params)` always pass values through `stmt.bind(params)` / `db.run(sql, params)` separately from the query string, which is proper parameter binding, not string concatenation. To actually confirm it rather than just trust the re-read, I sent a real request with a title containing a quote and SQL-looking text:

```bash
curl -X POST http://localhost:4000/api/tasks -H "Content-Type: application/json" \
  -d "{\"title\": \"test it's a trap' OR 1=1; --\", \"priority\": \"low\", \"due_date\": \"\"}"
```

It came back stored as a literal, harmless string (`"test it's a trap' OR
1=1; --"`), and the rest of the tasks table was untouched, so the app is not vulnerable to SQL injection here, despite how it looks at first glance.

**The lesson**: the AI's first read was based on surface pattern-matching on the SQL syntax, not on actually tracing how `params` gets used. The AI agent only caught it by re-reading `db.js` and then testing the live endpoint instead of taking the explanation on trust.

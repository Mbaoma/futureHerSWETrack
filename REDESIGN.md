# Starter App Redesign

## What I changed

In the application, I:

**Moved all styling out of `App.jsx` into `client/src/App.css`:** The component had inline style objects on almost every element, with hardcoded fonts and a fixed padding of `900px` width that would overflow on a phone. These hardcoded values made the UI unresponsive. 

My update was to ensure the component only sets the `className`, the fonts, colors, and spacing are recorded as CSS custom properties at the top of the file `App.css`, and I added a small media query so the table stacks into cards under `600px` wide.

**Reskinned the buttons in gold and purple, keeping delete red:** I made updates to the app's UI. Citing purple for `Add/Save`, gold for `edit` while red is for `Delete' since red for a destructive action is a pattern
users already understand.

**Added input validation on both ends:** Previously, the API would accept an
empty title or a dud value, but now it rejects an empty/whitespace title or a priority outside of `low`/`medium`/`high`, and the add-task form has a `required` title field plus a matching client-side check before it even calls the API.

**Added proper error handling and HTTP status codes:** `PUT`/`DELETE` on a
task id that doesn't exist now return `404` instead of silently doing
nothing. On the client, every `fetch` call now checks `res.ok` and shows a
dismissible-by-retry error banner instead of failing silently — so a dead
API or a rejected request is visible instead of invisible.

## AI tools and prompts used

Tool: **Claude Code** (Claude Sonnet 5), used as a CLI coding agent with
file read/write and terminal access — not just a chat window.

Prompts, roughly in order:

1. `analyze the file 'ASSESSMENT.md'` — read the Week 1 brief before touching
   any code.
2. `create the 'NOTES.md' according to the document 'ASSESSMENT.md'` — drove
   the first full read-through of `server.js`, `db.js`, `App.jsx`, and the
   config files, plus a live `curl` check of the API.
3. `give 2 ideas for new design: layout, colours, fonts and spacing` — asked
   for two throwaway HTML mockups (a calm/minimal direction and a
   bold/branded one), served locally to compare side by side before
   picking a direction.
4. `move the inline styles in App.jsx into an App.css file... include the
   extra improvements listed in NOTES.md... use gold and purple as the
   theme for the button and maintain red for the delete button` — the
   actual implementation prompt for this round of changes.

## How I checked the AI's code

I didn't take any change on faith — I ran the app after each step:

- After the server validation/error-handling changes, I `curl`'d every
  route with bad input (empty title, invalid priority, a non-existent task
  id) and confirmed the status codes were right (`400`/`404`), not just
  that the happy path still worked.
- After the CSS/JSX changes, I opened the running app in a real browser and
  clicked through add, edit, mark-done, delete, and all three filters
  myself, rather than reading the component and assuming it would behave.
- I added the test suite and actually ran it (`npm test`): 8 server tests
  and 6 client tests, all passing, not just generated and left unrun.
- When `npm install` pulled in Vitest, it initially flagged 3 known
  vulnerabilities (2 critical) in a transitive dependency. I didn't ignore
  the warning or blindly run the suggested `--force` fix (which would have
  silently jumped Vitest to a major version); I checked Vitest's own
  `engines` field against this project's Node version first, and only
  picked the version range that was both patched and actually compatible.

## One thing the AI got wrong

The AI only caught this because the `npm install` failed loudly with an
`BADENGINE` error instead of succeeding silently; it then checked each
candidate version's `engines` field against this project's actual Node
version before picking Vitest 4.1.12, the newest release that both patched
the vulnerability and matched the Node version this project targets. A
quieter failure (or not checking engines at all) would have left the repo
on a Node version nobody running the course's Node 18/20 setup could
actually install.

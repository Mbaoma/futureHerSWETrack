# Task Tracker (Week 1 Starter App)

A simple task tracker for the She Code Africa AI Software Engineering track. React frontend, Express backend, SQLite database.

## Get your own copy

1. Sign in to GitHub.
2. Click **Use this template** → **Create a new repository**.
3. Set the owner to **your own account**, name it `task-tracker`, choose **Public**, and click **Create repository**.
4. Clone **your** new repository to your computer.

## Run it

You need Node.js 18 or newer (20 recommended). Check with `node -v`.

```
npm install
npm run dev
```

Then open http://localhost:5173

## Week 1 assessment

Explore the app with AI and write up what you'd improve. Due by 12 noon on Saturday.

Read the full brief in [ASSESSMENT.md](ASSESSMENT.md).

## Week 5: Ouidah Reads

### Run the backend

1. `cd ouidah_reads_backend` — move into the Django project folder.
2. `python3 -m venv venv` — create a private Python environment just for this project, so its packages don't mix with anything else on your machine.
3. `source venv/bin/activate` — switch your terminal into that environment (you'll see `(venv)` appear in the prompt).
4. `pip install -r requirements.txt` — install Django and the other packages this project needs.
5. `python manage.py migrate` — create the database tables and load the seed data (5 books, 2 members, one book already on loan).
6. `python manage.py runserver` — start the backend server at http://localhost:8000.
7. (Optional) `python manage.py createsuperuser` — create a login for yourself so you can open http://localhost:8000/admin/ and see the books, members and loans.

### Run the frontend

Open a second terminal (leave the backend running in the first one), then:

1. `cd ouidah_reads_client` — move into the React project folder.
2. `npm install` — download the frontend's dependencies.
3. `npm run dev` — start the frontend at http://localhost:5173.
4. Open http://localhost:5173 in your browser. The page fetches books from the backend, so make sure the backend from the previous section is still running.

### Run the test

1. `cd ouidah_reads_backend` — move into the Django project folder.
2. `python manage.py test` — run the automated test and check it prints `OK`.

### AI tool and prompts used

Built with Claude Code. Prompts used, in order:

1. "read the contents of [the assessment PDF] and update the code in this repo accordingly. do not take decisions on your own, present your best case scenario in code writing (not complex or complicated)"
2. Answered two clarifying questions Claude asked before writing code: (a) this repo's existing backend is Node/Express, not Django, so build a new, separate plain-Django backend rather than retrofitting Express or replacing it; (b) build a new, separate React app for the book list rather than repurposing the existing Task Tracker frontend.
3. Claude also checked a sibling "Pulse Fitness" class project (on the same machine) for the conventions this assessment says to copy — project/app layout, `.objects.values()` → `JsonResponse` style for GET views, model field choices, and the `App.jsx` loading/error pattern — and matched them here rather than inventing new conventions.

### What AI got wrong or needed a human decision

- Claude could not decide on its own whether to add a Django backend, replace the existing Express one, or skip Django entirely — these were asked as explicit questions rather than assumed.
- The first Django package install silently stalled under a slow sandboxed network connection and had to be retried as a background job — not a code issue, but worth knowing if `pip install` seems to hang.
- Pulse Fitness's own CORS setup has a known issue (`corsheaders` missing from `INSTALLED_APPS`, middleware placed too low) — this project's `settings.py` fixes both instead of copying it as-is.
- Claude could not click through the running app in a real browser in this environment (no browser connector available) — endpoints were verified with `curl` (405, 404, 400, 201, and the CORS preflight) instead. **Please click through the app yourself before recording the demo video.**

### Open questions

- Should a borrowed book ever be returned (making it available again)? The brief only asks for borrowing, so no return flow was built.
- `MEMBER_ID = 1` is hard-coded in `App.jsx` per the brief's instruction ("like in class") — there's no member login/selection.

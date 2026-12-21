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

A small library app: members can see which books are available and borrow one, and the librarian can see who has each book in the admin. Plain Django backend (function views, `JsonResponse`, no DRF) in `ouidah_reads_backend/`, and a separate React (Vite) frontend in `ouidah_reads_client/`. This is a separate project from the Task Tracker above, kept in the same repo for the assessment.

### Run the backend

```
cd ouidah_reads_backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

This seeds 5 books and 2 members automatically (one book already on loan). Visit http://localhost:8000/admin/ to see them (create your own superuser with `python manage.py createsuperuser`).

### Run the frontend

```
cd ouidah_reads_client
npm install
npm run dev
```

Then open http://localhost:5173. It expects the backend running on http://localhost:8000.

### Run the test

```
cd ouidah_reads_backend
python manage.py test
```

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

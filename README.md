# Week 5: Ouidah Reads

## Run the backend

1. `cd ouidah_reads_backend` — move into the Django project folder.
2. `python3 -m venv venv` — create a private Python environment just for this project, so its packages don't mix with anything else on your machine.
3. `source venv/bin/activate` — switch your terminal into that environment (you'll see `(venv)` appear in the prompt).
4. `pip install -r requirements.txt` — install Django and the other packages this project needs.
5. `python manage.py migrate` — create the database tables and load the seed data (5 books, 2 members, one book already on loan).
6. `python manage.py runserver` — start the backend server at http://localhost:8000.
7. (Optional) `python manage.py createsuperuser` — create a login for yourself so you can open http://localhost:8000/admin/ and see the books, members and loans.

## View the backend endpoints

With the backend running (see above), you can check each endpoint directly — the same way the brief asks you to test them — before touching the frontend.

**The books list (GET)**

1. Open http://localhost:8000/api/books/ in your browser — a plain visit sends a GET request, and you'll see the JSON list of every book with its `available` status.

**The borrow endpoint (POST)**

This one only accepts POST, so a browser address bar can't call it directly. Open http://localhost:8000/admin/ (so the console you open next runs from the backend's own address), then open the browser's developer console (right-click → Inspect → Console tab) and run:

1. `fetch("/api/borrow/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ member_id: 1, book_id: 2 }) }).then(r => r.json()).then(console.log)` — borrows book `2` for member `1`; check the Network tab and you should see status `201` with the message `"Borrowed"`.
2. Run the exact same command again — the book is no longer available, so you should see status `400` with `"This book is already on loan"`.
3. Change `book_id` to something that doesn't exist, e.g. `999` — you should see status `404`, since there's no book with that id.

Or, from a terminal, without a browser:

```
curl -i -X POST http://localhost:8000/api/borrow/ -H "Content-Type: application/json" -d '{"member_id": 1, "book_id": 2}'
```

`-i` prints the response status code above the JSON body, so you can see at a glance whether you got `201`, `400` or `404`.

### Run the frontend

Open a second terminal (leave the backend running in the first one), then:

1. `cd ouidah_reads_client` — move into the React project folder.
2. `npm install` — download the frontend's dependencies.
3. `npm run dev` — start the frontend at http://localhost:5173.
4. Open http://localhost:5173 in your browser. The page fetches books from the backend, so make sure the backend from the previous section is still running.

### Run the test

1. `cd ouidah_reads_backend` — move into the Django project folder.
2. `python manage.py test` — run the automated test and check it prints `OK`

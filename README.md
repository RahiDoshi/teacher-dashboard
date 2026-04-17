# Kaksha — Teacher Dashboard

A full-stack Teacher Dashboard built with FastAPI (Python) and React (Vite). Teachers can view student performance, leave private notes, and interact with educational materials. The platform supports multiple schools, each with its own configuration.

## Tech Stack

Backend: FastAPI, SQLAlchemy, SQLite, Uvicorn
Frontend: React (Vite), Recharts, Lucide Icons
Styling: Vanilla CSS with glassmorphism-inspired design system

---
### Prerequisites

- Python 3.10 or higher
- Node.js 18 or higher
- pip

### Backend Setup

```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```

The backend runs at http://localhost:8000

The database (kaksha.db) is automatically created and seeded with 60 students on first startup.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at http://localhost:5173 and expects the backend at http://localhost:8000.

---

## Project Structure

    kaksha/
    ├── backend/
    │   └── app/
    │       ├── main.py              # FastAPI app + lifespan
    │       ├── database.py          # SQLAlchemy engine + session
    │       ├── seed.py              # Seed data (60 students)
    │       ├── models/              # SQLAlchemy ORM models
    │       ├── schemas/             # Pydantic request/response schemas
    │       ├── routers/             # Route definitions
    │       └── services/            # Business logic layer
    ├── frontend/
    │   └── src/
    │       ├── api/client.js        # Axios API client
    │       ├── context/             # React Context (ConfigContext)
    │       ├── components/          # Reusable UI components
    │       └── pages/               # Page-level views
    └── README.md

---

## API Endpoints

Method | Endpoint                          | Description
-------|-----------------------------------|-------------------------------------------------------------
GET    | /api/students                     | List all students with average scores. Supports ?name= and ?grade_level= filters.
GET    | /api/students/{id}                | Get a single student with their average score.
GET    | /api/students/{id}/assessments    | Assessment history grouped by subject.
GET    | /api/students/{id}/notes          | Teacher notes ordered by most recent.
POST   | /api/students/{id}/notes          | Add a new teacher note.
GET    | /api/config                       | School configuration as a flat key-value map.

---

## Features

### View 1 — Student Overview

Displays all students and their average assessment scores in a table. Includes a live search/filter input that filters client-side — no extra API calls. Scales comfortably to 200–500 students.

### View 2 — Student Detail

Clicking a student opens a detailed view with two independent sections: assessment history (broken down by subject) and a chronological timeline of teacher notes. Each section fetches and renders independently with its own loading indicator, so a slow notes query never blocks the assessment view.

### Note Submission

Teachers can add private notes from the detail view. The UI updates instantly on success. On failure, an error toast appears without clearing the form, so no work is lost. The submit button is disabled while a request is in-flight to prevent duplicate submissions.

### Configuration-Driven UI

The frontend reads from /api/config at startup via a global ConfigContext. Features such as the Explorable Explanation tab are conditionally shown or hidden based on config values — no rebuild or redeployment required.

### Explorable Explanation

An interactive component (separate route/tab) that lets students adjust variables with sliders and observe real-time visual changes to understand a Normal distribution concept intuitively. Implemented with performance in mind — re-renders only on actual state changes.

---

## IV. Additional Considerations

### 1. Concurrent Access

> **Question:** In a school environment, multiple teachers may be viewing and annotating the same student's profile at the same time. Describe how your application currently handles (or does not handle) this, and what approach you would take if you had more time.

**Answer:** 
The current implementation does not actively handle real-time concurrent writes. If two teachers add a note to the same student simultaneously, both notes are saved independently to the database without conflict. However, Teacher A will not immediately see Teacher B's note until they refresh the page, since the note list is fetched only on component mount.

If I had more time, I would implement one of the following approaches:
- **Polling:** Periodically re-fetch notes for the currently viewed student (e.g., every 30 seconds) to pick up changes from other teachers. This is simple and highly pragmatic for a read-heavy dashboard.
- **WebSocket/SSE:** Push note updates in real-time. All teachers viewing that student would receive updates instantly on their screens when any teacher adds a new note.

For this specific use case, **polling** would be the most practical starting point.

### 2. Data Fetching Strategy

> **Question:** Describe any deliberate decisions you made around data fetching — particularly where you chose to load things independently or together, and why.

**Answer:** 
- **Loading Independently (Student Detail View):** When viewing a specific student, the 'Assessments' column and the 'Teacher Notes' column fetch their data using completely independent API calls (`useEffect` hooks). Each renders its own independent loading indicator. I did this so that if the Notes database table is extremely slow, it won't block the Assessments from rendering on the screen immediately.
- **Loading Together (Dashboard View):** Instead of fetching a list of 500 students, and then making 500 separate API requests to find out what their average score is, the `GET /api/students` endpoint calculates the average score directly inside the database using a SQL `OUTER JOIN` and `AVG()`. The frontend only has to make exactly one API call to quickly load the entire table.
- **Caching & Filtering:** The student list is fetched once and cached in state. Searching and filtering by grade is done entirely client-side using `useMemo` so it feels completely instant without adding unnecessary load to the backend.

### 3. Extending SchoolConfig for Role-Based Features

> **Question:** How would you extend the SchoolConfig system to support features that are only visible to a specific subset of teachers (e.g., a department head)?

**Answer:** 
Currently, `SchoolConfig` stores global key-value pairs that apply to everyone. To support role-specific feature flags, I would:
1. Add a `Teacher` model with a `role` field (e.g., `teacher`, `department_head`, `admin`).
2. Add a nullable `role` column to the `SchoolConfig` table. If `role` is NULL, the config applies globally. If `role = 'department_head'`, only users with that role will see the feature enabled.
3. Modify the `GET /api/config` endpoint to accept the currently authenticated teacher's identity/token. The backend would query the database to return only the feature configs that match their specific role, plus any global configs.
4. The frontend logic requires zero changes! `ConfigContext` would simply receive the filtered config map and automatically hide/show UI elements exactly as it currently does.

### Duplicate Note Prevention

Recognizing that teachers are in fast-paced environments, the `POST /students/{id}/notes` endpoint actively prevents rapid duplicate submissions at two layers:
1. **Frontend:** The submit button is completely disabled while `isSubmitting` is true, preventing double-clicks.
2. **Backend:** The service checks if an identical note (same student + same text) was created within the last 60 seconds. If so, it returns a 409 Conflict response, which the frontend handles gracefully by showing an error toast without clearing the teacher's typed text.

---

## Submission Notes

- Assignment attempted: Assignment B (Software Engineer Intern)
- All four sections addressed: Backend, Frontend, Explorable Explanation, Additional Considerations
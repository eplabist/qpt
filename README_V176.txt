QPT V176 — Hour-wise attendance
Run python -m http.server 8000 from this folder, then open http://localhost:8000/admin-login.html.
Existing Firestore rules must allow active admins to read/write attendance. No new collection setup required.
Select programme, semester, year, date and session. Load attendance, mark each hour, save. New sessions start unmarked; saved sessions preserve original roster. History allows correction; reports count only recorded hours per student. CSV exports report. Student records are not changed. Refresh page after changing student records in another tab.
Live Firebase/browser testing is required. Existing public files unchanged.

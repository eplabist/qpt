QPT V184 — Experiment progress and configurable assessment, based on V180.1.
Before testing, add this block INSIDE the existing match /databases/{database}/documents in Firebase Firestore Rules. Keep all existing rules and isAdmin() helper. Publish.

match /assessments/{termId} {
  allow read: if isAdmin();
  allow create: if isAdmin();
  allow update: if isAdmin() && resource.data.finalised == false;
  allow delete: if false;
}

Admin dashboard > Experiment progress or Marks & assessment (both open shared workspace). Select programme/year/semester and Load semester. Save scheme before entering marks. Progress can be saved without a scheme. Group bulk marking uses saved draft schedule group membership. Attendance proportional marks use recorded hours only; refresh explicitly before saving/finalising. Experiment-based categories use eight equally weighted experiment scores, scaled to category maximum (average and scaled sum equivalent). Blank scores remain blank; total is blank until all categories have scores. Completion-based marks count green dots. Finalise permanently locks the saved term. Export produces one worksheet; all-programme export includes saved records only, with separate columns for differing maxima. One term document per programme, intended for normal class sizes; Firestore document size limit applies. No live Firebase or browser testing performed.

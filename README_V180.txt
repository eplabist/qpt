V180 group-wise roster. In Firebase Firestore Rules replace the existing schedules match (keep all other rules):
match /schedules/{scheduleId} {
  allow get: if scheduleId == 'public' || isAdmin();
  allow list, write: if isAdmin();
}
Publish rules. Admin dashboard > Manage lab schedule > select programme and term > Load term > set group count > Auto allocate > Generate rotation or Add week > Save draft or Publish. Public schedule shows one published term per programme; no old fallback. Public document includes roll numbers and group numbers, not names; confirm institutional permission before publishing. Automatic rotation supports up to four groups, assumes one apparatus per experiment; larger groups require manual allocation. Experiment numbers follow current website pages 1–8 rather than legacy 2.a/2.b numbering. CSV opens in Excel; print public roster to PDF. No live Firebase tests performed.

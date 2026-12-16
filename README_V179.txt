V179: timetable only. In Firestore rules replace the existing timetable match with:
match /timetable/{timetableId} {
  allow read: if timetableId == 'public' || isAdmin();
  allow write: if isAdmin();
}
Keep all other rules unchanged. Open timetable-admin.html, load term, seed original timetable if desired, edit, save draft or publish. Public timetable has only programme names, times and instructor names. One public term at a time. Attendance and experiment scheduling are unchanged.

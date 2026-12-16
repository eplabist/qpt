import {days,validate,showTable} from './timetable-data.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render(rows,term,status,ready=false){
  const table=document.getElementById('rows');
  if(table){showTable(table,rows);document.getElementById('term').textContent=term;document.getElementById('status').textContent=status;document.getElementById('print-timetable').disabled=!ready;return;}
  if(typeof weeklyLabSchedule==='undefined')return;
  for(const day of days)weeklyLabSchedule[day]=[];
  for(const r of rows)weeklyLabSchedule[days[r.day]].push({time:r.start+' – '+r.end,group:esc(r.programme),instructor:esc(r.instructor)});
  timetableLoadMessage=ready?'':status;
  renderTodayLab();
  const link=document.querySelector('.today-nav-primary');if(link)link.title=status;
}
render([],'','Loading timetable…');
const timeout=setTimeout(()=>render([],'','Unable to load timetable. Check your connection.'),15000);
try{
  const {db}=await import('./firebase-config.js');
  const {doc,onSnapshot}=await import('https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js');
  onSnapshot(doc(db,'timetable','public'),{includeMetadataChanges:true},snap=>{
    if(snap.metadata.fromCache)return;
    clearTimeout(timeout);
    try{if(snap.exists()){const d=snap.data();render(validate(d.sessions),d.year+' · Semester '+d.semester,'Published timetable',true);}else render([],'','No timetable published yet.');}
    catch(e){render([],'','Published timetable is invalid. Contact the lab instructor.');}
  },()=>{clearTimeout(timeout);render([],'','Unable to load timetable. Check your connection.');});
}catch(e){clearTimeout(timeout);render([],'','Unable to load timetable. Check your connection.');}

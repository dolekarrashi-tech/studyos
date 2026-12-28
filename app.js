(() => {
  "use strict";
  const KEY = "studyos.v1";
  const colors = { violet:"#8b7cf6", mint:"#68c9a6", amber:"#e8ad65", blue:"#78a9ee", rose:"#e58eaa" };
  const todayISO = () => new Date().toISOString().slice(0,10);
  const plusDays = n => { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().slice(0,10); };
  const seed = () => ({
    tasks:[
      {id:1,title:"Revise database normalization",subject:"DBMS",date:plusDays(0),priority:"high",done:false},
      {id:2,title:"Solve 5 probability questions",subject:"Probability & Statistics",date:plusDays(1),priority:"medium",done:false},
      {id:3,title:"Review AI agent architecture notes",subject:"AI Agents",date:plusDays(2),priority:"low",done:true}
    ],
    subjects:[
      {id:1,name:"DBMS",progress:62,color:"violet"},
      {id:2,name:"Probability & Statistics",progress:38,color:"mint"},
      {id:3,name:"AI Agents",progress:54,color:"amber"},
      {id:4,name:"Data Structures",progress:25,color:"blue"}
    ],
    notes:[{id:1,title:"Study reminder",body:"Start with the hardest topic while your energy is fresh. Keep your phone away for one focus block.",date:new Date().toISOString()}],
    sessions:[], streak:0, lastActive:""
  });
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { state = seed(); }
  let timerDuration=25*60, timerRemaining=timerDuration, timerInterval=null, running=false, activeFilter="all";
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const save = () => localStorage.setItem(KEY,JSON.stringify(state));
  const escapeHTML = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmtDate = iso => { if(!iso)return "No date"; const d=new Date(iso+"T00:00:00"); return d.toLocaleDateString(undefined,{day:"numeric",month:"short"}); };
  const toast = msg => { const el=$("#toast"); el.textContent=msg; el.classList.add("show"); clearTimeout(toast.t); toast.t=setTimeout(()=>el.classList.remove("show"),2400); };
  const openDialog = id => { const el=$("#"+id); if(el.showModal)el.showModal(); else el.setAttribute("open",""); };
  const closeDialog = id => $("#"+id).close();
  function touchStreak(){const t=todayISO();if(state.lastActive!==t){const y=plusDays(-1);state.streak=state.lastActive===y?state.streak+1:1;state.lastActive=t;save();}}
  function render(){renderOverview();renderPlanner();renderSubjects();renderNotes();renderFocusStats();$("#streak-count").textContent=state.streak+" day"+(state.streak===1?"":"s");$("#streak-dots").innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<Math.min(state.streak,7)?"filled":""}"></i>`).join("");}
  function renderOverview(){
    const done=state.tasks.filter(t=>t.done).length, total=state.tasks.length;
    const mins=state.sessions.reduce((s,x)=>s+x.minutes,0);
    $("#stat-hours").innerHTML=(mins/60).toFixed(1)+"<span>h</span>";
    $("#stat-tasks").innerHTML=done+"<span>/ "+total+"</span>";
    $("#stat-subjects").textContent=state.subjects.length;
    $("#task-progress").style.width=(total?done/total*100:0)+"%";
    $("#subject-dots").innerHTML=Array.from({length:Math.max(5,state.subjects.length)},(_,i)=>`<i style="opacity:${i<state.subjects.length?1:.35}"></i>`).join("");
    const tasks=state.tasks.filter(t=>!t.done).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,4);
    $("#overview-tasks").innerHTML=tasks.length?tasks.map(taskRow).join(""):'<div class="empty-state">All caught up. Add a task when you are ready ✳</div>';
    $("#overview-subjects").innerHTML=state.subjects.slice(0,4).map(s=>`<div class="subject-progress-row"><strong>${escapeHTML(s.name)}</strong><div class="subject-bar"><i style="width:${s.progress}%;background:${colors[s.color]||colors.violet}"></i></div><span>${s.progress}%</span></div>`).join("")||'<div class="empty-state">Add your first subject to track progress.</div>';
    $$("#overview-tasks .task-check").forEach(el=>el.addEventListener("change",()=>toggleTask(Number(el.dataset.id))));
  }
  function taskRow(t){return `<div class="task-row ${t.done?"task-done":""}"><input class="task-check" type="checkbox" data-id="${t.id}" ${t.done?"checked":""} aria-label="Complete ${escapeHTML(t.title)}"><div class="task-main"><strong>${escapeHTML(t.title)}</strong><small>${escapeHTML(t.subject||"General")} · Due ${fmtDate(t.date)}</small></div><span class="priority ${t.priority}">${t.priority}</span></div>`;}
  function renderPlanner(){
    const items=state.tasks.filter(t=>activeFilter==="all"||(activeFilter==="open"?!t.done:t.done)).sort((a,b)=>a.date.localeCompare(b.date));
    $("#planner-count").textContent=items.length+" TASK"+(items.length===1?"":"S");
    $("#planner-list").innerHTML=items.length?items.map(t=>`<div class="planner-row ${t.done?"is-done":""}"><div class="planner-task"><input class="task-check" type="checkbox" data-id="${t.id}" ${t.done?"checked":""} aria-label="Complete ${escapeHTML(t.title)}"><strong>${escapeHTML(t.title)}</strong></div><span class="planner-subject">${escapeHTML(t.subject||"General")}</span><span class="planner-date">${fmtDate(t.date)}</span><span class="status-chip ${t.done?"done":""}">${t.done?"DONE":"TO DO"}</span><button class="delete-task" data-delete="${t.id}" aria-label="Delete ${escapeHTML(t.title)}">×</button></div>`).join(""):'<div class="empty-state">Nothing here yet. Add a task and make a plan.</div>';
    $$("#planner-list .task-check").forEach(el=>el.addEventListener("change",()=>toggleTask(Number(el.dataset.id))));
    $$("#planner-list [data-delete]").forEach(el=>el.addEventListener("click",()=>{state.tasks=state.tasks.filter(t=>t.id!==Number(el.dataset.delete));save();render();toast("Task removed");}));
  }
  function renderSubjects(){
    $("#subject-cards").innerHTML=state.subjects.map(s=>`<article class="subject-card" style="--subject-color:${colors[s.color]||colors.violet}"><div class="subject-card-top"><span class="subject-color-dot"></span><span class="muted-count">SUBJECT / ${String(s.id).padStart(2,"0")}</span></div><h3>${escapeHTML(s.name)}</h3><p>Keep your learning moving forward.</p><div class="subject-card-progress"><span>COURSE PROGRESS</span><strong>${s.progress}%</strong></div><div class="subject-bar"><i style="width:${s.progress}%;background:${colors[s.color]||colors.violet}"></i></div><div class="subject-card-actions"><button class="tiny-button" data-progress="${s.id}">＋ 5% progress</button><button class="tiny-button" data-subject-delete="${s.id}">Remove</button></div></article>`).join("")||'<div class="empty-state">Your semester starts here. Add a subject to begin.</div>';
    $$("#subject-cards [data-progress]").forEach(b=>b.addEventListener("click",()=>{const s=state.subjects.find(x=>x.id===Number(b.dataset.progress));s.progress=Math.min(100,s.progress+5);save();render();toast("Progress updated ✳");}));
    $$("#subject-cards [data-subject-delete]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.subjectDelete);state.subjects=state.subjects.filter(s=>s.id!==id);save();render();toast("Subject removed");}));
    const select=$("#task-subject");select.innerHTML='<option value="General">General</option>'+state.subjects.map(s=>`<option>${escapeHTML(s.name)}</option>`).join("");
  }
  function renderNotes(){
    $("#notes-wall").innerHTML=state.notes.slice().reverse().map(n=>`<article class="note-card"><button class="note-delete" data-note-delete="${n.id}" aria-label="Delete note">×</button><h3>${escapeHTML(n.title)}</h3><p>${escapeHTML(n.body||"")}</p><small>${new Date(n.date).toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}</small></article>`).join("")||'<div class="empty-state">Your note wall is clear. Save a thought to keep it close.</div>';
    $$("#notes-wall [data-note-delete]").forEach(b=>b.addEventListener("click",()=>{state.notes=state.notes.filter(n=>n.id!==Number(b.dataset.noteDelete));save();renderNotes();toast("Note deleted");}));
  }
  function renderFocusStats(){const mins=state.sessions.reduce((a,s)=>a+s.minutes,0);$("#focus-total").textContent=mins+" min";$("#focus-sessions").textContent=state.sessions.length;$("#focus-average").textContent=(state.sessions.length?Math.round(mins/state.sessions.length):25)+" min";}
  function toggleTask(id){const t=state.tasks.find(x=>x.id===id);if(!t)return;t.done=!t.done;if(t.done)touchStreak();save();render();toast(t.done?"Task completed. Nice work!":"Task moved back to to-do");}
  function addTask(data){state.tasks.push({id:Date.now(),...data,done:false});save();render();toast("Added to your planner");}
  function setView(view){$$(".view").forEach(v=>v.classList.toggle("active-view",v.id==="view-"+view));$$(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.view===view));$("#breadcrumb-current").textContent=({overview:"Overview",planner:"Planner",subjects:"Subjects",focus:"Focus room",notes:"Quick notes"})[view]||"Overview";$("#sidebar").classList.remove("open");$("#mobile-menu").setAttribute("aria-expanded","false");window.location.hash=view;}
  $$(".nav-link").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();setView(a.dataset.view);}));
  $$("[data-go]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.go)));
  $("#mobile-menu").addEventListener("click",()=>{const open=$("#sidebar").classList.toggle("open");$("#mobile-menu").setAttribute("aria-expanded",String(open));});
  $("#quick-task-button").addEventListener("click",()=>openDialog("task-dialog"));$("#add-task-inline").addEventListener("click",()=>openDialog("task-dialog"));$("#planner-add").addEventListener("click",()=>openDialog("task-dialog"));
  $("#task-date").value=todayISO();
  $("#task-form").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);if(!f.get("title").trim())return;addTask({title:f.get("title").trim(),subject:f.get("subject"),date:f.get("date"),priority:f.get("priority")});e.currentTarget.reset();$("#task-date").value=todayISO();closeDialog("task-dialog");});
  $("#subject-add").addEventListener("click",()=>openDialog("subject-dialog"));
  $("#subject-progress-input").addEventListener("input",e=>$("#progress-value").textContent=e.target.value+"%");
  $("#subject-form").addEventListener("submit",e=>{e.preventDefault();const name=$("#subject-name").value.trim();if(!name)return;if(state.subjects.some(s=>s.name.toLowerCase()===name.toLowerCase())){toast("That subject already exists");return;}state.subjects.push({id:Date.now(),name,progress:Number($("#subject-progress-input").value),color:$("#subject-color").value});save();render();e.currentTarget.reset();$("#progress-value").textContent="25%";closeDialog("subject-dialog");toast("Subject added");});
  $$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeDialog(b.dataset.close)));
  $$(".filter-tab").forEach(b=>b.addEventListener("click",()=>{$$(".filter-tab").forEach(x=>x.classList.toggle("active",x===b));activeFilter=b.dataset.filter;renderPlanner();}));
  $("#note-form").addEventListener("submit",e=>{e.preventDefault();const title=$("#note-title").value.trim();if(!title)return;state.notes.push({id:Date.now(),title,body:$("#note-body").value.trim(),date:new Date().toISOString()});save();renderNotes();e.currentTarget.reset();toast("Note saved");});
  function updateTimerUI(){const m=Math.floor(timerRemaining/60),s=timerRemaining%60,txt=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");$("#timer-display").textContent=txt;$("#big-timer-display").textContent=txt;$("#timer-state").textContent=running?"FOCUS IN PROGRESS":"READY WHEN YOU ARE";$("#big-timer-state").textContent=running?"FOCUS IN PROGRESS":"READY TO BEGIN";const offset=490.1*(1-timerRemaining/timerDuration);$("#ring-progress").style.strokeDashoffset=offset;$("#big-ring-progress").style.strokeDashoffset=848.2*(1-timerRemaining/timerDuration);$("#timer-start").textContent=running?"Pause focus":"Start focus";$("#big-timer-start").textContent=running?"Pause session":"Start session";}
  function stopTimer(){if(timerInterval)clearInterval(timerInterval);timerInterval=null;running=false;updateTimerUI();}
  function startTimer(){if(running){stopTimer();return;}running=true;updateTimerUI();timerInterval=setInterval(()=>{timerRemaining=Math.max(0,timerRemaining-1);updateTimerUI();if(timerRemaining===0){const mins=Math.round(timerDuration/60);state.sessions.push({date:new Date().toISOString(),minutes:mins});touchStreak();save();stopTimer();renderFocusStats();toast("Focus session complete. Proud of you! ✳");}},1000);}
  function resetTimer(){stopTimer();timerRemaining=timerDuration;updateTimerUI();}
  $("#timer-start").addEventListener("click",startTimer);$("#big-timer-start").addEventListener("click",startTimer);$("#timer-reset").addEventListener("click",resetTimer);$("#big-timer-reset").addEventListener("click",resetTimer);
  $$(".duration").forEach(b=>b.addEventListener("click",()=>{if(running)stopTimer();$$(".duration").forEach(x=>x.classList.toggle("active",x===b));timerDuration=Number(b.dataset.minutes)*60;timerRemaining=timerDuration;updateTimerUI();}));
  $("#reset-button").addEventListener("click",()=>{if(confirm("Reset all StudyOS demo data? This cannot be undone.")){state=seed();save();render();toast("Workspace reset");}});
  $("#today-label").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",day:"numeric",month:"short"}).toUpperCase();
  $("#welcome-date").textContent=new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})+" · Your next chapter starts here.";
  const hash=location.hash.replace("#","");if(["planner","subjects","focus","notes"].includes(hash))setView(hash);
  updateTimerUI();render();
})();
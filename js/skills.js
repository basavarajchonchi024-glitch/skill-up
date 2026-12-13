// ---------- skills.js : Member 2 - dashboard, skills, roadmap, progress ----------
// Pages are added to VIEWS (defined in app.js). Helpers like db, me, esc, pct, done, allTopics, go, skill live in app.js.

VIEWS.dashboard=function(){const q=Object.keys(db.quiz[db.session]||{}).length,w=(db.wish[db.session]||[]).length;
 return `<h1>Welcome back, ${esc(me().name)}!</h1><p class="mut">Keep learning, keep growing.</p><div class="grid">
 <div class="card"><div class="mut">Topics completed</div><div class="num">${allTopics().filter(k=>done()[k]).length}</div></div>
 <div class="card"><div class="mut">Quizzes taken</div><div class="num">${q}</div></div>
 <div class="card"><div class="mut">Books in wishlist</div><div class="num">${w}</div></div>
 <div class="card"><div class="mut">Internships</div><div class="num">${INTERN.length}</div></div></div>
 <div class="card" style="margin-top:14px"><b>Overall progress: ${pct()}%</b><div class="bar" style="margin-top:8px"><i style="width:${pct()}%"></i></div></div>`};

VIEWS.skills=function(){return `<h1>Select a Skill</h1><p class="mut">Choose a technical skill to start your learning journey.${skill?` Current: <b>${skill}</b>`:""}</p><div class="grid">`+
 Object.entries(SKILLS).map(([s,d])=>`<div class="card click" onclick="pick('${s}')"><div class="num">${d.icon}</div><b>${s}</b></div>`).join("")+"</div>"};

VIEWS.roadmap=function(){if(!skill)return need();const d=SKILLS[skill];return `<h1>${skill} Roadmap</h1><p class="mut">Tick each topic when you finish it.</p><div class="card">`+
 d.topics.map((t,i)=>{const k=skill+":"+i;return `<div class="row" style="${k==popKey?"animation:none":""}"><div><b>${i+1}. ${t[0]}</b><div class="mut">${t[1]}</div></div><button class="sm ${done()[k]?"":"ghost"} ${k==popKey?"pop":""}" onclick="toggle('${k}')">${done()[k]?"✓ Completed":"Mark complete"}</button></div>`}).join("")+"</div>"};

VIEWS.progress=function(){return `<h1>My Progress</h1><div class="card"><b>Overall: ${pct()}%</b><div class="bar" style="margin:8px 0 14px"><i style="width:${pct()}%"></i></div>`+
 Object.entries(SKILLS).map(([s,d])=>{const n=d.topics.filter((_,i)=>done()[s+":"+i]).length,sc=(db.quiz[db.session]||{})[s];return `<div class="row"><span>${d.icon} ${s}</span><span class="mut">${n}/${d.topics.length} topics · Quiz: ${sc===undefined?"not taken":sc+"/"+d.quiz.length}</span></div>`}).join("")+"</div>"};

// ----- actions -----
function pick(s){skill=s;(db.skill=db.skill||{})[db.session]=s;save();go("roadmap")}
function toggle(k){popKey=k;const p=db.progress[db.session]=db.progress[db.session]||{};p[k]=!p[k];save();go("roadmap")}

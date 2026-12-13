// ---------- STORAGE ----------
let db={users:[],session:null,progress:{},quiz:{},reviews:[],wish:{},skill:{}}; // filled from the server (see api.js)
const save=()=>{}; // data lives on the server; api.js syncs each change
const me=()=>db.users.find(u=>u.email===db.session);
const $=id=>document.getElementById(id);
let mode=0,page="dashboard",skill=null;

// ---------- AUTH ----------
function tab(m){mode=m;$("tL").className=m?"":"on";$("tR").className=m?"on":"";$("nm").style.display=m?"block":"none";$("go").textContent=m?"Create account":"Login";$("msg").textContent=""}
// submitAuth, logout and start are defined in api.js (they call the backend)

// ---------- NAV ----------
const MENU=[["dashboard","🏠 Dashboard"],["skills","🎯 Skills"],["roadmap","🗺️ Roadmap"],["resources","📚 Resources"],["playground","💻 Code Playground"],["quiz","📝 Quizzes"],["progress","📈 Progress"],["books","📖 Book Revive"],["wishlist","❤️ Wishlist"],["internships","💼 Internships"]];
function go(p){page=p;$("nav").innerHTML="<h2>🎓 SkillBridge</h2>"+MENU.map(m=>`<a class="${m[0]==p?"on":""}" onclick="go('${m[0]}')">${m[1]}</a>`).join("")+`<a onclick="logout()">🚪 Logout</a>`;
 $("view").innerHTML=VIEWS[p]();window.scrollTo(0,0);animate()}
const need=()=>skill?"":`<div class="card">Pick a skill first on the <a href="#" onclick="go('skills');return false">Skills page</a>.</div>`;
const done=()=>(db.progress[db.session]||{});
const allTopics=()=>Object.entries(SKILLS).flatMap(([s,d])=>d.topics.map((t,i)=>s+":"+i));
const pct=()=>Math.round(allTopics().filter(k=>done()[k]).length/allTopics().length*100);
const avg=id=>{const r=db.reviews.filter(x=>x.book==id);return r.length?(r.reduce((a,b)=>a+b.rating,0)/r.length).toFixed(1):null};
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);

// ---------- VIEWS ----------
const VIEWS={
dashboard(){const q=Object.keys(db.quiz[db.session]||{}).length,w=(db.wish[db.session]||[]).length;
 return `<h1>Welcome back, ${esc(me().name)}!</h1><p class="mut">Keep learning, keep growing.</p><div class="grid">
 <div class="card"><div class="mut">Topics completed</div><div class="num">${allTopics().filter(k=>done()[k]).length}</div></div>
 <div class="card"><div class="mut">Quizzes taken</div><div class="num">${q}</div></div>
 <div class="card"><div class="mut">Books in wishlist</div><div class="num">${w}</div></div>
 <div class="card"><div class="mut">Internships</div><div class="num">${INTERN.length}</div></div></div>
 <div class="card" style="margin-top:14px"><b>Overall progress: ${pct()}%</b><div class="bar" style="margin-top:8px"><i style="width:${pct()}%"></i></div></div>`},
skills(){return `<h1>Select a Skill</h1><p class="mut">Choose a technical skill to start your learning journey.${skill?` Current: <b>${skill}</b>`:""}</p><div class="grid">`+
 Object.entries(SKILLS).map(([s,d])=>`<div class="card click" onclick="pick('${s}')"><div class="num">${d.icon}</div><b>${s}</b></div>`).join("")+"</div>"},
roadmap(){if(!skill)return need();const d=SKILLS[skill];return `<h1>${skill} Roadmap</h1><p class="mut">Tick each topic when you finish it.</p><div class="card">`+
 d.topics.map((t,i)=>{const k=skill+":"+i;return `<div class="row" style="${k==popKey?"animation:none":""}"><div><b>${i+1}. ${t[0]}</b><div class="mut">${t[1]}</div></div><button class="sm ${done()[k]?"":"ghost"} ${k==popKey?"pop":""}" onclick="toggle('${k}')">${done()[k]?"✓ Completed":"Mark complete"}</button></div>`}).join("")+"</div>"},
resources(){if(!skill)return need();return `<h1>Learning Resources – ${skill}</h1><div class="card">`+SKILLS[skill].res.map(r=>`<div class="row"><div><b>${r[0]}</b><div class="mut">${r[1]}</div></div><a href="${r[2]}" target="_blank"><button class="sm">Open</button></a></div>`).join("")+"</div>"},
playground(){return `<h1>Code Playground</h1><p class="mut">Runs JavaScript in your browser. (Java/Python need a backend server – see Future Enhancements.)</p>
 <textarea id="code" class="code" spellcheck="false">// Try editing this code\nfor (let i = 1; i <= 5; i++) {\n  console.log("SkillBridge " + i);\n}</textarea>
 <button onclick="run()" style="margin:8px 0">▶ Run</button><pre id="out">Output appears here…</pre>`},
quiz(){if(!skill)return need();const d=SKILLS[skill];return `<h1>${skill} Quiz</h1>`+d.quiz.map((q,i)=>`<div class="card" style="margin-bottom:10px"><b>${i+1}. ${q[0]}</b>`+q[1].map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}" style="width:auto;margin-right:8px">${o}</label>`).join("")+"</div>").join("")+`<button onclick="grade()">Submit quiz</button><p id="res"></p>`},
progress(){return `<h1>My Progress</h1><div class="card"><b>Overall: ${pct()}%</b><div class="bar" style="margin:8px 0 14px"><i style="width:${pct()}%"></i></div>`+
 Object.entries(SKILLS).map(([s,d])=>{const n=d.topics.filter((_,i)=>done()[s+":"+i]).length,sc=(db.quiz[db.session]||{})[s];return `<div class="row"><span>${d.icon} ${s}</span><span class="mut">${n}/${d.topics.length} topics · Quiz: ${sc===undefined?"not taken":sc+"/"+d.quiz.length}</span></div>`}).join("")+"</div>"},
books(){return `<h1>Book Revive</h1><input id="bs" placeholder="🔍 Search by title, author or category…" oninput="filt()"><div class="grid" id="bl">${bookCards(BOOKS)}</div>`},
book(){const b=BOOKS.find(x=>x[0]==curBook),r=db.reviews.filter(x=>x.book==b[0]),w=(db.wish[db.session]||[]).includes(b[0]);
 return `<button class="ghost sm" onclick="go('books')">← Back</button><div class="card" style="margin-top:10px"><h1 style="margin:0">${b[1]}</h1><div class="mut">by ${b[2]} · ${b[3]}</div>
 <p><span class="star">${avg(b[0])?stars(Math.round(avg(b[0])))+" "+avg(b[0])+" ("+r.length+" reviews)":"No ratings yet"}</span></p><p>${b[4]}</p>
 <button class="${w?"":"ghost"}" onclick="wish(${b[0]})">${w?"✓ In wishlist":"Add to Wishlist"}</button></div>
 <div class="card" style="margin-top:12px"><b>Write a review</b><select id="rt"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>
 <textarea id="rx" placeholder="Share your thoughts…"></textarea><input id="rp" placeholder="Advantages"><input id="rc" placeholder="Disadvantages">
 <button onclick="review(${b[0]})">Submit review</button></div><h3>Student reviews</h3>`+(r.map(x=>`<div class="card" style="margin-bottom:8px"><span class="star">${stars(x.rating)}</span> <b>${esc(x.name)}</b><div>${esc(x.text)}</div><div class="mut">👍 ${esc(x.pros)||"–"} · 👎 ${esc(x.cons)||"–"}</div></div>`).join("")||"<p class='mut'>Be the first to review this book.</p>")},
wishlist(){const ids=db.wish[db.session]||[];return `<h1>My Wishlist</h1>`+(ids.length?`<div class="grid">${bookCards(BOOKS.filter(b=>ids.includes(b[0])))}</div>`:"<p class='mut'>Nothing saved yet. Open a book and tap “Add to Wishlist”.</p>")},
internships(){return `<h1>Internship Opportunities</h1><select id="fi" onchange="document.getElementById('il').innerHTML=intList(this.value)"><option value="">All skills</option>${Object.keys(SKILLS).map(s=>`<option>${s}</option>`).join("")}</select><div class="card" id="il">${intList(skill||"")}</div>`}};

// ---------- ACTIONS ----------
let curBook=0,popKey=null;
const EMOJI=["📚","✏️","📐","🧪","💡","🎓","📝","🔬","🧮","📖"];
function bgObjects(){const r=(a,b)=>a+Math.random()*(b-a);let h="";
 for(let i=0;i<22;i++)h+=`<span style="left:${r(0,95)}%;top:${r(0,92)}%;font-size:${r(26,60)}px;animation-duration:${r(10,22)}s;animation-delay:${-r(0,15)}s;--dx:${r(-140,140)}px;--dy:${r(-140,140)}px;--r:${r(-70,70)}deg">${EMOJI[i%EMOJI.length]}</span>`;
 for(let i=0;i<3;i++)h+=`<span class="orb" style="left:${r(0,80)}%;top:${r(0,80)}%;animation-duration:${r(14,24)}s;--dx:${r(-200,200)}px;--dy:${r(-160,160)}px;--r:0deg"></span>`;
 h+=`<span class="ring" style="width:180px;height:180px;right:6%;top:12%"></span><span class="ring" style="width:110px;height:110px;left:30%;bottom:8%"></span>`;
 $("bg").innerHTML=h}
document.addEventListener("mousemove",e=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const x=(e.clientX/innerWidth-.5)*-40,y=(e.clientY/innerHeight-.5)*-40;$("bg").style.transform=$("fl").style.transform=`translate(${x}px,${y}px)`});
function floaters(){$("fl").innerHTML=Array.from({length:16},(_,i)=>`<span style="left:${Math.random()*96}%;animation-duration:${9+Math.random()*9}s;animation-delay:${-Math.random()*12}s">${EMOJI[i%EMOJI.length]}</span>`).join("")}
function animate(){document.querySelectorAll("#view .grid>*,#view .row").forEach((e,i)=>{if(!e.style.animation)e.style.animationDelay=Math.min(i,12)*70+"ms"});
 document.querySelectorAll(".num").forEach(e=>{const n=+e.textContent;if(!n)return;let t0=null;const f=t=>{t0=t0||t;const p=Math.min((t-t0)/900,1);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});popKey=null}
function burst(){for(let i=0;i<32;i++){const s=document.createElement("span");s.className="conf";s.textContent=EMOJI[i%EMOJI.length];s.style.left=Math.random()*100+"vw";s.style.animationDelay=Math.random()*.7+"s";document.body.appendChild(s);setTimeout(()=>s.remove(),3200)}}
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function pick(s){skill=s;(db.skill=db.skill||{})[db.session]=s;save();go("roadmap")}
function toggle(k){popKey=k;const p=db.progress[db.session]=db.progress[db.session]||{};p[k]=!p[k];save();go("roadmap")}
function bookCards(l){return l.map(b=>`<div class="card click" onclick="openBook(${b[0]})"><b>${b[1]}</b><div class="mut">${b[2]}<br>${b[3]}</div><div class="star">${avg(b[0])?"★ "+avg(b[0]):""}</div></div>`).join("")}
function openBook(id){curBook=id;page="book";$("view").innerHTML=VIEWS.book();animate()}
function filt(){const q=$("bs").value.toLowerCase();$("bl").innerHTML=bookCards(BOOKS.filter(b=>(b[1]+b[2]+b[3]).toLowerCase().includes(q)))}
function wish(id){const w=db.wish[db.session]=db.wish[db.session]||[];const i=w.indexOf(id);i<0?w.push(id):w.splice(i,1);save();openBook(id)}
function review(id){const t=$("rx").value.trim();if(!t)return alert("Write something first.");
 db.reviews.push({book:id,name:me().name,email:db.session,rating:+$("rt").value,text:t,pros:$("rp").value,cons:$("rc").value,date:new Date().toISOString().slice(0,10)});save();openBook(id)}
function intList(s){const l=INTERN.filter(i=>!s||i[3]==s);return l.length?l.map(i=>`<div class="row"><div><b>${i[0]}</b><div class="mut">${i[1]} · ${i[2]} · ${i[3]}</div></div><a target="_blank" href="https://www.google.com/search?q=${encodeURIComponent(i[1]+" internships")}"><button class="sm">Apply</button></a></div>`).join(""):"<p class='mut'>No internships for this skill yet.</p>"}
function grade(){const d=SKILLS[skill];let s=0;d.quiz.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(c&&+c.value===q[2])s++});
 (db.quiz[db.session]=db.quiz[db.session]||{})[skill]=s;save();
 d.quiz.forEach((q,i)=>document.querySelectorAll(`input[name=q${i}]`).forEach(r=>{const l=r.closest("label");l.classList.remove("right","wrong");void l.offsetWidth;if(+r.value===q[2])l.classList.add("right");else if(r.checked)l.classList.add("wrong");r.disabled=true}));
 if(s==d.quiz.length)burst();$("res").innerHTML=`<b>Score: ${s}/${d.quiz.length}</b> ${s==d.quiz.length?"🎉 Perfect!":"Keep practising!"} <button class="ghost sm" style="margin-left:8px" onclick="go('quiz')">↻ Retake</button>`}
function run(){const out=[];const log=(...a)=>out.push(a.join(" "));
 try{new Function("console",$("code").value)({log});}catch(e){out.push("Error: "+e.message)}
 $("out").textContent=out.join("\n")||"(no output)";$("out").classList.remove("flash");void $("out").offsetWidth;$("out").classList.add("flash")}
$("pw").addEventListener("keydown",e=>e.key=="Enter"&&submitAuth());

// ---------- profile.js : profile, settings and backup/restore ----------
MENU.push(["profile","👤 Profile"]);
const levelOf=()=>{const p=pct();return p>=67?"Advanced":p>=34?"Intermediate":"Beginner"};
function note(t,ok){const m=$("pm");if(!m)return;m.textContent=t;m.style.color=ok?"var(--ok)":"#c0392b"}
function saveBlob(name,blob){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

VIEWS.profile=function(){
 const u=me(),e=db.session,n=allTopics().filter(k=>done()[k]).length,qz=Object.keys(db.quiz[e]||{}).length,
  rv=db.reviews.filter(r=>r.email===e).length,w=(db.wish[e]||[]).length;
 u.level=levelOf();save();
 return `<h1>My Profile</h1>
 <div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
  <div style="width:64px;height:64px;border-radius:50%;background:var(--acc);color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center">${esc(u.name.charAt(0).toUpperCase())}</div>
  <div style="flex:1;min-width:180px"><b style="font-size:20px">${esc(u.name)}</b><div class="mut">${esc(u.email)}</div><div class="mut">Level: <b>${u.level}</b> · ${pct()}% complete</div></div></div>
 <div class="grid" style="margin:14px 0">
  <div class="card"><div class="mut">Topics completed</div><div class="num">${n}</div></div>
  <div class="card"><div class="mut">Quizzes taken</div><div class="num">${qz}</div></div>
  <div class="card"><div class="mut">Reviews written</div><div class="num">${rv}</div></div>
  <div class="card"><div class="mut">Wishlist books</div><div class="num">${w}</div></div></div>
 <div class="card"><b>Edit name</b><input id="pn" value="${esc(u.name)}"><button onclick="saveName()">Save name</button></div>
 <div class="card" style="margin-top:14px"><b>Change password</b><input id="op" type="password" placeholder="Current password"><input id="np" type="password" placeholder="New password (min 4 characters)"><button onclick="changePw()">Update password</button><p id="pm" style="font-size:14px;margin-bottom:0"></p></div>
 <div class="card" style="margin-top:14px"><b>Your data</b><div class="mut">Everything is stored in this browser. Back it up or move it to another device.</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
   <button class="sm" onclick="exportData()">⬇ Export backup</button>
   <button class="ghost sm" onclick="$('imp').click()">⬆ Import backup</button><input id="imp" type="file" accept=".json" style="display:none" onchange="importData(this)">
   <button class="sm" style="background:#e08a00" onclick="resetProgress()">↺ Reset progress</button>
   <button class="sm" style="background:#c0392b" onclick="deleteAccount()">🗑 Delete account</button></div></div>`};

// saveName, changePw, resetProgress, importData and deleteAccount are in api.js (server calls)
function exportData(){const e=db.session,u=me();
 saveBlob("skillbridge-backup-"+u.name.replace(/\W+/g,"_")+".json",new Blob([JSON.stringify({app:"SkillBridge",name:u.name,email:e,progress:db.progress[e]||{},quiz:db.quiz[e]||{},wish:db.wish[e]||[],reviews:db.reviews.filter(r=>r.email===e)},null,2)],{type:"application/json"}))}

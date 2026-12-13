// ---------- internships.js : Member 5 - resources and internships pages ----------
// Pages are added to VIEWS (defined in app.js). The internship list is in interndata.js.

VIEWS.resources=function(){if(!skill)return need();return `<h1>Learning Resources – ${skill}</h1><div class="card">`+SKILLS[skill].res.map(r=>`<div class="row"><div><b>${r[0]}</b><div class="mut">${r[1]}</div></div><a href="${r[2]}" target="_blank"><button class="sm">Open</button></a></div>`).join("")+"</div>"};

VIEWS.internships=function(){return `<h1>Internship Opportunities</h1><select id="fi" onchange="document.getElementById('il').innerHTML=intList(this.value)"><option value="">All skills</option>${Object.keys(SKILLS).map(s=>`<option>${s}</option>`).join("")}</select><div class="card" id="il">${intList(skill||"")}</div>`};

// ----- actions -----
function internRows(ids){return ids.map(n=>{const i=INTERN[n],sv=isSavedIntern(n);return `<div class="row"><div><b>${esc(i[0])}</b><div class="mut">${esc(i[1])} · ${esc(i[2])} · ${esc(i[3])}</div></div><div style="display:flex;gap:6px"><button class="sm ghost" title="${sv?"Remove from saved":"Save"}" onclick="toggleIntern(${n})">${sv?"★":"☆"}</button><a target="_blank" href="https://www.google.com/search?q=${encodeURIComponent(i[1]+" internships")}"><button class="sm">Apply</button></a></div></div>`}).join("")}
function intList(s){const ids=INTERN.map((_,n)=>n).filter(n=>!s||INTERN[n][3]==s);return ids.length?internRows(ids):"<p class='mut'>No internships for this skill yet.</p>"}

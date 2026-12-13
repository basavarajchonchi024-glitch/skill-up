// ---------- api.js : connects the frontend to the Express + SQLite backend ----------
// Local state (db) is a cache filled from the server after login; every change is sent to the server.
const API=location.protocol==="file:"?"http://localhost:3000":"";
let token=localStorage.getItem("sb_token")||"";

async function api(path,method="GET",body){
 let r;
 try{r=await fetch(API+path,{method,headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},body:body?JSON.stringify(body):undefined})}
 catch{throw new Error("Cannot reach the server. Start it with: cd server && npm start")}
 const d=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error(d.error||"Request failed ("+r.status+")"),{status:r.status});
 return d}
const sync=(p,m,b)=>api(p,m,b).catch(e=>{console.warn(e.message);if(e.status===401)logout()});

async function hydrate(){
 const [s,r]=await Promise.all([api("/api/me"),api("/api/reviews")]),u=s.user;
 db.users=[u];db.session=u.email;
 db.progress={[u.email]:s.progress};db.quiz={[u.email]:s.quiz};db.wish={[u.email]:s.wish};db.skill={[u.email]:s.skill};
 db.reviews=r.map(x=>({book:x.book_id,name:x.name,email:x.email,rating:x.rating,text:x.text,pros:x.pros,cons:x.cons,date:x.date}))}

// ---------- auth ----------
async function submitAuth(){
 const email=$("em").value.trim().toLowerCase(),password=$("pw").value,name=$("nm").value.trim();
 if(!email||!password)return $("msg").textContent="Enter email and password.";
 if(mode&&!name)return $("msg").textContent="Enter your name.";
 $("go").disabled=true;
 try{const r=await api(mode?"/api/register":"/api/login","POST",{name,email,password});
  token=r.token;localStorage.setItem("sb_token",token);await start()}
 catch(e){$("msg").textContent=e.message}
 $("go").disabled=false}
function logout(){localStorage.removeItem("sb_token");location.reload()}
async function start(){
 if(token){try{await hydrate()}catch(e){if(e.status===401){token="";localStorage.removeItem("sb_token")}else $("msg").textContent=e.message;db.session=null}}
 if(!me()){$("auth").style.display="flex";$("app").style.display="none";return}
 $("auth").style.display="none";$("app").style.display="block";
 const s=db.skill[db.session];skill=SKILLS[s]?s:null;go("dashboard")}

// ---------- save every change to the server (local update first, then sync) ----------
const _pick=pick,_toggle=toggle,_wish=wish,_review=review,_grade=grade;
pick=s=>{_pick(s);sync("/api/skill","PUT",{skill:s})};
toggle=k=>{_toggle(k);sync("/api/progress","POST",{key:k,done:!!done()[k]})};
wish=id=>{_wish(id);sync("/api/wishlist","POST",{book:id,on:(db.wish[db.session]||[]).includes(id)})};
grade=()=>{_grade();sync("/api/quiz","POST",{skill,score:db.quiz[db.session][skill]})};
review=id=>{const n=db.reviews.length;_review(id);
 if(db.reviews.length>n){const r=db.reviews[db.reviews.length-1];sync("/api/reviews","POST",{book:id,rating:r.rating,text:r.text,pros:r.pros,cons:r.cons})}};

// ---------- profile actions (server versions) ----------
async function saveName(){const n=$("pn").value.trim();if(!n)return note("Enter a name.");
 try{await api("/api/me","PUT",{name:n});me().name=n;go("profile")}catch(e){note(e.message)}}
async function changePw(){
 try{await api("/api/password","PUT",{current:$("op").value,password:$("np").value});$("op").value=$("np").value="";note("Password updated ✓",1)}catch(e){note(e.message)}}
async function resetProgress(){if(!confirm("Reset all your topic progress and quiz scores?"))return;
 try{await api("/api/progress","DELETE");delete db.progress[db.session];delete db.quiz[db.session];go("profile")}catch(e){note(e.message)}}
async function deleteAccount(){if(!confirm("Delete your account and all its data permanently?"))return;
 try{await api("/api/me","DELETE");logout()}catch(e){note(e.message)}}
function importData(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();
 r.onload=async()=>{try{const d=JSON.parse(r.result)||{};
  await api("/api/import","POST",{progress:d.progress,quiz:d.quiz,wish:d.wish});await hydrate();go("profile");note("Backup restored ✓",1)}
  catch(e){note(e instanceof SyntaxError?"That file is not a valid SkillBridge backup.":e.message)}};r.readAsText(f)}

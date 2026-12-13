// ---------- certificate.js : unlockable, downloadable completion certificates ----------
MENU.push(["certificates","🏆 Certificates"]);
const PASS=0.6,
 topicsDone=s=>SKILLS[s].topics.filter((_,i)=>done()[s+":"+i]).length,
 score=s=>(db.quiz[db.session]||{})[s],
 earned=s=>topicsDone(s)===SKILLS[s].topics.length&&score(s)!==undefined&&score(s)/SKILLS[s].quiz.length>=PASS;

VIEWS.certificates=function(){const total=Object.keys(SKILLS).length,n=Object.keys(SKILLS).filter(earned).length;
 return `<h1>Certificates</h1><p class="mut">Finish every roadmap topic and score at least 60% on the quiz to unlock a certificate. Unlocked: <b>${n}/${total}</b></p><div class="grid">`+
 Object.entries(SKILLS).map(([s,d])=>{const sc=score(s);return `<div class="card"><div style="font-size:30px">${d.icon}</div><b>${s}</b>
  <div class="mut" style="margin:6px 0">Roadmap: ${topicsDone(s)}/${d.topics.length}<br>Quiz: ${sc===undefined?"not taken":sc+"/"+d.quiz.length}</div>
  ${earned(s)?`<button class="sm" onclick="showCert('${s}')">🏆 View certificate</button>`:`<button class="sm ghost" disabled style="opacity:.5;cursor:not-allowed">🔒 Locked</button>`}</div>`}).join("")+
 `</div><div id="cp" style="margin-top:16px"></div>`};

function drawCert(s){const W=1200,c=document.createElement("canvas");c.width=W;c.height=850;const x=c.getContext("2d"),F="Segoe UI,Roboto,Arial,sans-serif";
 x.fillStyle="#fffdf6";x.fillRect(0,0,W,850);
 x.strokeStyle="#5b3fd1";x.lineWidth=14;x.strokeRect(30,30,W-60,790);x.lineWidth=3;x.strokeRect(54,54,W-108,742);
 x.textAlign="center";
 x.fillStyle="#2a2766";x.font="bold 30px "+F;x.fillText("🎓 SKILLBRIDGE",W/2,130);
 x.font="bold 64px Georgia,serif";x.fillText("Certificate of Completion",W/2,230);
 x.fillStyle="#6b6a85";x.font="26px "+F;x.fillText("This is to certify that",W/2,310);
 x.fillStyle="#5b3fd1";x.font="italic bold 70px Georgia,serif";x.fillText(me().name,W/2,410,980);
 x.fillStyle="#6b6a85";x.font="26px "+F;x.fillText("has successfully completed the learning roadmap and quiz in",W/2,480);
 x.fillStyle="#1d1b3a";x.font="bold 46px "+F;x.fillText(SKILLS[s].icon+" "+s,W/2,555);
 x.fillStyle="#6b6a85";x.font="24px "+F;
 x.fillText(`Quiz score: ${score(s)}/${SKILLS[s].quiz.length}  ·  Issued on ${new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}`,W/2,625);
 x.strokeStyle="#2a2766";x.lineWidth=2;x.beginPath();x.moveTo(W/2-150,725);x.lineTo(W/2+150,725);x.stroke();
 x.font="20px "+F;x.fillText("SkillBridge · Alva's Institute of Engineering and Technology, Moodbidri",W/2,765);
 return c}

function showCert(s){const c=drawCert(s),p=$("cp");
 c.style.cssText="width:100%;max-width:800px;border-radius:10px;box-shadow:0 8px 24px rgba(42,39,102,.18);display:block";
 p.innerHTML=`<h3>${s} certificate</h3>`;p.appendChild(c);
 const b=document.createElement("button");b.textContent="⬇ Download PNG";b.style.marginTop="10px";
 b.onclick=()=>c.toBlob(bl=>saveBlob("SkillBridge-"+s.replace(/\s+/g,"-")+"-certificate.png",bl));
 p.appendChild(b);p.scrollIntoView({behavior:"smooth"})}

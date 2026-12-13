// ---------- quiz.js : Member 3 - quizzes and code playground ----------
// Pages are added to VIEWS (defined in app.js). Certificates are in certificate.js.

VIEWS.playground=function(){return `<h1>Code Playground</h1><p class="mut">Runs JavaScript in your browser. (Java/Python need a backend server – see Future Enhancements.)</p>
 <textarea id="code" class="code" spellcheck="false">// Try editing this code\nfor (let i = 1; i <= 5; i++) {\n  console.log("SkillBridge " + i);\n}</textarea>
 <button onclick="run()" style="margin:8px 0">▶ Run</button><pre id="out">Output appears here…</pre>`};

VIEWS.quiz=function(){if(!skill)return need();const d=SKILLS[skill];return `<h1>${skill} Quiz</h1>`+d.quiz.map((q,i)=>`<div class="card" style="margin-bottom:10px"><b>${i+1}. ${q[0]}</b>`+q[1].map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}" style="width:auto;margin-right:8px">${o}</label>`).join("")+"</div>").join("")+`<button onclick="grade()">Submit quiz</button><p id="res"></p>`};

// ----- actions -----
function grade(){const d=SKILLS[skill];let s=0;d.quiz.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(c&&+c.value===q[2])s++});
 (db.quiz[db.session]=db.quiz[db.session]||{})[skill]=s;save();
 d.quiz.forEach((q,i)=>document.querySelectorAll(`input[name=q${i}]`).forEach(r=>{const l=r.closest("label");l.classList.remove("right","wrong");void l.offsetWidth;if(+r.value===q[2])l.classList.add("right");else if(r.checked)l.classList.add("wrong");r.disabled=true}));
 if(s==d.quiz.length)burst();$("res").innerHTML=`<b>Score: ${s}/${d.quiz.length}</b> ${s==d.quiz.length?"🎉 Perfect!":"Keep practising!"} <button class="ghost sm" style="margin-left:8px" onclick="go('quiz')">↻ Retake</button>`}
function run(){const out=[];const log=(...a)=>out.push(a.join(" "));
 try{new Function("console",$("code").value)({log});}catch(e){out.push("Error: "+e.message)}
 $("out").textContent=out.join("\n")||"(no output)";$("out").classList.remove("flash");void $("out").offsetWidth;$("out").classList.add("flash")}

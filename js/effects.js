// ---------- effects.js : Member 5 - background, floating emojis, animations, confetti ----------
// (look and feel; the styles for these are in css/style.css)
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

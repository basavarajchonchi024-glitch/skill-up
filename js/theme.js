// ---------- theme.js : Member 5 - dark mode toggle ----------
// A small button (top right) switches between light and dark. The choice is remembered in the browser.
// The dark colours are in css/style.css under  html[data-theme="dark"].
(function(){
 const KEY="sb_theme";
 const read=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
 const write=v=>{try{localStorage.setItem(KEY,v)}catch(e){}};
 const apply=t=>{document.documentElement.setAttribute("data-theme",t);const b=document.getElementById("themeBtn");if(b){b.textContent=t=="dark"?"☀️":"🌙";b.title=t=="dark"?"Switch to light mode":"Switch to dark mode"}};
 const start=read()||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
 const b=document.createElement("button");b.id="themeBtn";b.className="theme-btn";b.setAttribute("aria-label","Toggle dark mode");
 b.onclick=()=>{const t=document.documentElement.getAttribute("data-theme")=="dark"?"light":"dark";write(t);apply(t)};
 document.body.appendChild(b);apply(start);
})();

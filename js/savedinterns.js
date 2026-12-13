// ---------- savedinterns.js : Member 5 - Saved Internships (bookmarks) ----------
// Each student can bookmark internships. Bookmarks are kept in the browser (per account email).
// intList() in internships.js calls toggleIntern() and isSavedIntern().
MENU.splice(MENU.findIndex(m=>m[0]=="internships")+1,0,["savedinterns","🔖 Saved Internships"]);

const savedKey=()=>"sb_saved_"+db.session;
function savedInterns(){try{return JSON.parse(localStorage.getItem(savedKey())||"[]")}catch(e){return[]}}
function isSavedIntern(i){return savedInterns().includes(i)}
function toggleIntern(i){
 const l=savedInterns(),k=l.indexOf(i);k<0?l.push(i):l.splice(k,1);
 try{localStorage.setItem(savedKey(),JSON.stringify(l))}catch(e){}
 if(page=="savedinterns")go("savedinterns");
 else{const f=$("fi");$("il").innerHTML=intList(f?f.value:"")}
}

VIEWS.savedinterns=function(){
 const l=savedInterns().filter(i=>INTERN[i]);
 return `<h1>Saved Internships</h1><p class="mut">${l.length} saved. Tap ★ on the Internships page to save more.</p>`+
  (l.length?`<div class="card">`+internRows(l)+`</div>`:`<p class="mut">Nothing saved yet. Go to <a href="#" onclick="go('internships');return false">Internships</a> and tap ☆ on one you like.</p>`)};

// ---------- myreviews.js : Member 4 - My Reviews page ----------
// Shows every review written by the logged-in student. Uses stars() from books.js.
MENU.splice(MENU.findIndex(m=>m[0]=="wishlist")+1,0,["myreviews","✍️ My Reviews"]);

VIEWS.myreviews=function(){
 const mine=db.reviews.filter(x=>x.email===db.session).slice().reverse();
 return `<h1>My Reviews</h1><p class="mut">${mine.length} review${mine.length==1?"":"s"} written by you.</p>`+
  (mine.length?mine.map(x=>{const b=BOOKS.find(k=>k[0]==x.book);return b?`<div class="card" style="margin-bottom:8px;cursor:pointer" onclick="openBook(${b[0]})"><b>${esc(b[1])}</b> <span class="star">${stars(x.rating)}</span><div>${esc(x.text)}</div><div class="mut">👍 ${esc(x.pros)||"–"} · 👎 ${esc(x.cons)||"–"} · ${esc(x.date)}</div></div>`:""}).join("")
  :`<p class="mut">You have not reviewed any book yet. Try one from <a href="#" onclick="go('books');return false">Book Revive</a>.</p>`)};

// ---------- toprated.js : Member 4 - Top Rated Books page ----------
// Ranks books by average student rating. Uses avg() and stars() from books.js.
MENU.splice(MENU.findIndex(m=>m[0]=="wishlist")+1,0,["toprated","🏅 Top Rated"]);

VIEWS.toprated=function(){
 const ranked=BOOKS.map(b=>({b,n:db.reviews.filter(x=>x.book==b[0]).length,a:+avg(b[0])})).filter(x=>x.n>0).sort((x,y)=>y.a-x.a||y.n-x.n);
 return `<h1>Top Rated Books</h1><p class="mut">Ranked by the average rating given by students.</p>`+
  (ranked.length?`<div class="card">`+ranked.map((x,i)=>`<div class="row" style="cursor:pointer" onclick="openBook(${x.b[0]})"><div><b>${i+1}. ${esc(x.b[1])}</b><div class="mut">${esc(x.b[2])} · ${esc(x.b[3])}</div></div><div class="star">${stars(Math.round(x.a))} ${x.a.toFixed(1)} <span class="mut">(${x.n})</span></div></div>`).join("")+`</div>`
  :`<p class="mut">No reviews yet. Open a book in <a href="#" onclick="go('books');return false">Book Revive</a> and write the first one.</p>`)};

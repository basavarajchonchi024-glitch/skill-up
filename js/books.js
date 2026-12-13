// ---------- books.js : Member 4 - Book Revive, book details, reviews and wishlist ----------
// Pages are added to VIEWS (defined in app.js). The book list is in bookdata.js.

let curBook=0;
const avg=id=>{const r=db.reviews.filter(x=>x.book==id);return r.length?(r.reduce((a,b)=>a+b.rating,0)/r.length).toFixed(1):null};
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);

VIEWS.books=function(){return `<h1>Book Revive</h1><input id="bs" placeholder="🔍 Search by title, author or category…" oninput="filt()"><div class="grid" id="bl">${bookCards(BOOKS)}</div>`};

VIEWS.book=function(){const b=BOOKS.find(x=>x[0]==curBook),r=db.reviews.filter(x=>x.book==b[0]),w=(db.wish[db.session]||[]).includes(b[0]);
 return `<button class="ghost sm" onclick="go('books')">← Back</button><div class="card" style="margin-top:10px"><h1 style="margin:0">${b[1]}</h1><div class="mut">by ${b[2]} · ${b[3]}</div>
 <p><span class="star">${avg(b[0])?stars(Math.round(avg(b[0])))+" "+avg(b[0])+" ("+r.length+" reviews)":"No ratings yet"}</span></p><p>${b[4]}</p>
 <button class="${w?"":"ghost"}" onclick="wish(${b[0]})">${w?"✓ In wishlist":"Add to Wishlist"}</button></div>
 <div class="card" style="margin-top:12px"><b>Write a review</b><select id="rt"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>
 <textarea id="rx" placeholder="Share your thoughts…"></textarea><input id="rp" placeholder="Advantages"><input id="rc" placeholder="Disadvantages">
 <button onclick="review(${b[0]})">Submit review</button></div><h3>Student reviews</h3>`+(r.map(x=>`<div class="card" style="margin-bottom:8px"><span class="star">${stars(x.rating)}</span> <b>${esc(x.name)}</b><div>${esc(x.text)}</div><div class="mut">👍 ${esc(x.pros)||"–"} · 👎 ${esc(x.cons)||"–"}</div></div>`).join("")||"<p class='mut'>Be the first to review this book.</p>")};

VIEWS.wishlist=function(){const ids=db.wish[db.session]||[];return `<h1>My Wishlist</h1>`+(ids.length?`<div class="grid">${bookCards(BOOKS.filter(b=>ids.includes(b[0])))}</div>`:"<p class='mut'>Nothing saved yet. Open a book and tap “Add to Wishlist”.</p>")};

// ----- actions -----
function bookCards(l){return l.map(b=>`<div class="card click" onclick="openBook(${b[0]})"><b>${b[1]}</b><div class="mut">${b[2]}<br>${b[3]}</div><div class="star">${avg(b[0])?"★ "+avg(b[0]):""}</div></div>`).join("")}
function openBook(id){curBook=id;page="book";$("view").innerHTML=VIEWS.book();animate()}
function filt(){const q=$("bs").value.toLowerCase();$("bl").innerHTML=bookCards(BOOKS.filter(b=>(b[1]+b[2]+b[3]).toLowerCase().includes(q)))}
function wish(id){const w=db.wish[db.session]=db.wish[db.session]||[];const i=w.indexOf(id);i<0?w.push(id):w.splice(i,1);save();openBook(id)}
function review(id){const t=$("rx").value.trim();if(!t)return alert("Write something first.");
 db.reviews.push({book:id,name:me().name,email:db.session,rating:+$("rt").value,text:t,pros:$("rp").value,cons:$("rc").value,date:new Date().toISOString().slice(0,10)});save();openBook(id)}

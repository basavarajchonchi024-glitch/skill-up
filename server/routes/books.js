// Member 4: wishlist and shared book reviews  (/api/wishlist, /api/reviews)
module.exports = function (app, { db, auth, str, bad }) {
  app.post("/api/wishlist", auth, (req, res) => {
    const book = Number(req.body.book);
    if (!Number.isInteger(book)) return bad(res, "Invalid book.");
    if (req.body.on) db.prepare("INSERT OR IGNORE INTO wishlist VALUES(?,?)").run(req.user.id, book);
    else db.prepare("DELETE FROM wishlist WHERE user_id=? AND book_id=?").run(req.user.id, book);
    res.json({ ok: true });
  });

  app.get("/api/reviews", auth, (req, res) => {
    res.json(db.prepare(`SELECT r.id,r.book_id,r.rating,r.text,r.pros,r.cons,r.date,u.name,u.email
      FROM reviews r JOIN users u ON u.id=r.user_id ORDER BY r.id DESC`).all());
  });

  app.post("/api/reviews", auth, (req, res) => {
    const book = Number(req.body.book), rating = Number(req.body.rating), text = str(req.body.text, 1000);
    if (!Number.isInteger(book) || !(rating >= 1 && rating <= 5) || !text) return bad(res, "Write a rating and a review.");
    const id = db.prepare("INSERT INTO reviews(user_id,book_id,rating,text,pros,cons) VALUES(?,?,?,?,?,?)")
      .run(req.user.id, book, Math.round(rating), text, str(req.body.pros, 200), str(req.body.cons, 200)).lastInsertRowid;
    res.status(201).json({ id });
  });
};

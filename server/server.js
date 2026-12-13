// SkillBridge backend – run with:  cd server && npm install && npm start
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const db = require("./db");

const PORT = process.env.PORT || 3000;
const SECRET = process.env.JWT_SECRET || "change-this-secret-before-deploying";
const ROOT = path.join(__dirname, "..");
const app = express();
app.use(express.json({ limit: "200kb" }));

// ---------- helpers ----------
const q = {
  byEmail: db.prepare("SELECT * FROM users WHERE email=?"),
  byId: db.prepare("SELECT * FROM users WHERE id=?"),
};
const publicUser = u => ({ name: u.name, email: u.email, level: u.level });
const sign = u => jwt.sign({ id: u.id }, SECRET, { expiresIn: "7d" });
const str = (v, max) => String(v ?? "").trim().slice(0, max);
const bad = (res, msg, code = 400) => res.status(code).json({ error: msg });

function auth(req, res, next) {
  try {
    const t = (req.headers.authorization || "").replace("Bearer ", "");
    const user = q.byId.get(jwt.verify(t, SECRET).id);
    if (!user) throw 0;
    req.user = user;
    next();
  } catch { bad(res, "Please log in again.", 401); }
}

// ---------- auth ----------
app.post("/api/register", (req, res) => {
  const name = str(req.body.name, 60), email = str(req.body.email, 120).toLowerCase(), pw = String(req.body.password || "");
  if (!name) return bad(res, "Enter your name.");
  if (!/^\S+@\S+\.\S+$/.test(email)) return bad(res, "Enter a valid email address.");
  if (pw.length < 4) return bad(res, "Password needs at least 4 characters.");
  if (q.byEmail.get(email)) return bad(res, "That email is already registered.", 409);
  const id = db.prepare("INSERT INTO users(name,email,pw_hash) VALUES(?,?,?)").run(name, email, bcrypt.hashSync(pw, 10)).lastInsertRowid;
  const u = q.byId.get(id);
  res.status(201).json({ token: sign(u), user: publicUser(u) });
});

app.post("/api/login", (req, res) => {
  const u = q.byEmail.get(str(req.body.email, 120).toLowerCase());
  if (!u || !bcrypt.compareSync(String(req.body.password || ""), u.pw_hash)) return bad(res, "Wrong email or password.", 401);
  res.json({ token: sign(u), user: publicUser(u) });
});

// ---------- current user + learning state ----------
app.get("/api/me", auth, (req, res) => {
  const id = req.user.id;
  const progress = {}, quiz = {};
  db.prepare("SELECT topic_key FROM progress WHERE user_id=?").all(id).forEach(r => progress[r.topic_key] = true);
  db.prepare("SELECT skill,score FROM quiz WHERE user_id=?").all(id).forEach(r => quiz[r.skill] = r.score);
  const wish = db.prepare("SELECT book_id FROM wishlist WHERE user_id=?").all(id).map(r => r.book_id);
  res.json({ user: publicUser(req.user), progress, quiz, wish, skill: req.user.skill });
});

app.put("/api/me", auth, (req, res) => {
  const name = str(req.body.name, 60);
  if (!name) return bad(res, "Enter a name.");
  db.prepare("UPDATE users SET name=? WHERE id=?").run(name, req.user.id);
  res.json({ ok: true });
});

app.put("/api/password", auth, (req, res) => {
  if (!bcrypt.compareSync(String(req.body.current || ""), req.user.pw_hash)) return bad(res, "Current password is wrong.");
  const pw = String(req.body.password || "");
  if (pw.length < 4) return bad(res, "New password needs at least 4 characters.");
  db.prepare("UPDATE users SET pw_hash=? WHERE id=?").run(bcrypt.hashSync(pw, 10), req.user.id);
  res.json({ ok: true });
});

app.delete("/api/me", auth, (req, res) => {
  db.prepare("DELETE FROM users WHERE id=?").run(req.user.id); // cascades to all user data
  res.json({ ok: true });
});

app.put("/api/skill", auth, (req, res) => {
  db.prepare("UPDATE users SET skill=? WHERE id=?").run(str(req.body.skill, 40), req.user.id);
  res.json({ ok: true });
});

// ---------- progress, quizzes, wishlist ----------
app.post("/api/progress", auth, (req, res) => {
  const key = str(req.body.key, 80);
  if (!key) return bad(res, "Missing topic.");
  if (req.body.done) db.prepare("INSERT OR IGNORE INTO progress VALUES(?,?)").run(req.user.id, key);
  else db.prepare("DELETE FROM progress WHERE user_id=? AND topic_key=?").run(req.user.id, key);
  res.json({ ok: true });
});

app.delete("/api/progress", auth, (req, res) => {
  db.prepare("DELETE FROM progress WHERE user_id=?").run(req.user.id);
  db.prepare("DELETE FROM quiz WHERE user_id=?").run(req.user.id);
  res.json({ ok: true });
});

app.post("/api/quiz", auth, (req, res) => {
  const skill = str(req.body.skill, 40), score = Number(req.body.score);
  if (!skill || !Number.isInteger(score) || score < 0 || score > 50) return bad(res, "Invalid quiz result.");
  db.prepare("INSERT INTO quiz VALUES(?,?,?) ON CONFLICT(user_id,skill) DO UPDATE SET score=excluded.score").run(req.user.id, skill, score);
  res.json({ ok: true });
});

app.post("/api/wishlist", auth, (req, res) => {
  const book = Number(req.body.book);
  if (!Number.isInteger(book)) return bad(res, "Invalid book.");
  if (req.body.on) db.prepare("INSERT OR IGNORE INTO wishlist VALUES(?,?)").run(req.user.id, book);
  else db.prepare("DELETE FROM wishlist WHERE user_id=? AND book_id=?").run(req.user.id, book);
  res.json({ ok: true });
});

app.post("/api/import", auth, (req, res) => {
  const { progress, quiz, wish } = req.body, id = req.user.id;
  if (!progress || !quiz || !Array.isArray(wish)) return bad(res, "Invalid backup file.");
  db.transaction(() => {
    db.prepare("DELETE FROM progress WHERE user_id=?").run(id);
    db.prepare("DELETE FROM quiz WHERE user_id=?").run(id);
    db.prepare("DELETE FROM wishlist WHERE user_id=?").run(id);
    Object.keys(progress).filter(k => progress[k]).slice(0, 200).forEach(k => db.prepare("INSERT OR IGNORE INTO progress VALUES(?,?)").run(id, str(k, 80)));
    Object.entries(quiz).slice(0, 50).forEach(([s, v]) => Number.isInteger(v) && db.prepare("INSERT OR REPLACE INTO quiz VALUES(?,?,?)").run(id, str(s, 40), v));
    wish.filter(Number.isInteger).slice(0, 200).forEach(b => db.prepare("INSERT OR IGNORE INTO wishlist VALUES(?,?)").run(id, b));
  })();
  res.json({ ok: true });
});

// ---------- book reviews (shared by all students) ----------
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

app.get("/api/health", (req, res) => res.json({ ok: true }));
app.use("/api", (req, res) => bad(res, "Not found.", 404));

// ---------- serve the website (so http://localhost:3000 works) ----------
app.use("/css", express.static(path.join(ROOT, "css")));
app.use("/js", express.static(path.join(ROOT, "js")));
app.get("/", (req, res) => res.sendFile(path.join(ROOT, "index.html")));

app.listen(PORT, () => console.log(`SkillBridge running at http://localhost:${PORT}`));

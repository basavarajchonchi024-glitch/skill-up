// Member 2: skill selection and topic progress  (/api/skill, /api/progress)
module.exports = function (app, { db, auth, str, bad }) {
  app.put("/api/skill", auth, (req, res) => {
    db.prepare("UPDATE users SET skill=? WHERE id=?").run(str(req.body.skill, 40), req.user.id);
    res.json({ ok: true });
  });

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
};

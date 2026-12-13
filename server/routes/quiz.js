// Member 3: saving quiz scores  (/api/quiz)
module.exports = function (app, { db, auth, str, bad }) {
  app.post("/api/quiz", auth, (req, res) => {
    const skill = str(req.body.skill, 40), score = Number(req.body.score);
    if (!skill || !Number.isInteger(score) || score < 0 || score > 50) return bad(res, "Invalid quiz result.");
    db.prepare("INSERT INTO quiz VALUES(?,?,?) ON CONFLICT(user_id,skill) DO UPDATE SET score=excluded.score").run(req.user.id, skill, score);
    res.json({ ok: true });
  });
};

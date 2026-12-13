# Member 2 - Skills, Roadmap, Progress, Dashboard

Branch: `feature/skills-progress`   (never push straight to `main`)

## Your files (only edit these)
| File | What it holds |
|---|---|
| `js/skills.js` | Dashboard, Skills, Roadmap and Progress pages, plus `pick()` and `toggle()` |
| `server/routes/skills.js` | `PUT /api/skill`, `POST /api/progress`, `DELETE /api/progress` |
| `js/data.js` | Only the `topics` and `res` lists inside `SKILLS` (the `quiz` lists belong to Member 3) |

## Not yours (ask the owner)
`js/app.js` (shared helpers), `css/style.css` (Member 5), `js/api.js` and `js/profile.js` (Member 1), quizzes (Member 3).

## Ideas to build
- Dashboard: recent activity, "continue where you left off"
- Roadmap: more topics per skill, estimated time per topic, a progress bar per skill
- Progress: per-skill percentage bars, a "level" badge
- Server: validate that `key` looks like `Skill:number`

## Git steps
```bash
git clone <repo-url> && cd SkillBridge
git checkout -b feature/skills-progress
cd server && npm install && npm start     # open http://localhost:3000
# ...edit your files...
git add js/skills.js server/routes/skills.js js/data.js
git commit -m "Add progress bars to roadmap"
git pull origin main                      # always pull before you push
git push -u origin feature/skills-progress
```
Then open a Pull Request on GitHub for Member 1 to review.

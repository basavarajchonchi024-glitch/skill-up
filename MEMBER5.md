# Member 5 - Internships, Resources, Look and Feel, Dark Mode, Saved Internships

Branch: `feature/internships-ui`   (never push straight to `main`)

## Your files (only edit these)
| File | What it holds |
|---|---|
| `js/internships.js` | Internships page, Learning Resources page, `intList()` |
| `js/interndata.js` | The internship list |
| `js/effects.js` | Floating emojis, background, count-up numbers, confetti (`bgObjects`, `floaters`, `animate`, `burst`) |
| `js/theme.js` | NEW: dark mode button (top right), remembers the choice |
| `js/savedinterns.js` | NEW: Saved Internships page, bookmark internships with a star |
| `css/style.css` | ALL styles. You are the only person who edits this file. |

## Not yours (ask the owner)
`js/app.js` (shared helpers), `js/api.js` and `js/profile.js` (Member 1), `js/skills.js` and `js/data.js` (Member 2), `js/quiz.js` (Member 3), the Book Revive files (Member 4).

## Style requests from teammates
Teammates must NOT edit `css/style.css`. If they need a new style they tell you, and you add it. Agree class names with them first (for example `.book-card`, `.quiz-option`).

## Ideas to build
- Dark mode: fix any page that still looks wrong in dark (check every page)
- Saved Internships: add a notes field or an "applied" tick
- Internships: filter by skill and by location, "apply" link button, search box
- Resources: icons for Video / Docs / Course, open links in a new tab
- Look and feel: dark mode toggle, mobile layout (phone width), better buttons and cards
- Effects: respect "reduce motion", lighter animations on slow phones

## Git steps
```bash
git clone https://github.com/basavarajchonchi024-glitch/skill-up.git
cd skill-up
git checkout -b feature/internships-ui
cd server && npm install && npm start     # open http://localhost:3000
# ...edit your files...
git add js/internships.js js/interndata.js js/effects.js js/theme.js js/savedinterns.js css/style.css
git commit -m "Add internship filters"
git pull origin main                      # always pull before you push
git push -u origin feature/internships-ui
```
Then open a Pull Request on GitHub for Member 1 to review.

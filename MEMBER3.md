# Member 3 - Quizzes, Code Playground, Certificates

Branch: `feature/quiz-certificate`   (never push straight to `main`)

## Your files (only edit these)
| File | What it holds |
|---|---|
| `js/quiz.js` | Quiz page, Code Playground page, `grade()` and `run()` |
| `js/certificate.js` | Certificates page and the PNG certificate generator |
| `server/routes/quiz.js` | `POST /api/quiz` (saves a quiz score) |
| `js/data.js` | Only the `quiz` lists inside `SKILLS` (topics and resources belong to Member 2) |

## Not yours (ask the owner)
`js/app.js` (shared helpers), `css/style.css` (Member 5), `js/api.js` (Member 1), `js/skills.js` (Member 2).

## Ideas to build
- More quiz questions per skill (10 per skill), shuffle question order
- Timer per quiz, and show correct answers after submit
- Playground: save code snippets, a "clear" button, example programs
- Certificate: add a certificate ID and the student's level
- Server: reject scores higher than the number of questions

## Git steps
```bash
git clone https://github.com/basavarajchonchi024-glitch/skill-up.git
cd skill-up
git checkout -b feature/quiz-certificate
cd server && npm install && npm start     # open http://localhost:3000
# ...edit your files...
git add js/quiz.js js/certificate.js server/routes/quiz.js js/data.js
git commit -m "Add more quiz questions"
git pull origin main                      # always pull before you push
git push -u origin feature/quiz-certificate
```
Then open a Pull Request on GitHub for Member 1 to review.

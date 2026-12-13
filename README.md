# SkillBridge – Student Learning and Book Review Platform

Community/Societal Project, Dept. of Computer Science and Design,
Alva's Institute of Engineering and Technology, Moodbidri (VTU, Belagavi), 2026–27.

**Team:** Manikanta N (4AL25CG009), Bhimashankar (4AL25CG005), Basavaraj (4AL25CG002), Darshan (4AL25CG006)

## Features
- Student registration and login (passwords hashed with bcrypt, sessions use JWT)
- Skill selection (Java, Python, C, Web Development, Database Management), remembered per user
- Learning roadmaps with progress tracking
- Learning resources, quizzes (with retake) and a JavaScript code playground
- Book Revive: search books, rate and review them (reviews shared by all students), wishlist
- Internship discovery
- Profile page: edit name, change password, export/import backup, reset progress, delete account
- Certificates: finish a roadmap and pass its quiz to download a PNG certificate

## Tech
- **Frontend:** HTML, CSS, vanilla JavaScript
- **Backend:** Node.js, Express, SQLite (better-sqlite3), bcryptjs, jsonwebtoken

## How to run
Install Node.js 18+ from nodejs.org, then:
```bash
cd server
npm install
npm start
```
Open **http://localhost:3000** in your browser. The database file `server/skillbridge.db` is created automatically.

Optional: set a secret before deploying: `JWT_SECRET=your-long-random-text npm start`

## Project structure
```
SkillBridge/
├── index.html            page shell
├── css/style.css         styles and animations
├── js/data.js            skills, quizzes, books, internships
├── js/app.js             navigation, main pages, actions
├── js/profile.js         profile page
├── js/certificate.js     certificate unlock + generator
├── js/api.js             talks to the backend (login, sync)
└── server/
    ├── server.js         Express REST API + serves the website
    ├── db.js             SQLite tables
    └── package.json
```

## REST API (all except register/login need `Authorization: Bearer <token>`)
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/register, /api/login | create account, log in |
| GET / PUT / DELETE | /api/me | load state, rename, delete account |
| PUT | /api/password | change password |
| PUT | /api/skill | save selected skill |
| POST / DELETE | /api/progress | tick a topic / reset progress |
| POST | /api/quiz | save quiz score |
| POST | /api/wishlist | add or remove a book |
| GET / POST | /api/reviews | list / add book reviews |
| POST | /api/import | restore a backup |

## Git
`node_modules/` and `*.db` are in `.gitignore`, so teammates run `npm install` after cloning.

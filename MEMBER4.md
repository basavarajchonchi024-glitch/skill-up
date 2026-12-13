# Member 4 - Book Revive (books, reviews, wishlist, top rated, my reviews)

Branch: `feature/book-revive`   (never push straight to `main`)

## Your files (only edit these)
| File | What it holds |
|---|---|
| `js/books.js` | Book Revive page, book details page, Wishlist page, `bookCards`, `openBook`, `filt`, `wish`, `review`, rating helpers |
| `js/bookdata.js` | The list of books |
| `js/toprated.js` | NEW page: Top Rated Books (books ranked by average rating) |
| `js/myreviews.js` | NEW page: My Reviews (all reviews written by the logged-in student) |
| `server/routes/books.js` | `POST /api/wishlist`, `GET /api/reviews`, `POST /api/reviews` |

## Not yours (ask the owner)
`js/app.js` (shared helpers), `css/style.css` (Member 5, ask them for new styles), `js/api.js` (Member 1), `js/skills.js` (Member 2), `js/quiz.js` (Member 3).

## Ideas to build
- More books (10+) with categories, filter by category and sort by rating
- Show average rating and number of reviews on every book card
- Edit or delete your own review
- Wishlist: remove button on the wishlist page
- Top Rated: filter by category, show only books with 3+ reviews
- My Reviews: add Edit and Delete buttons (needs new routes in `server/routes/books.js`)
- Server: stop a student posting more than one review per book

## Git steps
```bash
git clone https://github.com/basavarajchonchi024-glitch/skill-up.git
cd skill-up
git checkout -b feature/book-revive
cd server && npm install && npm start     # open http://localhost:3000
# ...edit your files...
git add js/books.js js/bookdata.js js/toprated.js js/myreviews.js server/routes/books.js
git commit -m "Add category filter for books"
git pull origin main                      # always pull before you push
git push -u origin feature/book-revive
```
Then open a Pull Request on GitHub for Member 1 to review.

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory data store (resets when the server restarts)
let books = [
  { id: 1, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", year: 1999 },
  { id: 2, title: "The Guide", author: "R. K. Narayan", year: 1958 },
];
let nextId = 3;

// Checks the request body. Returns an error message, or null if the body is valid.
function validate(body, { partial = false } = {}) {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return "Request body must be a JSON object.";
  }
  const { title, author, year } = body;
  if (!partial || title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") return "title is required and must be a non-empty string.";
  }
  if (!partial || author !== undefined) {
    if (typeof author !== "string" || author.trim() === "") return "author is required and must be a non-empty string.";
  }
  if (year !== undefined && (!Number.isInteger(year) || year < 0 || year > 2100)) {
    return "year must be a whole number between 0 and 2100.";
  }
  return null;
}

function findBook(req) {
  const id = Number(req.params.id);
  return books.find((b) => b.id === id);
}

app.get("/", (req, res) => {
  res.json({
    name: "Books API",
    endpoints: ["GET /books", "GET /books/:id", "POST /books", "PUT /books/:id", "DELETE /books/:id"],
  });
});

// READ all
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// READ one
app.get("/books/:id", (req, res) => {
  const book = findBook(req);
  if (!book) return res.status(404).json({ error: "Book not found." });
  res.status(200).json(book);
});

// CREATE
app.post("/books", (req, res) => {
  const problem = validate(req.body);
  if (problem) return res.status(400).json({ error: problem });
  const { title, author, year } = req.body;
  const book = { id: nextId++, title: title.trim(), author: author.trim(), year };
  books.push(book);
  res.status(201).location(`/books/${book.id}`).json(book);
});

// UPDATE (replace the book's fields)
app.put("/books/:id", (req, res) => {
  const book = findBook(req);
  if (!book) return res.status(404).json({ error: "Book not found." });
  const problem = validate(req.body);
  if (problem) return res.status(400).json({ error: problem });
  const { title, author, year } = req.body;
  book.title = title.trim();
  book.author = author.trim();
  book.year = year;
  res.status(200).json(book);
});

// DELETE
app.delete("/books/:id", (req, res) => {
  const book = findBook(req);
  if (!book) return res.status(404).json({ error: "Book not found." });
  books = books.filter((b) => b.id !== book.id);
  res.status(204).send();
});

// Unknown route
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// Bad JSON and other errors
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body." });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

if (require.main === module) {
  app.listen(PORT, () => console.log(`Books API running at http://localhost:${PORT}`));
}

module.exports = app;

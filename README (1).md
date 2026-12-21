# Books API: REST API with Express

Task 02 of the UpStartInterns Full Stack Development track. A small REST API with the four standard operations (GET, POST, PUT, DELETE) over one resource: **books**.

## How to run
Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
git clone https://github.com/puvivendhana-max/books-api.git
cd books-api
npm install
npm start
```

The server starts at `http://localhost:3000`. To use another port: `PORT=4000 npm start`.

## Endpoints

| Method | Path | What it does | Success | Errors |
|--------|------|--------------|---------|--------|
| GET | `/books` | List all books | 200 | |
| GET | `/books/:id` | Get one book | 200 | 404 if not found |
| POST | `/books` | Create a book | 201 | 400 if the body is invalid |
| PUT | `/books/:id` | Update a book | 200 | 400 invalid body, 404 not found |
| DELETE | `/books/:id` | Delete a book | 204 (no body) | 404 if not found |

A book looks like this:

```json
{ "id": 1, "title": "Wings of Fire", "author": "A. P. J. Abdul Kalam", "year": 1999 }
```

`title` and `author` are required text. `year` is optional and must be a whole number.

All errors come back as JSON, for example `{ "error": "Book not found." }`. Unknown routes return 404 and malformed JSON returns 400.

## Try it with curl

```bash
# List all
curl -i http://localhost:3000/books

# Get one
curl -i http://localhost:3000/books/1

# Create
curl -i -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Malgudi Days","author":"R. K. Narayan","year":1943}'

# Update
curl -i -X PUT http://localhost:3000/books/3 \
  -H "Content-Type: application/json" \
  -d '{"title":"Malgudi Days","author":"R. K. Narayan","year":1982}'

# Delete
curl -i -X DELETE http://localhost:3000/books/3

# Missing record (returns 404)
curl -i http://localhost:3000/books/99
```

In Postman, set the method and URL, choose **Body > raw > JSON** for POST and PUT, and send.

## Decisions I made
- **In-memory storage:** the brief asks for one resource and the four operations, so data lives in an array and resets when the server restarts. A database would be the next step.
- **Status codes:** 201 for create, 204 for delete, 400 for bad input, 404 for a missing book, as the brief requires.
- **Validation:** the server checks the body before saving, so bad data never gets stored.
- **PUT replaces the book's fields**, so `title` and `author` must be sent every time.
- **IDs** are numbers assigned by the server and are never reused while it is running.

## Files
- `server.js`: the whole API
- `package.json`: dependencies and the `start` script

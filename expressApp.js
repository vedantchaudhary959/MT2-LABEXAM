import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const movies = [
  { id: 1, title: "Space Voyager", language: "English", genre: "Sci-Fi", ticketPrice: 250, seatsAvailable: 40 },
  { id: 2, title: "Dil Ka Safar", language: "Hindi", genre: "Romance", ticketPrice: 200, seatsAvailable: 0 },
  { id: 3, title: "Laugh Riot", language: "Hindi", genre: "Comedy", ticketPrice: 180, seatsAvailable: 25 },
];

const fields = ["id", "title", "language", "genre", "ticketPrice", "seatsAvailable"];

const findIndexById = (id) => movies.findIndex((movie) => movie.id === Number(id));

const isMissing = (value) => value === undefined || value === null || value === "";

// Returns an error message for the first invalid value, or null if all are valid
const validate = ({ id, ticketPrice, seatsAvailable }) => {
  if (id !== undefined && !(Number.isInteger(id) && id > 0)) {
    return "id must be a positive integer";
  }
  if (ticketPrice !== undefined && !(typeof ticketPrice === "number" && ticketPrice > 0)) {
    return "ticketPrice must be a positive number";
  }
  if (seatsAvailable !== undefined && !(Number.isInteger(seatsAvailable) && seatsAvailable >= 0)) {
    return "seatsAvailable must be 0 or a positive integer";
  }
  return null;
};

// Q1: HTML responses
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to Star Cinema</h1><p>Book your favourite shows with us.</p>");
});

app.get("/contact", (req, res) => {
  res.status(200).send(`
    <h1>Star Cinema</h1>
    <p>Address: 12 MG Road, Ghaziabad</p>
    <h2>Show Timings</h2>
    <ul>
      <li>10:00 AM</li>
      <li>1:30 PM</li>
      <li>5:00 PM</li>
      <li>8:30 PM</li>
    </ul>
  `);
});

// Q2: JSON responses
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

// Must come before /movies/:id
app.get("/movies/available", (req, res) => {
  res.status(200).json(movies.filter((movie) => movie.seatsAvailable > 0));
});

app.get("/movies/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }
  res.status(200).json(movies[index]);
});

// Q3: Add, update and delete
app.post("/movies", (req, res) => {
  const body = req.body ?? {};

  const missing = fields.filter((field) => isMissing(body[field]));
  if (missing.length > 0) {
    return res.status(400).json({ message: `Missing fields: ${missing.join(", ")}` });
  }

  const error = validate(body);
  if (error) {
    return res.status(400).json({ message: error });
  }

  if (findIndexById(body.id) !== -1) {
    return res.status(409).json({ message: "Movie with this id already exists" });
  }

  const { id, title, language, genre, ticketPrice, seatsAvailable } = body;
  const movie = { id, title, language, genre, ticketPrice, seatsAvailable };
  movies.push(movie);
  res.status(201).json({ message: "Movie added successfully", movie });
});

app.put("/movies/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }

  // Accept only known fields; the id cannot be changed
  const updates = Object.fromEntries(
    Object.entries(req.body ?? {}).filter(([key]) => key !== "id" && fields.includes(key))
  );

  if (Object.values(updates).some(isMissing)) {
    return res.status(400).json({ message: "Fields cannot be empty" });
  }

  const error = validate(updates);
  if (error) {
    return res.status(400).json({ message: error });
  }

  movies[index] = { ...movies[index], ...updates };
  res.status(200).json({ message: "Movie updated successfully", movie: movies[index] });
});

app.delete("/movies/:id", (req, res) => {
  const index = findIndexById(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Movie not found" });
  }
  const [movie] = movies.splice(index, 1);
  res.status(200).json({ message: "Movie deleted successfully", movie });
});

// Q4: Unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Q4: Error-handling middleware
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});

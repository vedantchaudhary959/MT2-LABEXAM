
import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initial movie data
let movies = [
    {
        id: 1,
        title: "Space Voyager",
        language: "English",
        genre: "Sci-Fi",
        ticketPrice: 250,
        seatsAvailable: 40
    },
    {
        id: 2,
        title: "Dil Ka Safar",
        language: "Hindi",
        genre: "Romance",
        ticketPrice: 200,
        seatsAvailable: 0
    },
    {
        id: 3,
        title: "Laugh Riot",
        language: "Hindi",
        genre: "Comedy",
        ticketPrice: 180,
        seatsAvailable: 25
    }
];

// Q1: Welcome page
app.get("/", (req, res) => {
    res.status(200).send(`
        <h1>Welcome to Cinema Ticket Booking</h1>
        <p>Book your favourite movies here!</p>
    `);
});

// Q1: Contact page
app.get("/contact", (req, res) => {
    res.status(200).send(`
        <h1>Cinema Contact Details</h1>
        <p>Name: Cinema Hall</p>
        <p>Address: Delhi, India</p>
        <p>Show Timings: 10 AM, 2 PM, 6 PM, 9 PM</p>
    `);
});

// Q2: Get all movies
app.get("/movies", (req, res) => {
    res.status(200).json(movies);
});

// Q2: Get available movies
app.get("/movies/available", (req, res) => {
    const availableMovies = movies.filter(
        movie => movie.seatsAvailable > 0
    );

    res.status(200).json(availableMovies);
});

// Q2: Get movie by ID
app.get("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const movie = movies.find(movie => movie.id === id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(200).json(movie);
});

// Q3: Add a new movie
app.post("/movies", (req, res) => {
    const {
        id,
        title,
        language,
        genre,
        ticketPrice,
        seatsAvailable
    } = req.body;

    if (
        id === undefined ||
        !title ||
        !language ||
        !genre ||
        ticketPrice === undefined ||
        seatsAvailable === undefined
    ) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (
        !Number.isInteger(id) ||
        typeof ticketPrice !== "number" ||
        !Number.isFinite(ticketPrice) ||
        ticketPrice <= 0 ||
        !Number.isInteger(seatsAvailable) ||
        seatsAvailable < 0
    ) {
        return res.status(400).json({
            message: "Invalid movie data"
        });
    }

    if (movies.some(movie => movie.id === id)) {
        return res.status(409).json({
            message: "Movie ID already exists"
        });
    }

    const newMovie = {
        id,
        title,
        language,
        genre,
        ticketPrice,
        seatsAvailable
    };

    movies.push(newMovie);

    res.status(201).json({
        message: "Movie added successfully",
        movie: newMovie
    });
});

// Q3: Update movie
app.put("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = movies.findIndex(
        movie => movie.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const { id: ignoredId, ...updates } = req.body;

    const allowedFields = [
        "title",
        "language",
        "genre",
        "ticketPrice",
        "seatsAvailable"
    ];

    if (
        Object.keys(updates).length === 0 ||
        Object.keys(updates).some(
            field => !allowedFields.includes(field)
        )
    ) {
        return res.status(400).json({
            message: "Invalid update fields"
        });
    }

    if (
        updates.ticketPrice !== undefined &&
        (typeof updates.ticketPrice !== "number" ||
         !Number.isFinite(updates.ticketPrice) ||
         updates.ticketPrice <= 0)
    ) {
        return res.status(400).json({
            message: "Invalid ticket price"
        });
    }

    if (
        updates.seatsAvailable !== undefined &&
        (!Number.isInteger(updates.seatsAvailable) ||
         updates.seatsAvailable < 0)
    ) {
        return res.status(400).json({
            message: "Invalid available seats"
        });
    }

    for (const field of ["title", "language", "genre"]) {
        if (
            updates[field] !== undefined &&
            (typeof updates[field] !== "string" ||
             !updates[field].trim())
        ) {
            return res.status(400).json({
                message: `Invalid ${field}`
            });
        }
    }

    movies[index] = {
        ...movies[index],
        ...updates,
        id: movies[index].id
    };

    res.status(200).json({
        message: "Movie updated successfully",
        movie: movies[index]
    });
});

// Q3: Delete movie
app.delete("/movies/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = movies.findIndex(
        movie => movie.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const deletedMovie = movies.splice(index, 1)[0];

    res.status(200).json({
        message: "Movie deleted successfully",
        movie: deletedMovie
    });
});

// Q4: Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Q4: Error handling middleware
app.use((err, req, res, next) => {
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(
        `Express Server running at http://localhost:${PORT}`
    );
});

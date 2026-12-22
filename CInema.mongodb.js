
use cinemaDB

// Initial movie records
db.movies.insertMany([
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
    },
    {
        id: 4,
        title: "Dark Alley",
        language: "English",
        genre: "Thriller",
        ticketPrice: 220,
        seatsAvailable: 10
    },
    {
        id: 5,
        title: "Gaon Ki Kahani",
        language: "Hindi",
        genre: "Drama",
        ticketPrice: 150,
        seatsAvailable: 30
    },
    {
        id: 6,
        title: "Jungle Quest",
        language: "English",
        genre: "Adventure",
        ticketPrice: 230,
        seatsAvailable: 0
    }
]);

// Q5: Insert new Hindi Sci-Fi movie
db.movies.insertOne({
    id: 7,
    title: "Time Loop",
    language: "Hindi",
    genre: "Sci-Fi",
    ticketPrice: 210,
    seatsAvailable: 35
});

// Display Hindi movies
db.movies.find({
    language: "Hindi"
});

// Q6: Find movies between ticket prices 180 and 230
db.movies.find(
    {
        ticketPrice: {
            $gte: 180,
            $lte: 230
        }
    },
    {
        _id: 0,
        title: 1,
        ticketPrice: 1
    }
);

// Q7: Find Comedy and Drama movies
db.movies.find({
    genre: {
        $in: ["Comedy", "Drama"]
    },
    seatsAvailable: {
        $gt: 20
    }
}).sort({
    title: 1
});

// Q8: Increase English movie prices by 20
db.movies.updateMany(
    {
        language: "English"
    },
    {
        $inc: {
            ticketPrice: 20
        }
    }
);

// Add blockbuster tag without duplicates
db.movies.updateOne(
    {
        id: 1
    },
    {
        $addToSet: {
            tags: "blockbuster"
        }
    }
);

// Q9: Bulk write operations
db.movies.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                title: "Final Destination",
                language: "English",
                genre: "Thriller",
                ticketPrice: 240,
                seatsAvailable: 20
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 3
            },
            update: {
                $inc: {
                    seatsAvailable: -2
                }
            }
        }
    },
    {
        updateOne: {
            filter: {
                id: 25
            },
            update: {
                $set: {
                    ticketPrice: 260
                }
            },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: {
                seatsAvailable: 0
            }
        }
    }
]);

// Display final movie records
db.movies.find();

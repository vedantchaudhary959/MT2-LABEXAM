# MT2-LABEXAM: Cinema Ticket Booking Application

Part A is an Express.js REST API (data kept in an array). Part B is a set of MongoDB queries.

## Run Part A
```
npm install
node expressApp.js
```
The server runs at http://localhost:3000

## Endpoints
| Method | URL | Description | Status codes |
|---|---|---|---|
| GET | / | Welcome page (HTML) | 200 |
| GET | /contact | Cinema details (HTML) | 200 |
| GET | /movies | All movies | 200 |
| GET | /movies/available | Movies with seats left | 200 |
| GET | /movies/:id | One movie | 200, 404 |
| POST | /movies | Add a movie | 201, 400, 409 |
| PUT | /movies/:id | Update a movie | 200, 400, 404 |
| DELETE | /movies/:id | Delete a movie | 200, 404 |

Unknown routes return 404, invalid JSON returns 400, other server errors return 500.

## Run Part B
Start MongoDB, open `mongosh`, and run the statements in `cinema.mongodb.js` one by one.
Run the setup only once.

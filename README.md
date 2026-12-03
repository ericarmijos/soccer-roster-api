# Soccer Roster API

**CSI 345 Web Software Development — Class Project 2 (Individual Backend / REST Project)**
Eric Armijos · Fall 2026

## Description

The Soccer Roster API is a backend for managing a soccer team's roster. Coaches or team staff can add players, view the whole roster or a single player, update a player's details and stats, and remove players. The roster can also be filtered by position and sorted by goals or assists, so questions like "who are our forwards?" or "who leads the team in assists?" take a single request.

All data is stored in a SQLite database, so it stays saved when the server restarts. The sample data is fictional.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js (v24+) | JavaScript runtime for the server |
| Express 5 | Routing, middleware, and request/response handling |
| SQLite (`node:sqlite`, built into Node) | Persistent database storage |
| nodemon | Restarts the server automatically during development |
| Thunder Client | Testing the API requests |

## Database Used

**SQLite**, through Node's built-in `node:sqlite` module (`DatabaseSync`). The database file is `config/players.db`. It's created automatically the first time the server starts, so no separate database setup is needed.

When the `players` table is empty, the server adds 8 sample players so the API has data to work with right away.

## Database Structure / Main Data Model

**Table: `players`**

| Column | Data Type | Constraint | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY | Unique ID, assigned automatically |
| `name` | TEXT | NOT NULL | Player's full name |
| `position` | TEXT | NOT NULL | Goalkeeper, Defender, Midfielder, or Forward |
| `jersey_number` | INTEGER | NOT NULL | Shirt number, 1–99 |
| `nationality` | TEXT | NOT NULL | Player's country |
| `goals` | INTEGER | NOT NULL, DEFAULT 0 | Goals scored this season |
| `assists` | INTEGER | NOT NULL, DEFAULT 0 | Assists this season |

Example record:

```json
{
  "id": 1,
  "name": "Mateo Rivera",
  "position": "Forward",
  "jersey_number": 9,
  "nationality": "Ecuador",
  "goals": 14,
  "assists": 5
}
```

## Project Structure

```
soccer-roster-api/
├── app.js                          # Entry point: registers middleware and routes, starts the server
├── package.json
├── config/
│   └── dbConnect.js                # Opens the SQLite database, creates the table, adds sample data
├── models/
│   └── playerModel.js              # All SQL queries (SELECT, INSERT, UPDATE, DELETE)
├── controllers/
│   └── playerController.js         # Handler functions: call the model, send the response
├── routes/
│   └── playerRoutes.js             # Maps each method + path to its middleware and controller
├── middleware/
│   ├── logger.js                   # Prints the method and URL of every request
│   ├── validators.js               # Checks IDs, request bodies, and query parameters
│   └── errorHandlers.js            # 404 for unknown routes, 400 for bad JSON, 500 for server errors
└── thunder-client/
    └── soccer-roster-api.postman_collection.json   # Saved test requests
```

**How a request flows through the app:**

```
Request → app.js (logger, express.json) → playerRoutes.js → validators.js
        → playerController.js → playerModel.js → SQLite → JSON response
```

Each layer has one job. Routes decide which code runs, validators reject bad input before it reaches the database, controllers decide the response and status code, and the model is the only file that writes SQL.

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/players` | Get all players | 200 |
| GET | `/api/players?position=Forward` | Get players at one position | 200 |
| GET | `/api/players?sort=goals` | Get players sorted by goals (highest first) | 200 |
| GET | `/api/players/:id` | Get one player | 200 |
| POST | `/api/players` | Create a player | 201 |
| PUT | `/api/players/:id` | Update a player | 200 |
| DELETE | `/api/players/:id` | Delete a player | 204 |

### Additional feature: filtering and sorting with query parameters

`GET /api/players` accepts two optional query parameters, which can be combined:

| Parameter | Allowed values | Example |
|---|---|---|
| `position` | `Goalkeeper`, `Defender`, `Midfielder`, `Forward` | `/api/players?position=Defender` |
| `sort` | `goals`, `assists` (highest first) | `/api/players?position=Midfielder&sort=assists` |

Any other value returns `400 Bad Request` with a message listing the allowed values.

### Request body (POST and PUT)

```json
{
  "name": "Eric Armijos",
  "position": "Forward",
  "jersey_number": 17,
  "nationality": "Ecuador",
  "goals": 3,
  "assists": 6
}
```

- **Required:** `name`, `position`, `jersey_number`, `nationality`
- **Optional:** `goals`, `assists` (default to 0)
- PUT replaces the player's full record, so it uses the same rules as POST.

### Validation and error responses

Errors always come back as JSON in the form `{ "error": "message" }`.

| Situation | Example | Status |
|---|---|---|
| Missing required field | POST with `{}` | 400 Bad Request |
| Invalid position | `"position": "Striker"` | 400 Bad Request |
| Jersey number out of range | `"jersey_number": 150` | 400 Bad Request |
| Negative goals or assists | `"goals": -2` | 400 Bad Request |
| Blank name or nationality | `"name": "   "` | 400 Bad Request |
| Invalid ID | `GET /api/players/abc` | 400 Bad Request |
| Malformed JSON body | `{"name": "Eric",` | 400 Bad Request |
| Invalid query value | `?sort=name` | 400 Bad Request |
| Player doesn't exist | `GET /api/players/999` | 404 Not Found |
| Unknown route | `GET /api/teams` | 404 Not Found |
| Database or server error | Table missing, SQL failure | 500 Internal Server Error |

## Running the Project

**Requirements:** Node.js version 24 or later (check with `node -v`).

1. Clone the repository and open the folder:
   ```bash
   git clone https://github.com/ericarmijos/soccer-roster-api.git
   cd soccer-roster-api
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the server from the project folder:
   ```bash
   npm run dev
   ```
   (or `npm start` to run without nodemon)
4. The terminal shows `Server running at port 3000`. The database file `config/players.db` is created on the first run.

Node may print an `ExperimentalWarning` about SQLite when the server starts. That's expected for the built-in SQLite module and doesn't affect anything.

To reset the data to the 8 sample players, stop the server, delete `config/players.db`, and start it again.

## Testing the API

The API was tested with **Thunder Client** in VS Code.

**Option 1: import the saved requests.** In Thunder Client, open **Collections → Import**, choose `thunder-client/soccer-roster-api.postman_collection.json`, and run the requests in order. The same file also imports into Postman.

**Option 2: create the requests by hand.** For POST and PUT, open the **Body** tab, choose **JSON**, and paste a request body like the one above.

### Test plan and results

All of these were run and returned the expected status:

| # | Request | Expected result |
|---|---|---|
| 1 | `GET /api/players` | 200, list of all players |
| 2 | `GET /api/players/1` | 200, Mateo Rivera |
| 3 | `GET /api/players?position=Forward` | 200, forwards only |
| 4 | `GET /api/players?sort=goals` | 200, highest scorer first |
| 5 | `POST /api/players` with a full body | 201, new player with its ID |
| 6 | `PUT /api/players/9` with updated stats | 200, updated player |
| 7 | `DELETE /api/players/9` | 204, no content |
| 8 | `GET /api/players/9` after the delete | 404, Player not found |
| 9 | `POST /api/players` with `{}` | 400, required fields message |
| 10 | `POST` with `"position": "Striker"` | 400, allowed positions listed |
| 11 | `GET /api/players/abc` | 400, invalid ID |
| 12 | `GET /api/players/999` | 404, Player not found |
| 13 | `GET /api/players?sort=name` | 400, allowed sort values listed |
| 14 | Restart the server, then `GET /api/players` | 200, earlier changes are still there |

## Challenges

- **Sorting safely.** SQL `?` placeholders only work for values, not column names, so `ORDER BY ?` doesn't sort by a column. I solved this by only accepting `goals` or `assists` in the validator before the value reaches the SQL string. Nothing else can get into the query, which also protects against SQL injection.
- **Where validation should live.** POST and PUT need exactly the same checks. Putting the checks in a `validatePlayer` middleware instead of repeating them in both controller functions kept the controllers short. It also means bad data is rejected before the database is touched.
- **Invalid IDs vs. missing players.** At first, `/api/players/abc` returned "Player not found", which is misleading because `abc` can never be a valid ID. A separate `validateId` middleware now returns 400 for IDs that aren't positive whole numbers, and 404 is only used when a valid ID has no matching player.
- **Broken JSON.** When a request body isn't valid JSON, `express.json()` throws before any route runs. The error-handling middleware catches that case and returns a clear 400 instead of a generic server error.

## Future Improvements

- Add a second resource, such as `matches`, linked to players so that goals are recorded per match.
- Add `PATCH` so a single field like `goals` can be updated without sending the whole record.
- Add search by name (`?name=Rivera`) and pagination for large rosters.
- Block two players from having the same jersey number (a `UNIQUE` constraint and a `409 Conflict` response).
- Build a simple frontend with EJS views (from Chapter 10) to manage the roster in the browser.
- Add user login (Chapter 12) so only coaches can create, edit, or delete players.

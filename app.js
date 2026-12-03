// Entry - app.js
const express = require("express");
const app = express();

const logger = require("./middleware/logger");
const { notFound, errorHandler } = require("./middleware/errorHandlers");
require("./config/dbConnect");

app.use(logger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.send("Soccer Roster API - try GET /api/players"));

app.use("/api/players", require("./routes/playerRoutes"));

app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => console.log("Server running at port 3000"));

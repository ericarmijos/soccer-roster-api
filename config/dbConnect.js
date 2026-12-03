const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("./config/players.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS players (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        position TEXT NOT NULL,
        jersey_number INTEGER NOT NULL,
        nationality TEXT NOT NULL,
        goals INTEGER NOT NULL DEFAULT 0,
        assists INTEGER NOT NULL DEFAULT 0
    )
`);

const samplePlayers = [
    { name: "Mateo Rivera", position: "Forward", jersey_number: 9, nationality: "Ecuador", goals: 14, assists: 5 },
    { name: "Liam Carter", position: "Midfielder", jersey_number: 8, nationality: "USA", goals: 6, assists: 11 },
    { name: "Diego Morales", position: "Defender", jersey_number: 4, nationality: "Colombia", goals: 2, assists: 3 },
    { name: "Noah Bennett", position: "Goalkeeper", jersey_number: 1, nationality: "England", goals: 0, assists: 0 },
    { name: "Lucas Ferreira", position: "Forward", jersey_number: 11, nationality: "Brazil", goals: 10, assists: 8 },
    { name: "Ethan Brooks", position: "Midfielder", jersey_number: 10, nationality: "USA", goals: 7, assists: 9 },
    { name: "Samuel Ortiz", position: "Defender", jersey_number: 5, nationality: "Mexico", goals: 1, assists: 2 },
    { name: "Owen Hughes", position: "Forward", jersey_number: 7, nationality: "Wales", goals: 12, assists: 4 }
];

const { count } = db.prepare("SELECT COUNT(*) AS count FROM players").get();

if (count === 0) {
    const insert = db.prepare(`
        INSERT INTO players (name, position, jersey_number, nationality, goals, assists)
        VALUES (?, ?, ?, ?, ?, ?)
    `);
    samplePlayers.forEach(({ name, position, jersey_number, nationality, goals, assists }) => {
        insert.run(name, position, jersey_number, nationality, goals, assists);
    });
}

module.exports = db;

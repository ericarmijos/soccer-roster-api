const db = require("../config/dbConnect");

function getAllPlayers(position, sort) {
    let sql = "SELECT * FROM players";
    if (position) sql += " WHERE position = ?";
    // sort can only be "goals" or "assists" (checked in validateQuery), so it is safe to put in the SQL
    sql += sort ? ` ORDER BY ${sort} DESC` : " ORDER BY id";

    const statement = db.prepare(sql);
    return position ? statement.all(position) : statement.all();
}

function getPlayerById(id) {
    return db.prepare("SELECT * FROM players WHERE id = ?").get(id);
}

function createPlayer(name, position, jerseyNumber, nationality, goals, assists) {
    const result = db.prepare(`
        INSERT INTO players (name, position, jersey_number, nationality, goals, assists)
        VALUES (?, ?, ?, ?, ?, ?)
    `).run(name, position, jerseyNumber, nationality, goals, assists);
    return result.lastInsertRowid;
}

function updatePlayerById(id, name, position, jerseyNumber, nationality, goals, assists) {
    const result = db.prepare(`
        UPDATE players
        SET name = ?, position = ?, jersey_number = ?, nationality = ?, goals = ?, assists = ?
        WHERE id = ?
    `).run(name, position, jerseyNumber, nationality, goals, assists, id);
    return result.changes > 0;
}

function deletePlayerById(id) {
    const result = db.prepare("DELETE FROM players WHERE id = ?").run(id);
    return result.changes > 0;
}

module.exports = { getAllPlayers, getPlayerById, createPlayer,
    updatePlayerById, deletePlayerById };

const Player = require("../models/playerModel");

function listPlayers(req, res) {
    const { position, sort } = req.query;
    return res.json(Player.getAllPlayers(position, sort));
}

function getPlayer(req, res) {
    const player = Player.getPlayerById(req.params.id);
    if (!player) return res.status(404).json({ error: "Player not found" });
    return res.json(player);
}

function addPlayer(req, res) {
    const { name, position, jersey_number, nationality, goals = 0, assists = 0 } = req.body;
    const id = Player.createPlayer(name, position, jersey_number, nationality, goals, assists);
    return res.status(201).json(Player.getPlayerById(id));
}

function updatePlayer(req, res) {
    const { name, position, jersey_number, nationality, goals = 0, assists = 0 } = req.body;
    const updated = Player.updatePlayerById(req.params.id, name, position, jersey_number, nationality, goals, assists);
    if (!updated) return res.status(404).json({ error: "Player not found" });
    return res.json(Player.getPlayerById(req.params.id));
}

function deletePlayer(req, res) {
    const deleted = Player.deletePlayerById(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Player not found" });
    return res.status(204).send();
}

module.exports = { listPlayers, getPlayer, addPlayer,
    updatePlayer, deletePlayer };

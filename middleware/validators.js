const POSITIONS = ["Goalkeeper", "Defender", "Midfielder", "Forward"];
const SORT_FIELDS = ["goals", "assists"];

function isWholeNumber(value, min, max) {
    return Number.isInteger(value) && value >= min && value <= max;
}

function validateId(req, res, next) {
    const id = Number(req.params.id);
    if (!isWholeNumber(id, 1, Number.MAX_SAFE_INTEGER)) {
        return res.status(400).json({ error: "ID must be a positive whole number" });
    }
    next();
}

function validatePlayer(req, res, next) {
    const { name, position, jersey_number, nationality, goals, assists } = req.body || {};

    if (!name || !position || jersey_number === undefined || !nationality) {
        return res.status(400).json({ error: "name, position, jersey_number, and nationality are required" });
    }
    if (typeof name !== "string" || typeof nationality !== "string" || !name.trim() || !nationality.trim()) {
        return res.status(400).json({ error: "name and nationality must be non-empty text" });
    }
    if (!POSITIONS.includes(position)) {
        return res.status(400).json({ error: `position must be one of: ${POSITIONS.join(", ")}` });
    }
    if (!isWholeNumber(jersey_number, 1, 99)) {
        return res.status(400).json({ error: "jersey_number must be a whole number from 1 to 99" });
    }
    if (goals !== undefined && !isWholeNumber(goals, 0, 1000)) {
        return res.status(400).json({ error: "goals must be a whole number 0 or higher" });
    }
    if (assists !== undefined && !isWholeNumber(assists, 0, 1000)) {
        return res.status(400).json({ error: "assists must be a whole number 0 or higher" });
    }
    next();
}

function validateQuery(req, res, next) {
    const { position, sort } = req.query;
    if (position && !POSITIONS.includes(position)) {
        return res.status(400).json({ error: `position must be one of: ${POSITIONS.join(", ")}` });
    }
    if (sort && !SORT_FIELDS.includes(sort)) {
        return res.status(400).json({ error: `sort must be one of: ${SORT_FIELDS.join(", ")}` });
    }
    next();
}

module.exports = { validateId, validatePlayer, validateQuery };

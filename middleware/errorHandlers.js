function notFound(req, res) {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.url}` });
}

function errorHandler(err, req, res, next) {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Request body must be valid JSON" });
    }
    console.error(err.message);
    res.status(500).json({ error: "Something went wrong on the server" });
}

module.exports = { notFound, errorHandler };

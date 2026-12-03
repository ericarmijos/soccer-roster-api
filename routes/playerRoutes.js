const express = require("express");
const router = express.Router();

const controller = require("../controllers/playerController");
const { validateId, validatePlayer, validateQuery } = require("../middleware/validators");

router.route("/")
    .get(validateQuery, controller.listPlayers)
    .post(validatePlayer, controller.addPlayer);

router.route("/:id")
    .get(validateId, controller.getPlayer)
    .put(validateId, validatePlayer, controller.updatePlayer)
    .delete(validateId, controller.deletePlayer);

module.exports = router;

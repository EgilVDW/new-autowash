const router = require("express").Router();
const addressController = require("../controllers/addressController");

router.get("/autocomplete", addressController.autocomplete);

module.exports = router;

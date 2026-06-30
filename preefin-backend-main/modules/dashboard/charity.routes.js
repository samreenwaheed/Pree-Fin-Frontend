const express = require("express");
const router  = express.Router();
const ctrl    = require("./charity.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/summary",   protect, ctrl.getCharitySummary);
router.get("/calculate", protect, ctrl.calculateCharity);

module.exports = router;
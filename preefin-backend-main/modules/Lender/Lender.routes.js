const express = require("express");
const router  = express.Router();
const ctrl    = require("./Lender.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllLenders);
router.get("/:id",    protect, ctrl.getLenderById);
router.post("/",      protect, ctrl.createLender);
router.put("/:id",    protect, ctrl.updateLender);
router.delete("/:id", protect, ctrl.deleteLender);

module.exports = router;
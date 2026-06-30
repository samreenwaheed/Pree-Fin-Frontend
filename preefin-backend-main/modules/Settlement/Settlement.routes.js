const express = require("express");
const router  = express.Router();
const ctrl    = require("./Settlement.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllSettlements);
router.get("/:id",    protect, ctrl.getSettlementById);
router.post("/",      protect, ctrl.createSettlement);
router.put("/:id",    protect, ctrl.updateSettlement);
router.delete("/:id", protect, ctrl.deleteSettlement);

module.exports = router;
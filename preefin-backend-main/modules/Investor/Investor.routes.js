const express = require("express");
const router  = express.Router();
const ctrl    = require("./Investor.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllInvestors);
router.get("/:id",    protect, ctrl.getInvestorById);
router.post("/",      protect, ctrl.createInvestor);
router.put("/:id",    protect, ctrl.updateInvestor);
router.delete("/:id", protect, ctrl.deleteInvestor);

module.exports = router;
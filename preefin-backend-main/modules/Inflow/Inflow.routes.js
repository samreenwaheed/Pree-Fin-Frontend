const express = require("express");
const router  = express.Router();
const ctrl    = require("./Inflow.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllInflows);
router.get("/:id",    protect, ctrl.getInflowById);
router.post("/",      protect, ctrl.createInflow);
router.put("/:id",    protect, ctrl.updateInflow);
router.delete("/:id", protect, ctrl.deleteInflow);

module.exports = router;
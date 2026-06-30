const express = require("express");
const router  = express.Router();
const ctrl    = require("./outflow.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAlloutflows);
router.get("/:id",    protect, ctrl.getoutflowById);
router.post("/",      protect, ctrl.createoutflow);
router.put("/:id",    protect, ctrl.updateoutflow);
router.delete("/:id", protect, ctrl.deleteoutflow);

module.exports = router;
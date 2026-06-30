const express = require("express");
const router  = express.Router();
const ctrl    = require("./Type.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllTypes);
router.get("/:id",    protect, ctrl.getTypeById);
router.post("/",      protect, ctrl.createType);
router.put("/:id",    protect, ctrl.updateType);
router.delete("/:id", protect, ctrl.deleteType);

module.exports = router;
const express = require("express");
const router = express.Router();
const ctrl = require("./vendor.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",   protect, ctrl.getAllVendors);
router.get("/:id", protect, ctrl.getVendorById);
router.post("/",   protect, ctrl.createVendor);
router.put("/:id", protect, ctrl.updateVendor);
router.delete("/:id", protect, ctrl.deleteVendor);

module.exports = router;
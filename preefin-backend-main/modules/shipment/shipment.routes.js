const express = require("express");
const router  = express.Router();
const ctrl    = require("./shipment.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllShipments);
router.get("/:id",    protect, ctrl.getShipmentById);
router.post("/",      protect, ctrl.createShipment);
router.put("/:id",    protect, ctrl.updateShipment);
router.delete("/:id", protect, ctrl.deleteShipment);

module.exports = router;
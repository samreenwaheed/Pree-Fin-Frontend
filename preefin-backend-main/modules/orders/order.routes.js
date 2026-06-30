const express = require("express");
const router  = express.Router();
const ctrl    = require("./order.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllOrders);
router.get("/:id",    protect, ctrl.getOrderById);
router.post("/",      protect, ctrl.createOrder);
router.put("/:id",    protect, ctrl.updateOrder);
router.delete("/:id", protect, ctrl.deleteOrder);

module.exports = router;
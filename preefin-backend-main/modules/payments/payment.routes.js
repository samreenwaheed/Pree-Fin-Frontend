const express = require("express");
const router  = express.Router();
const ctrl    = require("./payment.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllPayments);
router.get("/:id",    protect, ctrl.getPaymentById);
router.post("/",      protect, ctrl.createPayment);
router.put("/:id",    protect, ctrl.updatePayment);
router.delete("/:id", protect, ctrl.deletePayment);

module.exports = router;
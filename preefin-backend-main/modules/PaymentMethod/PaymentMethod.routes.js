const express = require("express");
const router  = express.Router();
const ctrl    = require("./PaymentMethod.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",      protect, ctrl.getAllPaymentMethods);
router.get("/:id",    protect, ctrl.getPaymentMethodById);
router.post("/",      protect, ctrl.createPaymentMethod);
router.put("/:id",    protect, ctrl.updatePaymentMethod);
router.delete("/:id", protect, ctrl.deletePaymentMethod);

module.exports = router;
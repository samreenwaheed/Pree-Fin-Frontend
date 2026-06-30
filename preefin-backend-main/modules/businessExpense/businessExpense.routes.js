const express = require("express");
const router  = express.Router();
const ctrl    = require("./businessExpense.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",     protect, ctrl.getAllBusinessExpenses);
router.get("/:id",    protect, ctrl.getBusinessExpenseById);
router.post("/",      protect, ctrl.createBusinessExpense);
router.put("/:id",    protect, ctrl.updateBusinessExpense);
router.delete("/:id", protect, ctrl.deleteBusinessExpense);

module.exports = router;
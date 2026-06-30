const express = require("express");
const router  = express.Router();
const ctrl    = require("./expenses.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllExpenses);
router.get("/:id",    protect, ctrl.getExpensesById);
router.post("/",      protect, ctrl.createExpenses);
router.put("/:id",    protect, ctrl.updateExpenses);
router.delete("/:id", protect, ctrl.deleteExpenses);

module.exports = router;
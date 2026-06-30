const express = require("express");
const router  = express.Router();
const ctrl    = require("./FamilyExpense.controller");

router.get("/",       ctrl.getAllFamilyExpenses);
router.get("/:id",    ctrl.getFamilyExpenseById);
router.post("/",      ctrl.createFamilyExpense);
router.put("/:id",    ctrl.updateFamilyExpense);
router.delete("/:id", ctrl.deleteFamilyExpense);

module.exports = router;
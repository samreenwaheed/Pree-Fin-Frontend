const express = require("express");
const router  = express.Router();
const ctrl    = require("./PersonalExpense.controller");

router.get("/",       ctrl.getAllPersonalExpenses);
router.get("/:id",    ctrl.getPersonalExpenseById);
router.post("/",      ctrl.createPersonalExpense);
router.put("/:id",    ctrl.updatePersonalExpense);
router.delete("/:id", ctrl.deletePersonalExpense);

module.exports = router;
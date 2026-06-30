const express = require("express");
const router  = express.Router();
const ctrl    = require("./OwnerIncome.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllOwnerIncomes);
router.get("/:id",    protect, ctrl.getOwnerIncomeById);
router.post("/",      protect, ctrl.createOwnerIncome);
router.put("/:id",    protect, ctrl.updateOwnerIncome);
router.delete("/:id", protect, ctrl.deleteOwnerIncome);

module.exports = router;
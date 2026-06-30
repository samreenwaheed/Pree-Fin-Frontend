const express = require("express");
const router  = express.Router();
const ctrl    = require("./employee.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllEmployees);
router.get("/:id",    protect, ctrl.getEmployeeById);
router.post("/",      protect, ctrl.createEmployee);
router.put("/:id",    protect, ctrl.updateEmployee);
router.delete("/:id", protect, ctrl.deleteEmployee);

module.exports = router;
const express = require("express");
const router  = express.Router();
const ctrl    = require("./Student.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",      protect, ctrl.getAllStudents);
router.get("/:id",    protect, ctrl.getStudentById);
router.post("/",      protect, ctrl.createStudent);
router.put("/:id",    protect, ctrl.updateStudent);
router.delete("/:id", protect, ctrl.deleteStudent);

module.exports = router;
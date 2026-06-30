const express = require("express");
const router  = express.Router();
const ctrl    = require("./Instructor.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",     protect, ctrl.getAllInstructors);
router.get("/:id",    protect, ctrl.getInstructorById);
router.post("/",      protect, ctrl.createInstructor);
router.put("/:id",    protect, ctrl.updateInstructor);
router.delete("/:id", protect, ctrl.deleteInstructor);

module.exports = router;
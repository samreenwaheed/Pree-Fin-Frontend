const express = require("express");
const router  = express.Router();
const ctrl    = require("./Course.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",     protect, ctrl.getAllCourses);
router.get("/:id",    protect, ctrl.getCourseById);
router.post("/",      protect, ctrl.createCourse);
router.put("/:id",    protect, ctrl.updateCourse);
router.delete("/:id", protect, ctrl.deleteCourse);

module.exports = router;
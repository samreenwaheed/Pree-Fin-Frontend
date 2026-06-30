const express = require("express");
const router  = express.Router();
const ctrl    = require("./Enrollment.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",     protect, ctrl.getAllEnrollments);
router.get("/:id",    protect, ctrl.getEnrollmentById);
router.post("/",      protect, ctrl.createEnrollment);
router.put("/:id",    protect, ctrl.updateEnrollment);
router.delete("/:id", protect, ctrl.deleteEnrollment);

module.exports = router;
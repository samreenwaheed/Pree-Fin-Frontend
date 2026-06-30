const express = require("express");
const router  = express.Router();
const ctrl    = require("./auth.controller");
const protect = require("../../middleware/auth.middleware");

// Public routes
router.post("/register", ctrl.register);
router.post("/login",    ctrl.login);

// Protected routes (login required)
router.get("/me",              protect, ctrl.getMe);
router.put("/change-password", protect, ctrl.changePassword);

module.exports = router;
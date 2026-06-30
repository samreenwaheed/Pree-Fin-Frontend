const express = require("express");
const router  = express.Router();
const ctrl    = require("./Category.controller");
const protect = require("../../middleware/auth.middleware");

router.get("/",       protect, ctrl.getAllCategories);
router.get("/:id",    protect, ctrl.getCategoryById);
router.post("/",      protect, ctrl.createCategory);
router.put("/:id",    protect, ctrl.updateCategory);
router.delete("/:id", protect, ctrl.deleteCategory);

module.exports = router;
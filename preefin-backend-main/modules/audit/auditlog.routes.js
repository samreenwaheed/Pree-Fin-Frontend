const express    = require("express");
const router     = express.Router();
const ctrl        = require("./auditlog.controller");
const protect     = require("../../middleware/auth.middleware");
const allowRoles  = require("../../middleware/role.middleware");

// Only Super Admin and Business Admin can view audit logs
router.get("/",     protect, allowRoles("Super Admin", "Business Admin"), ctrl.getAuditLogs);
router.get("/:id",  protect, allowRoles("Super Admin", "Business Admin"), ctrl.getAuditLogById);

module.exports = router;
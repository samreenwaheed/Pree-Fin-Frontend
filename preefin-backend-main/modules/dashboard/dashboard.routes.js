// dashboard.routes.js
const express  = require("express");
const router   = express.Router();
const ctrl     = require("./dashboard.controller");
const protect  = require("../../middleware/auth.middleware");

// All dashboard routes are protected — login required
router.get("/summary",            protect, ctrl.getBusinessSummary);
router.get("/financial-overview", protect, ctrl.getFinancialOverview);
router.get("/monthly-trend",      protect, ctrl.getMonthlyTrend);
router.get("/top-customers",      protect, ctrl.getTopCustomers);
router.get("/shipment-status",    protect, ctrl.getShipmentStatus);
router.get("/academy-summary",    protect, ctrl.getAcademySummary);
router.get("/vendor-summary",     protect, ctrl.getVendorSummary);
router.get("/recent-activity",    protect, ctrl.getRecentActivity);

module.exports = router;
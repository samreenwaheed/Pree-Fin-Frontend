const express = require("express");
const router  = express.Router();
const ctrl    = require("./finance.controller");
const protect = require("../../middleware/auth.middleware");

// All routes protected
router.get("/summary",                 protect, ctrl.getBusinessSummary);
router.get("/inflow-summary",          protect, ctrl.getInflowSummary);
router.get("/outflow-summary",         protect, ctrl.getOutflowSummary);
router.get("/monthly-revenue",         protect, ctrl.getMonthlyRevenue);
router.get("/customer-profitability",  protect, ctrl.getCustomerProfitability);
router.get("/order-profit/:id",        protect, ctrl.getOrderProfit);

module.exports = router;
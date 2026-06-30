const express = require("express");
const router  = express.Router();
const ctrl    = require("./charts.controller");
const protect = require("../../middleware/auth.middleware");

// ── Cards ────────────────────────────────────────────────────────────────
router.get("/cards", protect, ctrl.getCards);

// ── Graphs ───────────────────────────────────────────────────────────────
router.get("/graphs/monthly-revenue",  protect, ctrl.getMonthlyRevenueGraph);
router.get("/graphs/expense-chart",    protect, ctrl.getExpenseChart);
router.get("/graphs/profit-analytics", protect, ctrl.getProfitAnalytics);
router.get("/graphs/payroll-analytics",protect, ctrl.getPayrollAnalytics);
router.get("/graphs/customer-analytics", protect, ctrl.getCustomerAnalytics);

// ── Donut Charts ─────────────────────────────────────────────────────────
router.get("/donuts/expense-categories",     protect, ctrl.getExpenseCategoriesDonut);
router.get("/donuts/payment-methods",        protect, ctrl.getPaymentMethodsDonut);
router.get("/donuts/business-wise-revenue",  protect, ctrl.getBusinessWiseRevenueDonut);

module.exports = router;
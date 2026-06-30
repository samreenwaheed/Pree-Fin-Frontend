const express = require("express");
const router  = express.Router();
const ctrl    = require("./reports.controller");
const protect = require("../../middleware/auth.middleware");

// ── 1. Profit report ─────────────────────────────────────────────────────
router.get("/profit",       protect, ctrl.getProfitReportJSON);
router.get("/profit/pdf",   protect, ctrl.getProfitReportPDF);
router.get("/profit/excel", protect, ctrl.getProfitReportExcel);
router.get("/profit/csv",   protect, ctrl.getProfitReportCSV);

// ── 2. Payroll report ────────────────────────────────────────────────────
router.get("/payroll",       protect, ctrl.getPayrollReportJSON);
router.get("/payroll/pdf",   protect, ctrl.getPayrollReportPDF);
router.get("/payroll/excel", protect, ctrl.getPayrollReportExcel);
router.get("/payroll/csv",   protect, ctrl.getPayrollReportCSV);

// ── 3. Customer profitability report ───────────────────────────────────────
router.get("/customer-profitability",       protect, ctrl.getCustomerProfitabilityJSON);
router.get("/customer-profitability/pdf",   protect, ctrl.getCustomerProfitabilityPDF);
router.get("/customer-profitability/excel", protect, ctrl.getCustomerProfitabilityExcel);
router.get("/customer-profitability/csv",   protect, ctrl.getCustomerProfitabilityCSV);

// ── 4. Expense report ────────────────────────────────────────────────────
router.get("/expense",       protect, ctrl.getExpenseReportJSON);
router.get("/expense/pdf",   protect, ctrl.getExpenseReportPDF);
router.get("/expense/excel", protect, ctrl.getExpenseReportExcel);
router.get("/expense/csv",   protect, ctrl.getExpenseReportCSV);

// ── 5. Student fee report ────────────────────────────────────────────────
router.get("/student-fee",       protect, ctrl.getStudentFeeReportJSON);
router.get("/student-fee/pdf",   protect, ctrl.getStudentFeeReportPDF);
router.get("/student-fee/excel", protect, ctrl.getStudentFeeReportExcel);
router.get("/student-fee/csv",   protect, ctrl.getStudentFeeReportCSV);

// ── 6. Charity report (optional ?percentage=2.5) ───────────────────────────
router.get("/charity",       protect, ctrl.getCharityReportJSON);
router.get("/charity/pdf",   protect, ctrl.getCharityReportPDF);
router.get("/charity/excel", protect, ctrl.getCharityReportExcel);
router.get("/charity/csv",   protect, ctrl.getCharityReportCSV);

// ── 7. Receivable report ─────────────────────────────────────────────────
router.get("/receivable",       protect, ctrl.getReceivableReportJSON);
router.get("/receivable/pdf",   protect, ctrl.getReceivableReportPDF);
router.get("/receivable/excel", protect, ctrl.getReceivableReportExcel);
router.get("/receivable/csv",   protect, ctrl.getReceivableReportCSV);

// ── 8. Payable report ────────────────────────────────────────────────────
router.get("/payable",       protect, ctrl.getPayableReportJSON);
router.get("/payable/pdf",   protect, ctrl.getPayableReportPDF);
router.get("/payable/excel", protect, ctrl.getPayableReportExcel);
router.get("/payable/csv",   protect, ctrl.getPayableReportCSV);

module.exports = router;
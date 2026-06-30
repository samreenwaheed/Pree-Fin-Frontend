const service = require("./charts.service");

// ── Cards ────────────────────────────────────────────────────────────────
exports.getCards = async (req, res) => {
  try {
    const data = await service.getDashboardCards();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Graphs ───────────────────────────────────────────────────────────────
exports.getMonthlyRevenueGraph = async (req, res) => {
  try {
    const data = await service.getMonthlyRevenueGraph();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpenseChart = async (req, res) => {
  try {
    const data = await service.getExpenseChart();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProfitAnalytics = async (req, res) => {
  try {
    const data = await service.getProfitAnalytics();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPayrollAnalytics = async (req, res) => {
  try {
    const data = await service.getPayrollAnalytics();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getCustomerAnalytics = async (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;
    const data = await service.getCustomerAnalytics(limit);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ── Donut Charts ─────────────────────────────────────────────────────────
exports.getExpenseCategoriesDonut = async (req, res) => {
  try {
    const data = await service.getExpenseCategoriesDonut();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getPaymentMethodsDonut = async (req, res) => {
  try {
    const data = await service.getPaymentMethodsDonut();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBusinessWiseRevenueDonut = async (req, res) => {
  try {
    const data = await service.getBusinessWiseRevenueDonut();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
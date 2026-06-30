const service = require("./finance.service.js");
service.getCustomerProfitability()

// GET /api/finance/order-profit/:id
exports.getOrderProfit = async (req, res) => {
  try {
    const data = await service.getOrderProfit(req.params.id);
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/finance/summary
exports.getBusinessSummary = async (req, res) => {
  try {
    const data = await service.getBusinessSummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/finance/inflow-summary
exports.getInflowSummary = async (req, res) => {
  try {
    const data = await service.getInflowSummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/finance/outflow-summary
exports.getOutflowSummary = async (req, res) => {
  try {
    const data = await service.getOutflowSummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/finance/monthly-revenue
exports.getMonthlyRevenue = async (req, res) => {
  try {
    const data = await service.getMonthlyRevenue();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/finance/customer-profitability
exports.getCustomerProfitability = async (req, res) => {
  try {
    const data = await service.getCustomerProfitability();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
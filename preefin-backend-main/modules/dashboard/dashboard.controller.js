// dashboard.controller.js
const service = require("./dashboard.service");

// 1. Main Business Summary
exports.getBusinessSummary = async (req, res) => {
  try {
    const data = await service.getBusinessSummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 2. Financial Overview (Inflow vs Outflow)
exports.getFinancialOverview = async (req, res) => {
  try {
    const data = await service.getFinancialOverview();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 3. Monthly Revenue Trend (last 6 months)
exports.getMonthlyTrend = async (req, res) => {
  try {
    const data = await service.getMonthlyTrend();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 4. Top 5 Customers by Revenue
exports.getTopCustomers = async (req, res) => {
  try {
    const data = await service.getTopCustomers();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 5. Shipment Status Summary
exports.getShipmentStatus = async (req, res) => {
  try {
    const data = await service.getShipmentStatus();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 6. Academy Summary (Students, Courses, Fee)
exports.getAcademySummary = async (req, res) => {
  try {
    const data = await service.getAcademySummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 7. Vendor Payable Summary
exports.getVendorSummary = async (req, res) => {
  try {
    const data = await service.getVendorSummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 8. Recent Activity
exports.getRecentActivity = async (req, res) => {
  try {
    const data = await service.getRecentActivity();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
const charityService = require("./charity.service");

// GET /api/charity/summary
exports.getCharitySummary = async (req, res) => {
  try {
    const data = await charityService.getCharitySummary();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/charity/calculate?revenue=100000
exports.calculateCharity = async (req, res) => {
  try {
    const revenue = req.query.revenue ? parseFloat(req.query.revenue) : 0;
    if (!revenue) {
      return res.status(400).json({ success: false, message: "Please provide a revenue query param, e.g. ?revenue=100000" });
    }
    const charityDue = charityService.calculateCharity(revenue, 1);
    res.status(200).json({
      success: true,
      data: { revenue, percentage: 1, charityDue },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
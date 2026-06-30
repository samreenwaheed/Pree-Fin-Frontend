const Investor = require("./Investor.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllInvestors = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["investorId", "investorName", "notes"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Investor, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getInvestorById = async (req, res) => {
  try {
    const data = await Investor.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Investor not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createInvestor = async (req, res) => {
  try {
    const data = await Investor.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateInvestor = async (req, res) => {
  try {
    const data = await Investor.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Investor not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteInvestor = async (req, res) => {
  try {
    const data = await Investor.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Investor not found" });
    res.status(200).json({ success: true, message: "Investor deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
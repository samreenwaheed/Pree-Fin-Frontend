const Settlement = require("./Settlement.model");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllSettlements = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["settlementType", "description"]) };
    if (req.query.status) filter.status = req.query.status;
 
    const result = await paginate(Settlement, filter, req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSettlementById = async (req, res) => {
  try {
    const data = await Settlement.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Settlement not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createSettlement = async (req, res) => {
  try {
    const data = await Settlement.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateSettlement = async (req, res) => {
  try {
    const data = await Settlement.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Settlement not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteSettlement = async (req, res) => {
  try {
    const data = await Settlement.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Settlement not found" });
    res.status(200).json({ success: true, message: "Settlement deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
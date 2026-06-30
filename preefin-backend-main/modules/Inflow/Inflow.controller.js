const Inflow = require("./Inflow.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAllInflows = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["inflowId", "inflowType", "sourceType"]) };
 
    const result = await paginate(Inflow, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getInflowById = async (req, res) => {
  try {
    const data = await Inflow.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Inflow not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createInflow = async (req, res) => {
  try {
    const data = await Inflow.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateInflow = async (req, res) => {
  try {
    const data = await Inflow.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "Inflow not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteInflow = async (req, res) => {
  try {
    const data = await Inflow.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "Inflow not found" });
    res.status(200).json({ success: true, message: "Inflow deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
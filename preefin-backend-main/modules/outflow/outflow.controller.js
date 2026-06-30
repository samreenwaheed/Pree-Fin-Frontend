const outflow = require("./outflow.model.js");
const { paginate, buildSearchFilter } = require("../../utils/paginate");
 
exports.getAlloutflows = async (req, res) => {
  try {
    const filter = { ...buildSearchFilter(req.query.search, ["vendorName", "orderName", "category"]) };
    if (req.query.type) filter.type = req.query.type;
 
    const result = await paginate(Outflow, filter, req.query, "date");
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getoutflowById = async (req, res) => {
  try {
    const data = await outflow.findById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "outflow not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createoutflow = async (req, res) => {
  try {
    const data = await outflow.create(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateoutflow = async (req, res) => {
  try {
    const data = await outflow.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!data) return res.status(404).json({ success: false, message: "outflow not found" });
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.deleteoutflow = async (req, res) => {
  try {
    const data = await outflow.findByIdAndDelete(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: "outflow not found" });
    res.status(200).json({ success: true, message: "outflow deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};